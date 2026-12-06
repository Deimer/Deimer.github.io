---
title: 'Navegación multimódulo entre Activities: desacoplando dependencias circulares'
description: Ejemplo de arquitectura que demuestra la navegación entre módulos de features Android desacoplados usando contratos de Intent explícitos, abstracciones por interfaces y deep links.
seo:
  title: 'Navegación multimódulo entre Activities: desacoplando dependencias circulares'
  description: Navegación entre módulos de features Android desacoplados con contratos de Intent, interfaces y deep links.
---


**Resumen del proyecto:**  
**Multi-Module Activity Navigation Sample** es una prueba de concepto de arquitectura creada por **David Vávra** (Google Developer Expert en Android). El repositorio aborda uno de los retos más críticos del desarrollo Android multimódulo: **navegar entre módulos de features sin crear dependencias circulares ni romper el encapsulamiento de las capas.**

---

## Stack técnico y núcleo de la arquitectura

| Categoría | Tecnologías y conceptos |
|---|---|
| **Lenguaje** | Kotlin 1.9+ |
| **Plataforma** | Android SDK |
| **Arquitectura** | Clean Architecture multimódulo |
| **Patrón de navegación** | Contratos de Intent / Deep Linking / interfaces de navegación |
| **Objetivo clave** | Cero acoplamiento en compilación entre módulos de features hermanos |

---

## El reto de la dependencia circular

En una base de código Android modularizada, los módulos de features independientes (por ejemplo `:feature_first` y `:feature_second`) no deben depender directamente entre sí (`:feature_first` $\to$ `:feature_second` y `:feature_second` $\to$ `:feature_first`). Las referencias directas impiden que sistemas como Gradle resuelvan el grafo de compilación, provocando errores de dependencia circular y un acoplamiento monolítico.

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
                     [ INVALID CIRCULAR DEPENDENCY ]
                    
    +------------------+                    +------------------+
    |  :feature_first  | --------(X)------> | :feature_second  |
    +------------------+ <-------(X)------- +------------------+
</pre>

---

## Patrón de navegación desacoplada

Para resolver esta restricción, las rutas de navegación se abstraen en un módulo común de contratos `:navigation`. Los módulos de features solo interactúan con los contratos, mientras que el módulo principal `:app` enlaza las implementaciones en tiempo de ejecución.

<pre style="white-space: pre; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
                         +------------------+
                         |       :app       |
                         |  (Binds Contracts|
                         |   & Navigation)  |
                         +------------------+
                           /              \
                          /                \
                         v                  v
              +------------------+    +------------------+
              |  :feature_first  |    | :feature_second  |
              +------------------+    +------------------+
                         \                  /
                          \                /
                           v              v
                         +------------------+
                         |   :navigation    |
                         | (Intent Contracts|
                         |  & Route Models) |
                         +------------------+
</pre>

---

## Funcionalidades técnicas y estrategias de implementación

1. **Módulo de contratos de navegación (`:navigation`):**
   - Declara interfaces en Kotlin puro, constructores de `Intent` explícitos y rutas de destino sin arrastrar dependencias de las implementaciones.

2. **Módulos de features desacoplados (`:feature_first`, `:feature_second`):**
   - Cada feature encapsula su propia `Activity` o controladores de UI.
   - La navegación entre módulos se dispara invocando los contratos expuestos por `:navigation`.

3. **Inversión de control en tiempo de ejecución (`:app`):**
   - El módulo `:app` depende de todos los módulos de features y de la capa de navegación. Conecta las implementaciones de navegación y resuelve dinámicamente las clases `Activity` de destino.

4. **Abstracción con deep links e Intents implícitos:**
   - Navega mediante esquemas URI o acciones de Intent dinámicas, de modo que los módulos de features no conocen las clases de destino.

---

## Estructura del proyecto

<pre style="white-space: pre; font-family: monospace; font-size: 0.8rem; line-height: 1.35; overflow-x: auto; background: #0d1117; color: #e6edf3; padding: 1rem; border: 1px solid #30363d; border-radius: 8px;">
root/
├── app/                  # Main entry point; builds final dependency graph
├── navigation/           # Shared navigation contracts, route definitions & Intent interfaces
├── feature_first/        # Isolated Feature 1 (FirstActivity & presentation logic)
└── feature_second/       # Isolated Feature 2 (SecondActivity & presentation logic)
</pre>

---

## Beneficios clave

- **Compilaciones más rápidas:** las compilaciones incrementales de Gradle se aceleran notablemente porque los módulos de features se construyen en paralelo.
- **Encapsulamiento estricto:** las features se pueden agregar, refactorizar o aislar sin romper los componentes hermanos.
- **Reutilización y escalabilidad:** los contratos de navegación sirven como una API limpia para aplicaciones Android empresariales.
