---
title: 'GAPSIStore: app Android modular de búsqueda e-commerce'
description: App Android de búsqueda de productos construida con Clean Architecture, 6 módulos Gradle, Jetpack Compose, patrón MVI y caché offline con Room, integrando la Walmart Data API de Axesso vía RapidAPI.
seo:
  title: 'GAPSIStore: app Android modular de búsqueda e-commerce'
  description: App Android con Clean Architecture, 6 módulos Gradle, Jetpack Compose, MVI, Paging 3 y caché offline con Room.
---


**Resumen del proyecto:**  
**GAPSIStore** es una aplicación Android de nivel productivo desarrollada como prueba técnica para GAPSI. Permite consultar catálogos de productos en tiempo real, navegar resultados e-commerce paginados, ver atributos estructurados de cada artículo (título, precio y miniaturas en alta resolución) y mantener un historial de búsquedas offline con miniaturas. El proyecto cumple con los estándares modernos de ejecución de Android para API 31+ (Android 12+), manteniendo todo el parsing pesado, la red y las transacciones de base de datos fuera del hilo de UI.

## Requerimientos de la prueba y solución

- **Búsqueda en catálogo en tiempo real:** búsqueda por palabra clave integrada con la API de Walmart de Axesso vía RapidAPI, con paginación real del lado del servidor.
- **Presentación multimedia:** visualización de productos con título, formato de precio y caché de miniaturas con Coil.
- **Historial de búsqueda persistente:** guarda las consultas anteriores con miniaturas, y se conserva aunque la app se cierre a la fuerza o el dispositivo se reinicie.
- **Ejecución asíncrona:** UI reactiva y no bloqueante con Kotlin Coroutines, StateFlow y Paging 3.

## Objetivos y capacidades principales

### Objetivo principal
Diseñar e implementar una aplicación Android multimódulo, escalable y de alto rendimiento que demuestre dominio de los estándares modernos de desarrollo Android, Clean Architecture, flujos de datos reactivos, persistencia offline-first e integración robusta de APIs.

### Objetivos técnicos y funcionales específicos

1. **Búsqueda dinámica en catálogo y paginación en tiempo real**
   - **Objetivo:** permitir consultar catálogos e-commerce con scroll infinito fluido y paginación del lado del servidor.
   - **Implementación:** integración del Walmart Data Service de Axesso vía RapidAPI usando la librería **Paging 3** de Android, para un renderizado de listas fluido y eficiente en memoria sin bloquear el hilo principal.

2. **Caché y persistencia offline-first**
   - **Objetivo:** mantener localmente el historial de búsquedas y capturas del catálogo para garantizar la disponibilidad de datos entre reinicios de la app y cortes de red.
   - **Implementación:** una **base de datos Room** configurada como *única fuente de verdad*. Los DTOs de red se mapean y se guardan como entidades locales antes de exponerse a la capa de UI.

3. **Historial de búsqueda sin sobrecosto**
   - **Objetivo:** registrar las palabras clave anteriores mostrando una miniatura representativa sin disparar peticiones de red innecesarias y costosas.
   - **Implementación:** se captura la primera imagen de producto cargada directamente desde el pipeline activo de Paging y se guarda junto a la palabra clave en el almacenamiento local. La deduplicación se maneja con un índice `UNIQUE` sobre los términos de búsqueda (`OnConflictStrategy.REPLACE`).

4. **Procesamiento robusto de respuestas y parsing personalizado**
   - **Objetivo:** procesar de forma segura respuestas JSON complejas y profundamente anidadas de servicios de terceros, sin crashes ni datos crudos sin formato en la capa de presentación.
   - **Implementación:** un deserializador Gson personalizado (`WalmartSearchResultDeserializer`) que recorre más de 5 niveles anidados de JSON, descarta las entradas que no son productos (como `AdPlaceholder`) y formatea los precios con mecanismos de respaldo.

5. **Clean Architecture multimódulo y aislamiento**
   - **Objetivo:** construir una base de código mantenible, testeable y desacoplada, dividida en capas de features y core independientes.
   - **Implementación:** la aplicación se organizó en 6 módulos Gradle especializados (`:network`, `:database`, `:datasource`, `:domain`, `:design-system`, `:app`), con una gestión estricta de dependencias y tiempos de compilación más rápidos.

