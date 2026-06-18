# Historia de Usuario 1: Gestión de Stock de Productos

**ID**: HU001 | **Requerimiento**: [REQ1](../requerimientos/REQ1_gestion_stock.md) | **Estado**: ✅ COMPLETADO

## Resumen de Implementación
- Refactor a POJO nativo por limitación de entorno con Lombok.
- Implementación de validación `@Min(0)` en el modelo.
- Manejo global de excepciones a través de `GlobalExceptionHandler` (`NegocioException`).
- Swagger UI implementado en `ProductController`.


## Descripción
Como Administrador de Inventario,  
quiero registrar productos y visualizar sus cantidades,  
para mantener un control preciso del stock físico y evitar quiebres de stock.

## Criterios de Aceptación

### Escenario 1: Alta exitosa de un producto
**Dado** que el administrador proporciona un nombre de producto válido, un precio positivo y una cantidad inicial igual o mayor a cero,  
**Cuando** solicita guardar el producto,  
**Entonces** el sistema debe persistir los datos en la base de datos y retornar el objeto creado con su respectivo ID único.

### Escenario 2: Rechazo de stock negativo
**Dado** que el administrador intenta dar de alta un producto con una cantidad inicial negativa (ej. -5),  
**Cuando** solicita guardar el producto,  
**Entonces** el sistema debe impedir el registro y retornar un mensaje de error indicando que el stock no puede ser negativo.

### Escenario 3: Consulta de existencia actual
**Dado** que existen productos cargados en el sistema,  
**Cuando** el usuario solicita el listado de productos o realiza una búsqueda por ID,  
**Entonces** el sistema debe mostrar el valor numérico exacto del stock (`quantity`) actual para cada ítem.

### Escenario 4: Actualización manual de stock
**Dado** un producto existente en la base de datos,  
**Cuando** se recibe un ajuste manual de stock (entrada/salida física),  
**Entonces** el campo `quantity` debe sobreescribirse con el nuevo valor, siempre validando que el resultado final no sea negativo.
