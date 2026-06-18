# Historia de Usuario Frontend 2: Catálogo Visual de Proveedores

**ID**: HU-FE002 | **Relacionado**: [HU002](./HU2_Gestion_Proveedores.md) | **Estado**: ⏳ PENDIENTE

## Descripción
**Como** Encargado de Compras,  
**Quiero** un módulo para registrar y modificar los datos de contacto de los proveedores,  
**Para** mantener actualizado el directorio necesario para el reabastecimiento de productos.

## Diseño de Pantalla

### Vista de Módulo (`pages/suppliers`)
- **Listado en Grid o Tabla**: Tarjetas o Tabla mostrando Nombre, Medio de Contacto (Tel/Mail) y Dirección.
- **Acciones Rápidas**: Botones para Editar datos o Dar de baja (Eliminar).
- **Buscador**: Búsqueda reactiva por nombre del proveedor.

### Formulario de Carga
- **Nombre**: Input de texto (Requerido, no vacío).
- **Contacto**: Input de texto (Teléfono, Email, etc.).
- **Dirección**: Área de texto o Input simple.

---

## Criterios de Aceptación

### Escenario 1: Carga de Directorio
**Dado** que existen proveedores en el sistema,  
**Cuando** el usuario ingresa a la sección de proveedores,  
**Entonces** el componente debe consumir `GET /suppliers` y renderizar cada proveedor en una fila/tarjeta ordenada alfabéticamente.

### Escenario 2: Validación obligatoria de Nombre
**Dado** el formulario de nuevo proveedor,  
**Cuando** el usuario deja en blanco el campo "Nombre" e intenta enviar,  
**Entonces** el campo debe tornarse rojo, mostrar un mensaje *"El nombre es obligatorio"* y bloquear la llamada a la API.

### Escenario 3: Modificación Exitosa
**Dado** un proveedor seleccionado para editar,  
**Cuando** el usuario modifica la dirección y presiona "Actualizar",  
**Entonces** el frontend envía un `PUT /suppliers/{id}` y muestra un banner verde de confirmation, actualizando instantáneamente la vista sin forzar un F5 (recarga de página completa).
