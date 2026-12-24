---
title: 'MVI in Jetpack Compose without a framework'
description: 'How I structure Compose screens with one immutable state, one entry point for user intents and a channel for one-off effects, using only StateFlow and coroutines.'
publishDate: 2026-12-24
tags: ['Jetpack Compose', 'MVI', 'Kotlin', 'Architecture']
---

Most screens I build end up with the same shape, whatever the product: a search, a checkout step, a settings page. Over the years I stopped reaching for MVI libraries and settled on a small pattern that only needs `StateFlow`, a `Channel` and a sealed interface. It is easy to read in code review, easy to test, and it fits the way Compose already thinks about UI.

## The idea in one sentence

The screen renders **one immutable state**, sends everything the user does through **one function**, and receives things that must happen only once, like navigation or a snackbar, through **a separate stream of effects**.

That is all MVI needs to be. State flows down, intents flow up, and nothing else touches the UI.

## 1. Write the contract first

Before any UI, I describe the screen in three types. If I cannot write them, I do not understand the screen yet.

```kotlin
data class SearchState(
    val query: String = "",
    val isLoading: Boolean = false,
    val results: List<Product> = emptyList(),
    val error: String? = null
) {
    val isEmpty: Boolean get() = isLoading.not() && error == null && results.isEmpty() && query.isNotBlank()
}

sealed interface SearchIntent {
    data class QueryChanged(val value: String) : SearchIntent
    data object Retry : SearchIntent
    data class ProductClicked(val id: String) : SearchIntent
}

sealed interface SearchEffect {
    data class OpenProduct(val id: String) : SearchEffect
    data class ShowMessage(val text: String) : SearchEffect
}
```

A few rules I keep:

- **State is a data class with defaults.** The initial state is just `SearchState()`, which makes previews and tests trivial.
- **Derived values live in the state**, like `isEmpty`. The UI should not decide what "empty" means.
- **Intents describe what the user did, not what should happen.** `ProductClicked`, not `NavigateToProduct`. The ViewModel decides the consequence.
- **Effects are things that must not be replayed.** If you put navigation in the state, rotating the phone can trigger it twice.

## 2. One entry point in the ViewModel

The ViewModel exposes a read-only `StateFlow`, a `Flow` of effects and a single `onIntent` function.

```kotlin
@HiltViewModel
class SearchViewModel @Inject constructor(
    private val searchProducts: SearchProductsUseCase
) : ViewModel() {

    private val _state = MutableStateFlow(SearchState())
    val state: StateFlow<SearchState> = _state.asStateFlow()

    private val _effects = Channel<SearchEffect>(Channel.BUFFERED)
    val effects: Flow<SearchEffect> = _effects.receiveAsFlow()

    private var searchJob: Job? = null

    fun onIntent(intent: SearchIntent) {
        when (intent) {
            is SearchIntent.QueryChanged -> onQueryChanged(intent.value)
            SearchIntent.Retry -> search(_state.value.query)
            is SearchIntent.ProductClicked -> viewModelScope.launch {
                _effects.send(SearchEffect.OpenProduct(intent.id))
            }
        }
    }

    private fun onQueryChanged(value: String) {
        _state.update { it.copy(query = value) }
        searchJob?.cancel()
        searchJob = viewModelScope.launch {
            delay(300)
            search(value)
        }
    }

    private fun search(query: String) {
        if (query.isBlank()) {
            _state.update { it.copy(results = emptyList(), error = null, isLoading = false) }
            return
        }
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true, error = null) }
            searchProducts(query)
                .onSuccess { products -> _state.update { it.copy(isLoading = false, results = products) } }
                .onFailure { error -> _state.update { it.copy(isLoading = false, error = error.message) } }
        }
    }
}
```

Why a `Channel` for effects instead of a `SharedFlow`? A buffered channel keeps the effect until someone collects it, so a navigation event sent while the screen is briefly stopped is not lost, and it is delivered exactly once.

Notice that every change to the state goes through `update { it.copy(...) }`. That keeps updates atomic and makes the history of a screen easy to follow: each intent produces new states, never mutations.

## 3. A route and a stateless screen

I split every screen in two composables. The **route** knows about the ViewModel, collects state and effects, and handles navigation. The **screen** only receives a state and a lambda.

```kotlin
@Composable
fun SearchRoute(
    onOpenProduct: (String) -> Unit,
    viewModel: SearchViewModel = hiltViewModel()
) {
    val state by viewModel.state.collectAsStateWithLifecycle()
    val snackbar = remember { SnackbarHostState() }

    LaunchedEffect(viewModel) {
        viewModel.effects.collect { effect ->
            when (effect) {
                is SearchEffect.OpenProduct -> onOpenProduct(effect.id)
                is SearchEffect.ShowMessage -> snackbar.showSnackbar(effect.text)
            }
        }
    }

    SearchScreen(state = state, onIntent = viewModel::onIntent, snackbar = snackbar)
}

@Composable
fun SearchScreen(
    state: SearchState,
    onIntent: (SearchIntent) -> Unit,
    snackbar: SnackbarHostState = remember { SnackbarHostState() }
) {
    Scaffold(snackbarHost = { SnackbarHost(snackbar) }) { padding ->
        Column(Modifier.padding(padding)) {
            SearchField(
                value = state.query,
                onValueChange = { onIntent(SearchIntent.QueryChanged(it)) }
            )
            when {
                state.isLoading -> LoadingList()
                state.error != null -> ErrorState(onRetry = { onIntent(SearchIntent.Retry) })
                state.isEmpty -> EmptyState(query = state.query)
                else -> ProductList(
                    products = state.results,
                    onClick = { onIntent(SearchIntent.ProductClicked(it)) }
                )
            }
        }
    }
}
```

`collectAsStateWithLifecycle` stops collecting when the screen is not visible, and the `when` over the state keeps the rendering decisions in one place. The screen has no idea that a ViewModel exists.

## 4. What you get for free

Because `SearchScreen` is a pure function of its state, previews for every case take one line each:

```kotlin
@Preview
@Composable
private fun SearchScreenErrorPreview() {
    AppTheme {
        SearchScreen(
            state = SearchState(query = "kotlin", error = "No connection"),
            onIntent = {}
        )
    }
}
```

And the ViewModel can be tested by sending intents and checking the states it emits. With [Turbine](https://github.com/cashapp/turbine) and a fake use case it reads almost like a specification:

```kotlin
@Test
fun `typing a query shows results`() = runTest {
    val viewModel = SearchViewModel(FakeSearchProducts(listOf(product("1"))))

    viewModel.state.test {
        assertEquals(SearchState(), awaitItem())
        viewModel.onIntent(SearchIntent.QueryChanged("kotlin"))
        assertEquals("kotlin", awaitItem().query)
        advanceTimeBy(301)
        assertTrue(awaitItem().isLoading)
        assertEquals(listOf(product("1")), awaitItem().results)
    }
}
```

## When I bend the rules

- **Very small screens** sometimes do not need effects at all. I skip the channel instead of keeping an empty sealed interface.
- **Forms with many fields** can make the state class large. I group fields into nested data classes rather than splitting the state into several flows, so the screen still renders from one source of truth.
- **Long-running work** that must survive the screen, like an upload, goes to `WorkManager`. The ViewModel only observes its progress as part of the state.

## Takeaway

You do not need a framework to get the benefits of MVI in Compose. One immutable state, one `onIntent` function and a channel for effects give you predictable screens, easy previews and tests that read like the product requirements. Start with the contract, keep the screen stateless, and let the ViewModel be the only place where state changes.
