---
title: 'MVI en Jetpack Compose sin frameworks'
description: 'Cómo estructuro las pantallas de Compose con un estado inmutable, un único punto de entrada para las acciones del usuario y un canal para efectos de una sola vez, usando solo StateFlow y coroutines.'
publishDate: 2026-12-24
tags: ['Jetpack Compose', 'MVI', 'Kotlin', 'Architecture']
---

Casi todas las pantallas que construyo terminan con la misma forma, sin importar el producto: una búsqueda, un paso de checkout, una pantalla de ajustes. Con los años dejé de usar librerías de MVI y me quedé con un patrón pequeño que solo necesita `StateFlow`, un `Channel` y una interfaz sellada. Se lee fácil en un code review, se prueba fácil y encaja con la forma en que Compose ya piensa la UI.

## La idea en una frase

La pantalla dibuja **un único estado inmutable**, envía todo lo que hace el usuario por **una sola función** y recibe lo que debe pasar una sola vez, como una navegación o un snackbar, por **un flujo aparte de efectos**.

Eso es todo lo que MVI necesita ser. El estado baja, las intenciones suben y nada más toca la UI.

## 1. Primero el contrato

Antes de cualquier UI, describo la pantalla con tres tipos. Si no puedo escribirlos, todavía no entiendo la pantalla.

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

Algunas reglas que sigo:

- **El estado es una data class con valores por defecto.** El estado inicial es simplemente `SearchState()`, y eso vuelve triviales los previews y las pruebas.
- **Los valores derivados viven en el estado**, como `isEmpty`. La UI no debería decidir qué significa "vacío".
- **Las intenciones describen lo que hizo el usuario, no lo que debe pasar.** `ProductClicked`, no `NavigateToProduct`. El ViewModel decide la consecuencia.
- **Los efectos son cosas que no deben repetirse.** Si pones la navegación en el estado, girar el teléfono puede dispararla dos veces.

## 2. Un solo punto de entrada en el ViewModel

El ViewModel expone un `StateFlow` de solo lectura, un `Flow` de efectos y una única función `onIntent`.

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

¿Por qué un `Channel` para los efectos y no un `SharedFlow`? Un canal con buffer guarda el efecto hasta que alguien lo recoja, así que un evento de navegación enviado mientras la pantalla está detenida por un momento no se pierde, y se entrega exactamente una vez.

Fíjate en que todos los cambios de estado pasan por `update { it.copy(...) }`. Eso mantiene las actualizaciones atómicas y hace fácil seguir la historia de una pantalla: cada intención produce estados nuevos, nunca mutaciones.

## 3. Una ruta y una pantalla sin estado

Divido cada pantalla en dos composables. La **ruta** conoce al ViewModel, recoge el estado y los efectos y maneja la navegación. La **pantalla** solo recibe un estado y una lambda.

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

`collectAsStateWithLifecycle` deja de recolectar cuando la pantalla no está visible, y el `when` sobre el estado mantiene las decisiones de dibujo en un solo lugar. La pantalla no sabe que existe un ViewModel.

## 4. Lo que obtienes gratis

Como `SearchScreen` es una función pura de su estado, los previews de cada caso ocupan una línea cada uno:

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

Y el ViewModel se prueba enviando intenciones y revisando los estados que emite. Con [Turbine](https://github.com/cashapp/turbine) y un caso de uso falso se lee casi como una especificación:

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

## Cuándo rompo las reglas

- **Pantallas muy pequeñas** a veces no necesitan efectos. Prefiero omitir el canal antes que mantener una interfaz sellada vacía.
- **Formularios con muchos campos** pueden volver enorme la clase de estado. Agrupo los campos en data classes anidadas en lugar de dividir el estado en varios flujos, para que la pantalla siga dibujándose desde una única fuente de verdad.
- **El trabajo largo** que debe sobrevivir a la pantalla, como una subida de archivos, va a `WorkManager`. El ViewModel solo observa su progreso como parte del estado.

## En resumen

No necesitas un framework para tener los beneficios de MVI en Compose. Un estado inmutable, una función `onIntent` y un canal para efectos te dan pantallas predecibles, previews sencillos y pruebas que se leen como los requerimientos del producto. Empieza por el contrato, mantén la pantalla sin estado y deja que el ViewModel sea el único lugar donde cambia el estado.
