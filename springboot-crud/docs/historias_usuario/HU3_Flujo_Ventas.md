# Historia de Usuario 3: Registro de Venta y Gestión de Estados

**ID**: HU003 | **Requerimiento**: [REQ3](../requerimientos/REQ3_gestion_ventas.md) | **Estado**: ✅ COMPLETADO

## Resumen de Implementación
- Creación de modelo Maestro-Detalle (`Sale` y `SaleItem`).
- Implementación de motor de transiciones `@Transactional` en `SaleService`.
- Validación atómica de stock antes de confirmar pago.
- Mecanismo de devolución de stock al cancelar venta pagada.
- API enriquecida en Swagger con métodos PATCH para cambiar estados.


## Descripción
Como Operador de Ventas,  
quiero registrar transacciones de salida y actualizar su estado financiero/logístico,  
para garantizar que los ingresos y egresos de mercadería se reflejen en tiempo real.

## Criterios de Aceptación

### Escenario 1: Generación de Venta Inicial
**Dado** un conjunto de productos y un cliente,  
**Cuando** se inicia la transacción de venta,  
**Entonces** la venta se crea exitosamente en el sistema con el estado **PENDIENTE** y no se modifica el stock de los productos hasta el pago.

### Escenario 2: Pago de Venta y Descuento Automático de Stock
**Dado** una venta con estado **PENDIENTE**,  
**Cuando** el operador marca la venta como **PAGADA**,  
**Entonces** el sistema debe:
1. Validar que hay suficiente stock de cada ítem vendido.
2. Restar la cantidad vendida del stock actual (`quantity` de Product).
3. Cambiar el estado de la venta a **PAGADA**.

### Escenario 3: Denegación por Falta de Stock
**Dado** una venta PENDIENTE que incluye 10 unidades del Producto "X", pero solo quedan 5 en el inventario,  
**Cuando** se intenta transicionar a **PAGADA**,  
**Entonces** el sistema debe lanzar una excepción de negocio "Stock Insuficiente" y mantener la venta en estado **PENDIENTE** (o permitir su cancelación).

### Escenario 4: Cancelación y Retorno de Mercadería
**Dado** una venta que ya estaba en estado **PAGADA** (y por ende, ya se había descontado el stock),  
**Cuando** se cambia el estado a **CANCELADA**,  
**Entonces** el sistema debe reintegrar automáticamente las unidades vendidas al stock actual del producto para que vuelvan a estar disponibles para la venta.
