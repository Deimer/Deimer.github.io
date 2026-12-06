---
title: Desarrollador Android Specialist II en SQDM
excerpt: Construí una app Android de punto de venta para la venta de chance, loterías y rifas, que corría en terminales POS Android dedicadas. Impresión de tiquetes, ventas offline-first con Realm, sincronización segura con los servicios centrales y una base de código en Kotlin sobre MVVM y Clean Architecture.
period: 'nov 2018 - abr 2019 (6 meses)'
seo:
  title: Desarrollador Android Specialist II - SQDM | Deymer Villa
  description: Experiencia de Deymer Villa en SQDM construyendo una app POS Android para venta de chance, loterías y rifas con impresión de tiquetes y ventas offline.
---

## Sobre SQDM

**SQDM** es una empresa de consultoría TI y desarrollo de software con sede en Bogotá, Colombia. Construye productos digitales a la medida, integra sistemas y provee talento técnico especializado para clientes corporativos en Latinoamérica.

---

## El producto: venta de juegos de azar en terminales POS Android

En SQDM trabajé en una **aplicación de punto de venta para el sector de juegos de azar y loterías**. Corría en **terminales POS Android** dedicadas: dispositivos portátiles con impresora térmica integrada y teclado físico, usados por vendedores en puntos callejeros y locales comerciales.

Desde un solo dispositivo, los vendedores podían vender e imprimir tiquetes de:

- **Chance**, el juego diario de números de Colombia ligado a los sorteos oficiales de lotería.
- **Loterías**, con billetes completos y fracciones.
- **Rifas**, con boletas numeradas y fechas de sorteo fijas.
- **Otras apuestas y juegos** ofrecidos por el operador.

Cada venta tenía que ser rápida, imprimirse de forma confiable y registrarse exactamente una vez, incluso cuando la terminal perdía conectividad.

---

## Alcance técnico y aportes

* **Integración con el hardware POS Android:** integración del SDK del fabricante de la terminal para controlar la **impresora térmica integrada**, formateando tiquetes con los detalles del juego, los números elegidos, los valores, un serial único y un **código de barras / QR** para su validación posterior. Manejo de los estados de la impresora (sin papel, sobrecalentamiento, batería baja) para que nunca se confirmara una venta sin tiquete impreso.
* **Flujos de venta pensados para el dispositivo:** pantallas de venta por juego adaptadas a pantallas POS pequeñas y teclados físicos, con ingreso rápido de números, validación de apuestas (dígitos permitidos, valores y límites por juego) y pasos de confirmación claros que mantenían el ritmo del vendedor en los momentos de mayor demanda.
* **Ventas offline-first con Realm:** uso de **Realm** como fuente de verdad local para ventas, sorteos y catálogo, de modo que la terminal siguiera vendiendo durante las caídas de conexión. Las transacciones pendientes se encolaban y sincronizaban en orden al volver la red, evitando duplicados y ventas perdidas.
* **Calendario de sorteos y cierres de venta:** sincronización de los calendarios de sorteos y horarios de cierre desde el backend, aplicándolos en el dispositivo para bloquear la venta de un sorteo una vez pasada su hora de cierre.
* **Sincronización segura con los servicios centrales:** conexión de la app con los servicios del operador mediante **Retrofit** para autorizar ventas, descargar configuración y subir transacciones. **RxAndroid** manejaba la sincronización en segundo plano, los reintentos y los flujos de eventos sin bloquear la UI.
* **Reportes del vendedor y cierre diario:** resúmenes de ventas y reportes de cierre del día que los vendedores podían revisar e imprimir desde la terminal para el cuadre de caja.
* **Arquitectura y adopción de Kotlin:** nuevos módulos escritos en **Kotlin** con **MVVM**, **Clean Architecture** y el **patrón Repository**, manteniendo el código específico del hardware (impresora y servicios del dispositivo) detrás de interfaces para que las reglas de negocio fueran testeables e independientes del modelo de terminal. **Dagger 2** gestionaba la inyección de dependencias.
* **Componentes de UI personalizados:** vistas y componentes visuales reutilizables que simplificaban interacciones complejas en pantallas compactas.
