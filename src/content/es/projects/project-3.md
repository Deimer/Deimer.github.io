---
title: 'FakeStore App: arquitectura e-commerce offline-first'
description: App Android de e-commerce moderna construida con Clean Architecture, patrón MVI, Jetpack Compose, persistencia con Room como única fuente de verdad e inyección de dependencias con Hilt.
seo:
  title: 'FakeStore App: arquitectura e-commerce offline-first'
  description: App Android de e-commerce con Clean Architecture, MVI, Jetpack Compose, Room como única fuente de verdad y Hilt.
---


**Resumen del proyecto:**  
**FakeStore App** es una aplicación Android lista para producción que consume la [Fake Store API](https://fakestoreapi.com). Construida como prueba técnica para mostrar estándares actuales de ingeniería Android, ofrece un catálogo e-commerce offline-first, actualizaciones reactivas instantáneas, límites de error robustos, búsqueda dinámica de productos y favoritos persistentes.

---

## Demo en video

![Interacción con FakeStore App](https://github.com/user-attachments/assets/820198a2-2934-42c3-b841-3dc914f3001c)

---

## Stack técnico y aspectos destacados

| Categoría | Tecnologías y librerías |
|---|---|
| **Lenguaje** | Kotlin 1.9+ |
| **Framework de UI** | Jetpack Compose + Material Design 3 |
| **Arquitectura** | Clean Architecture + MVI (Model-View-Intent) |
| **Inyección de dependencias** | Hilt |
| **Persistencia** | Room Database (*única fuente de verdad*) |
| **Red** | Retrofit 2 + OkHttp (interceptores centralizados) |
| **Carga de imágenes** | Coil Compose (caché HTTP y en disco eficiente) |
| **Flujos asíncronos** | Kotlin Coroutines + Flow / StateFlow |
| **Gestión de dependencias** | Gradle Version Catalog (`libs.versions.toml`) |
| **Requisitos mínimos** | Android SDK 34 \| JDK 17 |

---

## Decisiones de arquitectura y patrones de diseño

### 1. Patrón Model-View-Intent (MVI)
Cada pantalla aplica un flujo de datos estrictamente unidireccional. Las transiciones de estado de la UI son predecibles, inmutables y fáciles de probar:

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
UI (Compose) ──> ViewModel (MVI) ──> UseCase ──> Repository ──> Local/Remote DS
     ^                                                             │
     └──────────────────────── Room Database <─────────────────────┘
                       (Single Source of Truth)
</pre>

### 2. Única fuente de verdad (offline-first)
El repositorio actúa como árbitro: muestra al instante los datos locales de **Room** cuando existen y obtiene actualizaciones de la API remota con Retrofit de forma asíncrona. Los DTOs se guardan como entidades locales antes de convertirse en modelos de dominio.

### 3. Manejo completo del estado
Todos los componentes de presentación muestran los estados MVI `Loading`, `Content` y `Error` con acciones de reintento, garantizando una recuperación fluida ante mala cobertura o datos faltantes del backend.

---

## Capacidades funcionales clave

1. **Exploración del catálogo y búsqueda en tiempo real:**
   - Consulta rápida y filtrado en tiempo real de productos por título y categoría.

2. **Favoritos persistentes y perfil de usuario:**
   - Guardado dinámico de productos favoritos en la base de datos local Room.
   - Panel de perfil con contadores en tiempo real de los artículos guardados.

3. **Capas de dominio y mapeo aisladas:**
   - Protocolos de mapeo estrictos que impiden que los DTOs de red o las entidades de base de datos lleguen a las vistas (`DTO -> Entity -> Domain Model`).

---

## Flujo de datos e interacción entre capas

<pre style="white-space: pre; font-family: monospace; font-size: 0.8rem; line-height: 1.3; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
+------------------+         +------------------+         +------------------+
|   Fake Store API |  --->   |    ProductDTO    |  --->   |  RemoteDataSource|
|   (REST Endpoint)|         | (Network Layer)  |         | (Retrofit Engine)|
+------------------+         +------------------+         +------------------+
                                                                   |
                                                                   v
+------------------+         +------------------+         +------------------+
|   ProductModel   |  <---   |  ProductEntity   |  <---   |   Room Database  |
|   (UI / Domain)  |         | (Database Layer) |         | (Local Source)   |
+------------------+         +------------------+         +------------------+
</pre>

---

## Estructura del proyecto

<pre style="white-space: pre; font-family: monospace; font-size: 0.8rem; line-height: 1.35; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
app/
├── data/
│   ├── database/        # Room: Database, DAOs, Entities
│   ├── datasource/      # Local and Remote DataSource implementations
│   └── network/         # Retrofit: ApiService, DTOs
├── domain/
│   ├── di/              # Hilt modules for domain dependencies
│   ├── mappers/         # Layer transformations (DTO -> Entity -> Model)
│   ├── models/          # Core business models
│   ├── repositories/    # Repository contracts and implementations
│   ├── usecases/        # Isolated business logic use cases
│   └── utils/           # Domain extensions & helper utilities
└── ui/
    ├── di/              # DispatcherModule, Coroutine Dispatcher Qualifiers
    ├── features/
    │   ├── alerts/      # Dialogs, snackbars & error boundary components
    │   ├── home/        # Main product list screen
    │   ├── product/     # Detailed product view
    │   ├── profile/     # User profile & favorites counter dashboard
    │   └── splash/      # Initial onboarding/splash screen
    ├── main/            # MainActivity entry point
    ├── navigation/      # AppNavigation & type-safe AppRoutes
    ├── presentation/
    │   ├── components/  # Reusable Compose widgets
    │   └── theme/       # Color palettes, typography & Material 3 schemes
    └── utils/           # UI helper functions & FlowExtensions
</pre>

---

## Estrategia de pruebas automatizadas

El repositorio incluye suites de pruebas que cubren pruebas unitarias y de integración instrumentadas:

```bash
# Execute local unit tests across Network, Local, Repository, and UseCases
./gradlew test

# Execute instrumented Room Database DAO tests on an Android Emulator
./gradlew connectedAndroidTest
