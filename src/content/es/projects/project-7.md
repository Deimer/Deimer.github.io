---
title: 'iBank: app de banca móvil segura'
description: App bancaria Android completa y multimódulo, construida como prueba técnica para Stori, con Clean Architecture, MVVM, persistencia con Room, Jetpack Compose e internacionalización en dos idiomas.
seo:
  title: 'iBank: app de banca móvil segura'
  description: App bancaria Android multimódulo para Stori con Clean Architecture, MVVM, Room, Jetpack Compose e internacionalización.
---


**Resumen del proyecto:**  
**iBank** es una aplicación de banca móvil Android de alta seguridad y rica en funcionalidades, desarrollada como prueba técnica para **Stori**. Construida con estándares modernos de Android, Clean Architecture multimódulo y MVVM, soporta el onboarding completo del usuario (incluida la captura de foto de identidad), autenticación segura, saldo en tiempo real, historial de transacciones, recargas instantáneas y transferencias entre amigos.

---

## Stack técnico y aspectos destacados

| Categoría | Tecnologías y librerías |
|---|---|
| **Lenguaje** | Kotlin 1.9+ |
| **Framework de UI** | Jetpack Compose (Material Design 3) |
| **Arquitectura** | Clean Architecture + patrón MVVM |
| **Inyección de dependencias** | Hilt |
| **Persistencia** | Room Database (*única fuente de verdad*) |
| **Red** | Retrofit 2 + interceptores de OkHttp |
| **Flujos asíncronos** | Kotlin Coroutines + Flow / StateFlow |
| **Internacionalización** | Soporte multiidioma (inglés y español) |
| **CI/CD** | Pipelines automatizados de build y pruebas |
| **Backend** | Servicios de Firebase |

---

## Arquitectura y aislamiento modular

La aplicación sigue estrictamente **Clean Architecture** y los **principios SOLID** (en especial el principio de responsabilidad única). Los componentes se organizan en módulos especializados para garantizar alta testeabilidad y escalabilidad:

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
presentation (Compose UI) ──> usecase ──> repository ──┬──> datasource ──> network
                                                       └──> database
</pre>

### Módulos principales

1. **`app`**: punto de entrada, inicialización del grafo de dependencias de Hilt y hosts de navegación global.
2. **`network`**: configuración de Retrofit, interceptores de logging HTTP, endpoints REST y payloads de red.
3. **`database`**: configuración de Room, DAOs, entidades de usuario y registros seguros de transacciones.
4. **`datasource`**: implementaciones concretas que aíslan el acceso local a SQLite y las peticiones al servidor.
5. **`repository`**: implementaciones de repositorio que gestionan la caché local y la sincronización remota.
6. **`usecase`**: lógica de negocio en Kotlin puro que encapsula las reglas bancarias (por ejemplo, validación de saldo y ejecución de transferencias).
7. **`presentation`**: temas de UI, design tokens, paletas de color, textos localizados (i18n) y componentes de Compose.

---

## Capacidades funcionales clave

1. **Onboarding ágil y captura KYC:**
   - Flujo de creación de cuenta que recoge los datos de identidad con captura de cámara integrada para la verificación con foto.

2. **Autenticación con manejo de sesión:**
   - Splash que dirige las sesiones activas directamente al inicio o exige un inicio de sesión seguro.

3. **Movimientos y saldo de la cuenta:**
   - Cálculo del saldo en tiempo real, historial detallado de transacciones y vista de comprobantes.

4. **Recargas instantáneas y transferencias P2P:**
   - Recargas de saldo directas y transferencias de dinero entre amigos con reglas de validación y pantallas de confirmación inmediata.

5. **Navegación type-safe en Compose y estado desacoplado:**
   - Las pantallas reciben data classes inmutables como parámetros de navegación, aislando cada composable de las instancias de `NavHostController`.

6. **Internacionalización completa (i18n):**
   - Traducción nativa al **inglés** y al **español**, adaptándose automáticamente a la configuración del sistema.

---

## Estructura del proyecto

<pre style="white-space: pre; font-family: monospace; font-size: 0.8rem; line-height: 1.35; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
iBank/
├── app/          # Application setup, Hilt graph & Main Activity
├── network/      # Retrofit services, HTTP interceptors & DTOs
├── database/     # Room configuration, DAOs & Entities
├── datasource/   # Remote and Local Data Source implementations
├── repository/   # Repository contracts & data arbitrators
├── usecase/      # Isolated financial business logic
├── presentation/ # Jetpack Compose UI, Themes, i18n resources & navigation
└── build.gradle  # Root Gradle dependency configuration
</pre>

---

## Estrategia de pruebas y aseguramiento de calidad

La base de código incluye suites de pruebas diseñadas para proteger las transacciones de negocio críticas:

```bash
# Execute local unit tests across UseCases, Repositories, and ViewModels
./gradlew test

# Execute instrumented UI and Room Database integration tests
./gradlew connectedAndroidTest
