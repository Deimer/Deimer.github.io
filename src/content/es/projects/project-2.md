---
title: 'Country Explorer: live coding Android y arquitectura MVI'
description: Prueba técnica práctica que implementa una pantalla detallada de exploración de países con Jetpack Compose, arquitectura MVI, Navigation Compose, Google Maps SDK y la API REST Countries.
seo:
  title: 'Country Explorer: live coding Android y arquitectura MVI'
  description: Pantalla de detalle de países con Jetpack Compose, MVI, Navigation Compose, Google Maps SDK y la API REST Countries.
---


**Resumen del proyecto:**  
**Country Explorer** es un reto de live coding Android enfocado en extender una base de código existente para construir una funcionalidad robusta de detalle de país en tiempo real. El proyecto consume la [API pública REST Countries](https://restcountries.com/) para obtener datos de países del mundo, y presenta atributos complejos, mapas interactivos y estados de respaldo offline usando estándares modernos de Android y Jetpack Compose.

---

## Objetivos y criterios de evaluación

### Objetivo principal
Completar una prueba técnica de live coding de 1 hora conectando las pantallas de catálogo existentes con una **pantalla de detalle de país** basada en MVI, demostrando buenas prácticas de código limpio, manejo reactivo del estado y navegación type-safe.

### Matriz de evaluación

| Criterio | Peso | Enfoque |
|---|---|---|
| **Arquitectura MVI** | Alto | Flujo de datos unidireccional (`State`, `Intent`, un único `StateFlow`) |
| **Calidad y legibilidad del código** | Alto | Separación clara, buenas convenciones de nombres, inmutabilidad |
| **Dominio de Jetpack Compose** | Alto | UI declarativa, recomposición eficiente, componentes Material 3 |
| **Manejo de estados** | Alto | Manejo fluido de los estados `Loading`, `Error` y `Success` |
| **Separación de responsabilidades** | Medio | Aislar la capa de datos de los componentes de UI y del ViewModel |
| **Navegación y paso de datos** | Medio | Pasar argumentos entre rutas de Navigation Compose conservando los filtros de la lista |
| **Casos borde y nulabilidad** | Medio | Parsing seguro de atributos JSON faltantes, listas vacías y coordenadas nulas |

---

## Stack técnico y herramientas

- **Lenguaje:** Kotlin 1.9+
- **Framework de UI:** Jetpack Compose + Material Design 3
- **Datos asíncronos:** Kotlin Coroutines + Flow / StateFlow
- **Red:** Retrofit 2 + OkHttp + Gson
- **Navegación:** Navigation Compose
- **Mapas:** Google Maps Compose SDK
- **Carga de imágenes:** Coil Compose
- **Fuente de datos:** [REST Countries API v3.1](https://restcountries.com/)

---

## Arquitectura MVI (Model-View-Intent)

La pantalla de detalle aplica estrictamente el **patrón MVI** mediante `CountryDetailContract.kt`, para garantizar un flujo de datos predecible y unidireccional y transformaciones de estado claras.

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
         +-------------------------------------------------+
         |                                                 |
         v                                                 |
  +--------------+         +--------------+         +--------------+
  |  UI View     |  -----> |    Intent    |  -----> |  ViewModel   |
  |  (Compose)   |         | (User Event) |         | (MVI Engine) |
  +--------------+         +--------------+         +--------------+
         ^                                                 |
         |                   +---------+                   |
         +------------------ |  State  | <-----------------+
                             +---------+
</pre>

### Componentes del contrato

1. **State:** data class inmutable que representa toda la UI de la pantalla (`isLoading`, `countryDetail`, `errorMessage`).
2. **Intent:** sealed class que captura las interacciones del usuario (por ejemplo `LoadCountryDetail`, `RetryFetch`, `OnBackClicked`).
3. **ViewModel:** procesa los eventos `Intent`, ejecuta las peticiones de red con Coroutines y expone un único `StateFlow<CountryDetailState>`.

---

## Funcionalidades implementadas

1. **Vista interactiva de detalle del país:**
   - **Integración con Google Maps:** un MapView centrado en las coordenadas del país con un marcador personalizado.
   - **Atributos completos:** nombre oficial y común, bandera, capital, región y subregión, población formateada, superficie ($\text{km}^2$), monedas, idiomas oficiales y zonas horarias.
   - **Países fronterizos:** lista interactiva de países vecinos con navegación directa.

2. **Navegación type-safe y conservación del estado:**
   - Conecta la lista del catálogo con la vista de detalle usando **Navigation Compose**.
   - Conserva la búsqueda activa y los filtros por región al volver a la lista.

3. **Límites de error y casos borde:**
   - Componentes shimmer de `Loading` durante las peticiones de red.
   - Estados de `Error` con opción de reintentar ante conexiones débiles o respuestas incompletas.
   - Manejo seguro de nulos para países sin capital, coordenadas o monedas.

---

## Estructura del proyecto

<pre style="white-space: pre; font-family: monospace; font-size: 0.8rem; line-height: 1.35; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
com.deymervilla.countryexplorer
├── data/
│   ├── api/                  # RestCountriesApiService (Retrofit)
│   ├── dto/                  # CountryDTO, CurrencyDTO, LanguageDTO
│   └── repository/           # CountryRepositoryImpl
├── domain/
│   ├── model/                # CountryDomainModel
│   └── mapper/               # CountryMapper extensions
├── presentation/
│   ├── welcome/              # WelcomeScreen Compose
│   ├── list/                 # CountryListScreen & SearchFilters
│   └── detail/               # CountryDetailScreen (MVI)
│       ├── CountryDetailContract.kt   # State, Intent & SideEffects
│       ├── CountryDetailViewModel.kt  # MVI ViewModel
│       └── components/       # CountryMapView, FlagHeader, InfoChips
└── navigation/               # AppNavigation & Route Destinations
</pre>

---

## Logros y valor agregado (extras)

- **Separación del modelo de dominio:** los DTOs de la API se separaron de los modelos de dominio de la UI para aislar la lógica de parsing.
- **Corrección de errores en el código base:** se identificaron y resolvieron fallos de persistencia del estado presentes en la plantilla inicial.
- **Listo para inyección de dependencias:** los contratos de repositorio y ViewModel se estructuraron para integrarse de inmediato con Hilt o Koin.
- **Pulido de la UI en Compose:** transiciones de entrada suaves entre los elementos de la lista y la vista de detalle.
