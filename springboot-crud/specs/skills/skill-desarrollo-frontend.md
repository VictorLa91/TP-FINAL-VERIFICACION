# Skill: Desarrollo de Funcionalidades Frontend en Angular

Este archivo guía a los asistentes de IA para la construcción modular y consistente de nuevas vistas, componentes y la integración con la API REST backend dentro del proyecto Angular.

## Flujo de Implementación Estándar

Cuando se solicite desarrollar una nueva pantalla o integración de datos, seguir estrictamente estos pasos:

### 1. Definición de Modelos (`shared/models`)
- Definir la interfaz que represente la entidad recibida del Backend.
- Ubicación: `src/app/shared/models/nombre-entidad.model.ts`.

```typescript
export interface NombreEntidad {
  id?: number;
  nombre: string;
  // ... campos correspondientes al Backend
}
```

### 2. Creación de Servicios de API (`shared/services/api`)
- Generar un servicio dedicado a consumir el controlador de la entidad.
- Ubicación: `src/app/shared/services/api/nombre-entidad.service.ts`.
- Asegurarse de incluir el manejo correcto de tipos con `HttpClient`.

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NombreEntidad } from '../../models/nombre-entidad.model';
import { environment } from '../../../../environments/environment'; // Si aplica

@Injectable({
  providedIn: 'root'
})
export class NombreEntidadService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/endpoint`; // O URL base configurada

  getAll(): Observable<NombreEntidad[]> {
    return this.http.get<NombreEntidad[]>(this.apiUrl);
  }
  
  // Métodos CRUD...
}
```

### 3. Construcción de Componentes Reutilizables (`shared/components`)
- Si la funcionalidad requiere elementos gráficos genéricos (un selector, una tarjeta específica, un loader), crearlos primero en `shared/components`.
- **REGLA DE ORO**: Todo componente DEBE tener su trinidad de archivos físicos:
  - `.ts`: Standalone component.
  - `.html`: Uso de sintaxis moderna `@if` / `@for`.
  - `.css`: Solo para personalización extrema; preferir clases utilitarias Tailwind v4 en el HTML.

### 4. Desarrollo de la Página Principal (`pages`)
- Montar la vista orquestadora en el directorio `pages`.
- Inyectar el servicio de API y realizar la llamada inicial.
- Utilizar el pipe `| async` en el template para consumir la data, o suscribirse en `ngOnInit` manejando la desuscripción si es necesario transformar datos antes de renderizar.

## Uso de Estilos y UI

1. **Tailwind v4**: Nunca escribir CSS plano para espaciados (`margin`, `padding`), colores o layouts flexbox/grid. Usar clases como `flex`, `gap-4`, `p-6`, `bg-white`, `dark:bg-gray-900`.
2. **Iconografía**: Extraer o reutilizar el código SVG inyectable de la librería TailAdmin o plantillas base. Ejemplo de botón con icono:
   ```html
   <button class="...">
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" ...>
       <path d="..." fill="currentColor"/>
     </svg>
     Acción
   </button>
   ```
3. **Modo Oscuro**: Recordar prefijar clases oscuras (`dark:text-gray-400`) para dar soporte nativo al switch de tema.
