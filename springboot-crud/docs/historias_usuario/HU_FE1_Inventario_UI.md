# Historia de Usuario Frontend 1: Interfaz de Gestión de Inventario

**ID**: HU-FE001 | **Relacionado**: [HU001](./HU1_Gestion_Stock.md) | **Estado**: ⏳ PENDIENTE

## Descripción
**Como** Administrador de Inventario,  
**Quiero** una interfaz visual intuitiva para listar, crear y editar productos,  
**Para** controlar el stock del almacén en tiempo real sin necesidad de interactuar directamente con la base de datos o API.

## Diseño de Pantalla (Dashboard)

### Vista de Listado (`pages/inventory`)
- **Tabla de Datos**: Columnas para ID, Nombre del Producto, Stock Actual, Precio Unitario, Proveedor y Acciones (Editar/Eliminar).
- **Filtro de Búsqueda**: Barra superior para filtrar por nombre.
- **Botón de Acción**: "Añadir Producto" para abrir el formulario modal o redireccionar.
- **Indicadores visuales**: Resaltar en rojo filas cuyo stock sea menor a 5 unidades (Bajo Stock).

### Formulario (Modal/Página)
- **Campo Nombre**: Input de texto (Requerido).
- **Campo Cantidad**: Input numérico (Mínimo 0, Requerido).
- **Campo Precio**: Input numérico decimal (Mínimo 0, Requerido).
- **Selector Proveedor**: Dropdown de selección cargado dinámicamente desde la API de Proveedores.

---

## Criterios de Aceptación

### Escenario 1: Visualización inicial
**Dado** que el usuario accede al módulo de Inventario,  
**Cuando** la página carga,  
**Entonces** se debe realizar una petición `GET /products` y poblar la tabla con la respuesta, mostrando un *spinner* de carga mientras los datos no estén listos.

### Escenario 2: Creación de producto con validación cliente
**Dado** que el usuario intenta registrar un producto con stock negativo,  
**Cuando** ingresa el valor `-10` en el formulario,  
**Entonces** el botón "Guardar" debe inhabilitarse visualmente y mostrar un mensaje de validación nativa: *"El stock no puede ser menor que cero"*, antes de enviar la petición al API.

### Escenario 3: Guardado exitoso e integración de Proveedores
**Dado** un formulario lleno correctamente con un Proveedor seleccionado,  
**Cuando** el usuario hace clic en "Guardar",  
**Entonces** la aplicación debe enviar un `POST /products` y, ante una respuesta 201 Success, mostrar una notificación *Toast* de éxito y refrescar automáticamente la lista principal.

### Escenario 4: Gestión de errores del API
**Dado** que el servidor de backend se encuentra apagado o inaccesible,  
**Cuando** el usuario intenta cargar la lista o guardar un ítem,  
**Entonces** el frontend debe capturar el error HTTP y mostrar un mensaje amigable: *"No se pudo conectar con el servidor, intente más tarde"*, evitando la ruptura de la UI.