## Stack técnico

| Categoría | Tecnologías y librerías |
|---|---|
| **Lenguaje** | Kotlin 1.9+ |
| **Framework de UI** | Jetpack Compose + Material 3 |
| **Navegación** | Navigation3 (rutas type-safe) |
| **Inyección de dependencias** | Hilt |
| **Red** | Retrofit 2 + OkHttp 4 + Gson |
| **Persistencia** | Room Database |
| **Paginación** | Paging 3 |
| **Carga de imágenes** | Coil Compose |
| **Asincronía y reactividad** | Kotlin Coroutines + Flow / StateFlow |
| **Pruebas** | JUnit 5, Mockito (`mockito-kotlin`), Coroutines Test, Robolectric, Paging Testing |
| **Especificaciones** | Min SDK: 31 (Android 12) \| Compile SDK: 36 |

---

## Clean Architecture multimódulo

La base de código aplica estrictamente **Clean Architecture** y separación de responsabilidades en **6 módulos Gradle**, controlando los límites de dependencias y reduciendo los tiempos de compilación.

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
app ──┬──> domain ──┬──> datasource ──┬──> network
      │             │                 └──> database
      └──> design-system
</pre>

### Responsabilidades de cada módulo

1. **`:network`**: encapsula las instancias de OkHttp y Retrofit, los interceptores de logging HTTP, los headers de RapidAPI, los DTOs (`ProductDTO`, `WalmartSearchResponseDTO`) y los deserializadores JSON personalizados.
2. **`:database`**: gestiona el motor SQLite de Room (`GAPSIStoreDatabase`), las entidades (`ProductEntity`, `SearchHistoryEntity`), los DAOs (`ProductDao`, `SearchHistoryDao`) y las migraciones internas.
3. **`:datasource`**: declara e implementa las fuentes locales (`ProductLocalDataSource`, `SearchHistoryLocalDataSource`) y remotas (`ProductRemoteDataSource`), aislando los drivers de IO de la capa de dominio.
4. **`:domain`**: contiene la lógica de negocio en Kotlin puro, los modelos de dominio (`ProductModel`, `SearchHistoryModel`), los mappers, las implementaciones de `PagingSource`, los contratos de repositorio y los casos de uso (`SearchProductsUseCase`, `FetchSearchHistoryUseCase`, `SaveSearchUseCase`).
5. **`:design-system`**: contiene los design tokens, esquemas de color, tipografía Material 3, formas personalizadas y composables reutilizables (`ProductCard`, `SearchField`, `EmptyStateWidget`, `ShimmerLoader`).
6. **`:app`**: el punto de ensamblaje. Gestiona los grafos de Hilt, las pantallas (`Splash`, `Home`), la configuración de Navigation3, los ViewModels y el estado de UI con helpers MVI.

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
com.deymervilla.gapsistore
├── network/                  # :network module
│   ├── api/                  # ApiService (Retrofit interfaces)
│   ├── constants/            # Endpoints, headers, JSON path keys
│   ├── di/                   # ApiModule (Hilt DI)
│   ├── dto/                  # ProductDTO, WalmartSearchResponseDTO
│   └── parser/               # WalmartSearchResultDeserializer
├── database/                 # :database module
│   ├── constants/            # Database, table, and column definitions
│   ├── dao/                  # ProductDao, SearchHistoryDao
│   ├── di/                   # RoomModule (Hilt DI)
│   └── entities/             # ProductEntity, SearchHistoryEntity
├── datasource/               # :datasource module
│   ├── local/                # ProductLocalDataSource, SearchHistoryLocalDataSource
│   ├── remote/               # ProductRemoteDataSource
│   └── di/                   # DataSourceModule (Hilt DI)
├── domain/                   # :domain module
│   ├── models/               # ProductModel, SearchHistoryModel
│   ├── mappers/              # DTO-Entity-Model mapping extensions
│   ├── paging/               # ProductPagingSource
│   ├── repositories/         # Repository contracts & implementations
│   ├── usecase/              # SaveSearchUseCase, SearchProductsUseCase, etc.
│   └── di/                   # RepositoryModule (Hilt DI)
├── design-system/            # :design-system module
│   ├── theme/                # Typography, Color, Theme schemes
│   └── components/           # ProductCard, SearchField, Shimmer UI
└── app/                      # :app module
    ├── features/             # Splash & Home UI feature flows
    ├── navigation/           # Navigation3 AppRoutes & AppNavigation
    ├── di/                   # DispatcherModule (Coroutine dispatchers)
    ├── utils/                # FlowExtensions & MVI state extensions
    ├── application/          # GAPSIStoreApplication
    └── main/                 # MainActivity
