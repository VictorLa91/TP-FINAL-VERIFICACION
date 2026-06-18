# Arquitectura y Estructura Frontend

Este documento detalla la arquitectura técnica, organización de carpetas y estándares de desarrollo para el frontend de la aplicación **ng-tailadmin**.

## Stack Tecnológico
- **Framework**: Angular 21.x
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS v4
- **Componentes UI**: TailAdmin Template System
- **Visualización de Datos**: ApexCharts, AmCharts 5
- **Funcionalidades**: FullCalendar, Swiper, Flatpickr

## Estructura de Carpetas (`src/app`)

El proyecto sigue una estructura modular y basada en características para maximizar la reutilización.

```text
src/app/
  ├── pages/                    # Páginas completas accesibles por routing.
  ├── shared/                   # Todo lo compartido transversalmente.
  │   ├── components/           # Componentes visuales reutilizables.
  │   │   ├── ui/               # Botones, modals, alerts, badges básicos.
  │   │   ├── form/             # Elementos de formulario reusables.
  │   │   └── ...               # Componentes temáticos (auth, ecommerce).
  │   ├── layout/               # Header, Sidebar, Footer, AppLayout.
  │   ├── models/               # Interfaces y Clases de dominio (Tipado).
  │   ├── pipe/                 # Tuberías de transformación de datos.
  │   └── services/             # Servicios de lógica de negocio y UI.
  │       └── api/              # Servicios específicos para comunicación con el API.
  ├── app.config.ts             # Configuración global de la aplicación Angular.
  └── app.routes.ts             # Tabla de enrutamiento principal.
```

## Estándares de Componentes

Para asegurar la consistencia, todo nuevo componente debe seguir las siguientes reglas estrictas:

1. **Estructura de Archivos**: Cada componente debe residir en su propio directorio y contener obligatoriamente 3 archivos separados:
   - `nombre.component.ts`: Lógica y controladores.
   - `nombre.component.html`: Estructura y marcado.
   - `nombre.component.css`: Estilos específicos encapsulados (evitar estilos inline en el TS).
   
2. **Reutilización**: Antes de crear lógica visual, evaluar si puede generalizarse en un componente genérico dentro de `shared/components/ui`.
3. **Estilos**: Utilizar clases de utilidad de **Tailwind CSS v4** como primera opción. Evitar CSS puro excepto para animaciones complejas o sobreescrituras globales necesarias.
4. **Iconos**: Usar el sistema de iconos provisto por la plantilla TailAdmin (SVG nativos inyectados vía pipe `safeHtml` o embebidos en el HTML) para garantizar ligereza y consistencia visual.

## Manejo de Datos y API

1. **Modelos (`shared/models`)**:
   - Todo objeto que provenga o se envíe a la API REST **DEBE** tener una interfaz TypeScript definida aquí.
   - Nombres de archivos en kebab-case: `producto.model.ts`.

2. **Servicios de API (`shared/services/api`)**:
   - Centralizar las llamadas HTTP (`HttpClient`) para mantener las vistas libres de lógica de infraestructura.
   - Manejar correctamente los `Observables` y suscribirse usando el pipe `async` en las plantillas siempre que sea posible para evitar fugas de memoria.
   - Ejemplo de inyección: Usar la inyección moderna `inject(HttpClient)` o por constructor según convención de equipo.

## Mejores Prácticas Generales

- **Angular Standalone Components**: El proyecto prioriza el uso de componentes independientes (`standalone: true`), importando explícitamente lo necesario en cada componente (`CommonModule`, etc.).
- **Directivas de Flujo de Control Modernas**: Utilizar la nueva sintaxis de Angular (`@if`, `@for`, `@switch`) en lugar de las antiguas directivas estructurales (`*ngIf`, `*ngFor`).
