---
title: 'InterData: motor Android multimódulo de sincronización de versiones'
description: App Android multimódulo de alto rendimiento desarrollada para Interrapidisimo, con control dinámico de versiones vía API, sincronización con Room SQLite y esquemas de base de datos locales.
seo:
  title: 'InterData: motor Android multimódulo de sincronización de versiones'
  description: App Android multimódulo para Interrapidisimo con control de versiones vía API, sincronización con Room y GitFlow.
---


**Resumen del proyecto:**  
**InterData** es una aplicación Android empresarial y modular desarrollada como prueba técnica para **Interrapidisimo**. Funciona como gestor de seguridad, parámetros del sistema y sincronización de datos locales. Valida la autenticación del usuario, compara en tiempo real la versión semántica de la app con las restricciones de la API remota y sincroniza esquemas de base de datos dinámicos y localidades en un motor local **Room SQLite** para garantizar alta disponibilidad offline.

---

## Stack técnico y librerías

| Área estratégica | Tecnologías aplicadas |
|---|---|
| **Lenguaje** | Kotlin 1.9+ |
| **Framework de UI** | Jetpack Compose + Material Design 3 |
| **Arquitectura** | Clean Architecture multimódulo + MVVM + patrón Repository |
| **Inyección de dependencias** | Hilt |
| **Persistencia** | Room Database (mapeo de entidades y esquemas SQLite) |
| **Red** | Retrofit 2 + OkHttp (headers e interceptores personalizados) |
| **Flujos asíncronos** | Kotlin Coroutines + Flow / StateFlow |
| **Optimización de layouts** | Medidas intrínsecas de Compose (`IntrinsicSize.Max`) |

---

## Arquitectura de dependencias multimódulo

Para garantizar una separación estricta de responsabilidades, compilaciones incrementales rápidas y reutilización, el proyecto se separa físicamente en módulos Gradle independientes:

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
app ──> presentation ──> usecase ──> repository ──┬──> datasource ──> network
                                                  └──> database
</pre>

## Estrategia GitFlow y gestión del flujo de trabajo

Para asegurar un proceso de desarrollo estructurado, trazable y sin conflictos, el proyecto adoptó estrictamente la metodología **GitFlow**. Esta estrategia aisló por completo el desarrollo en curso de las versiones estables de producción, optimizando el ciclo de vida de cada feature y corrección.

---

### Arquitectura de ramas

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
main (Production / Stable Releases)
  ▲
  │ (Pull Requests via CI/CD Pipelines)
  │
develop (Continuous Feature Integration)
  ▲
  ├─► feat/ITD-015-create-splash-screen
  ├─► feat/ITD-016-create-login-screen
  ├─► feat/ITD-020-create-unit-tests
  └─► fix/ITD-023-update-hilt-version
</pre>

---

### Beneficios clave del flujo de trabajo

1. **Nombres estandarizados e integración con el seguimiento de tickets:**
   - Cada feature o parche se desarrolló en ramas atómicas dedicadas, etiquetadas con su ID de ticket (`feat/ITD-XXX` para features, `fix/ITD-XXX` para correcciones).
   - Trazabilidad 1:1 entre el código fuente, los Pull Requests de GitHub y las tareas del proyecto.

2. **Aislamiento por módulos y capas:**
   - La arquitectura multimódulo se reflejó directamente en el flujo de Git. Cada módulo y capa (`presentation`, `usecase`, `repository`, `database`, `network`) tuvo ramas de desarrollo aisladas (por ejemplo `feat/ITD-008-setup-database-module`, `feat/ITD-011-implement-usecase-layer`).
   - Evitó colisiones de código y redujo drásticamente los conflictos de merge al integrar las capas.

3. **Code reviews y Pull Requests obligatorios:**
   - Se restringieron los commits directos a `main` o `develop`. Cada incremento se integró exclusivamente mediante **Pull Requests (#PRs)** individuales, con revisión de pares, pruebas unitarias automatizadas y ejecución de **CI/CD** (`feat/ITD-021-implement-cd-and-ci`).

4. **Estabilidad en producción (`main` vs `develop`):**
   - La rama `main` se mantuvo siempre limpia, representando versiones listas para producción.
   - La rama `develop` funcionó como bus central de integración de features, garantizando que el trabajo incompleto nunca afectara la estabilidad de las versiones.

### Representación de las dependencias entre módulos (`build.gradle.kts`)

A diferencia de las aplicaciones monolíticas, el aislamiento entre módulos se controla estrictamente en la capa de compilación:

```kotlin
// Inside :presentation module build.gradle.kts
dependencies {
    implementation(project(":usecase"))
}

// Inside :repository module build.gradle.kts
dependencies {
    implementation(project(":datasource"))
    implementation(project(":network"))
    implementation(project(":database"))
}

