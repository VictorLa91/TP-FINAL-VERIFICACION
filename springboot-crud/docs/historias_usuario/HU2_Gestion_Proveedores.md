# Historia de Usuario 2: Administración de Proveedores y Vinculación

**ID**: HU002 | **Requerimiento**: [REQ2](../requerimientos/REQ2_gestion_proveedores.md) | **Estado**: ✅ COMPLETADO

## Resumen de Implementación
- Creación de la entidad `Supplier` e interfaz de datos.
- Diseño e implementación de API RESTful para la administración del catálogo.
- Vinculación obligatoria `@ManyToOne` en `Product` con validación `@NotNull` y carga de tipo `EAGER` por rendimiento.
- Integración con Swagger/OpenAPI docs para operaciones de proveedor.


## Descripción
Como Encargado de Compras,  
quiero gestionar el catálogo de proveedores y asociarlos a los productos,  
para saber exactamente a quién comprar cada artículo cuando se acabe el stock.

## Criterios de Aceptación

### Escenario 1: Creación de un proveedor
**Dado** que se ingresan el nombre, teléfono y dirección del proveedor,  
**Cuando** se envía la solicitud de registro,  
**Entonces** el sistema crea el proveedor y lo habilita para ser asociado a productos.

### Escenario 2: Vinculación obligatoria al producto
**Dado** que se está registrando un nuevo producto,  
**Cuando** se intenta guardar,  
**Entonces** el sistema debe validar que se haya seleccionado un ID de proveedor válido y existente. De lo contrario, la transacción debe fallar con error 400.

### Escenario 3: Recuperar productos por proveedor
**Dado** que existen varios productos asignados al Proveedor "A",  
**Cuando** se consulta el detalle del Proveedor "A",  
**Entonces** el sistema debe opcionalmente listar la colección completa de productos que le pertenecen para facilitar la reposición masiva.