</pre>

---

## Flujo de datos y única fuente de verdad

La app exige que los objetos de red nunca lleguen a los componentes de presentación. Todos los datos pasan por mapeos en capas intermedias.

<pre style="white-space: pre; font-family: monospace; font-size: 0.8rem; line-height: 1.3; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
+------------------+         +------------------+         +------------------+
|   Axesso API     |  --->   |   ProductDTO     |  --->   |  Walmart Custom  |
|   (JSON Payload) |         |  (Network Layer) |         |   Deserializer   |
+------------------+         +------------------+         +------------------+
                                                                   |
                                                                   v
+------------------+         +------------------+         +------------------+
|  ProductModel    |  <---   |  ProductEntity   |  <---   |   Room Database  |
|   (UI / Domain)  |         | (Database Layer) |         | (Single Source)  |
+------------------+         +------------------+         +------------------+
</pre>

---

## Decisiones técnicas y de arquitectura clave

### 1. Parsing de JSON complejo (más de 5 niveles anidados)
La respuesta de Axesso ubica los resultados en lo profundo de objetos anidados (`item.props.pageProps.initialData.searchResult.itemStacks[0].items[]`) e incluye elementos estructurales (como banners `AdPlaceholder`).
- Un deserializador Gson personalizado (`WalmartSearchResultDeserializer`) recorre manualmente el árbol JSON, filtra los elementos que no cumplen `__typename == "Product"` y extrae el precio de `priceInfo.linePriceDisplay`, con `price` como respaldo.
- Como Gson ignora los adaptadores personalizados cuando se enlazan a colecciones crudas (`List<T>`), la respuesta se envuelve explícitamente en un DTO contenedor concreto (`WalmartSearchResponseDTO`).

### 2. Miniaturas del historial sin sobrecosto
En lugar de hacer consultas adicionales a la API para obtener una miniatura por cada palabra clave guardada:
- La capa de UI (`HomeScreenCompose`) observa el colector de `LazyPagingItems`.
- En cuanto **Paging 3** resuelve el primer `ProductModel` válido, la UI emite un evento MVI `onFirstResultLoaded` al `ViewModel`.
- El `ViewModel` invoca `SaveSearchUseCase`, guardando la palabra clave junto a la URL de la miniatura en Room.
- La deduplicación se garantiza a nivel de base de datos con un índice `UNIQUE` sobre `keyword` (`OnConflictStrategy.REPLACE`), que actualiza la fecha cuando un término se busca de nuevo.

### 3. Arquitectura de paginación
`SearchProductsUseCase` expone un `Flow<PagingData<ProductModel>>` respaldado por un `Pager` con `pageSize = 40`. El `ProductPagingSource` obtiene las páginas directamente de la API, convierte los DTOs en instancias de `ProductEntity`, las persiste en Room durante `load()` y emite `ProductModel` convertidos hacia la UI.

### 4. Límites de error controlados
Las operaciones de la capa `:domain` encapsulan los resultados asíncronos en `Flow<Result<T>>`. Esto permite que la capa de presentación muestre los estados MVI adecuados (por ejemplo `Idle`, `Loading`, `Success`, `Error`) sin capturar excepciones crudas en el hilo de UI.

### 5. Seguridad de las credenciales de la API
Las API keys se mantienen fuera del historial de git con el `secrets-gradle-plugin`. Las llaves de producción se proveen a través de `local.properties`:

```properties
RAPIDAPI_KEY=your_rapidapi_key_here

