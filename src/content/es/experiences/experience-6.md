---
title: Desarrollador Android SSR en QuQo
excerpt: Lideré la migración de arquitectura de MVP a MVVM en el ecosistema comercial de QuQo. Implementación de rastreo GPS en tiempo real de pilotos, flujos con RxAndroid y patrones Repository seguros para la distribución minorista.
period: 'ago 2019 - ene 2020 (6 meses)'
seo:
  title: Desarrollador Android SSR - QuQo | Deymer Villa
  description: Experiencia de Deymer Villa en QuQo migrando de MVP a MVVM e implementando rastreo GPS en tiempo real para la distribución minorista.
---


## Sobre QuQo

**QuQo** es un marketplace digital B2B y startup de cadena de suministro creada para impulsar a las tiendas de barrio en Latinoamérica. La plataforma conecta directamente a pequeños comerciantes con grandes fabricantes de consumo masivo, agilizando la gestión de pedidos, la reposición de inventario y la logística de entrega.

---

## Alcance técnico e impacto en el negocio

En QuQo trabajé como Desarrollador Android Semi-Senior (SSR), enfocado en modernizar la arquitectura de la app, mejorar la logística de entregas en tiempo real y reforzar la seguridad en los flujos de los comerciantes.

* **Modernización de la arquitectura (de MVP a MVVM):** lideré la refactorización y migración de los módulos principales desde la arquitectura MVP heredada hacia **MVVM (Model-View-ViewModel)**, reduciendo drásticamente el acoplamiento y mejorando la estabilidad del ciclo de vida del estado.
* **Rastreo GPS en tiempo real:** implementación de las **APIs de ubicación GPS** en segundo plano para seguir a pilotos y repartidores en tiempo real, optimizando el ruteo de pedidos, la verificación de rutas y las métricas de entrega.
* **Implementación del patrón Repository:** capa **Repository** desacoplada para centralizar las fuentes de datos (bases de datos locales, APIs REST y Firebase), con una separación clara entre la lógica de negocio y el acceso a datos.
* **Flujos asíncronos y programación reactiva:** uso de **RxAndroid** para manejar flujos de datos de alta frecuencia, tareas en segundo plano y propagación de eventos sin bloquear la UI.
* **Autenticación y red:** integración de **Firebase Authentication** para inicio de sesión seguro con redes sociales. Interfaces de servicios REST con **Retrofit** para un procesamiento confiable de pedidos y gestión del catálogo.
* **Compatibilidad y ciclo de vida:** adopción de las librerías de compatibilidad **AndroidX** para garantizar un comportamiento consistente en distintos modelos y versiones de Android, manejando los componentes del **ciclo de vida de Android** sin fricción.
