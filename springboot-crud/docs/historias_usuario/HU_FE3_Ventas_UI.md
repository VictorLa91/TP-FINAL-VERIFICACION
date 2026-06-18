# Historia de Usuario Frontend 3: Terminal de Ventas y Monitor de Estados

**ID**: HU-FE003 | **Relacionado**: [HU003](./HU3_Flujo_Ventas.md) | **Estado**: ⏳ PENDIENTE

## Descripción
**Como** Operador de Ventas,  
**Quiero** una interfaz interactiva para armar pedidos ("Carrito de compras") y cambiar el estado de los cobros,  
**Para** asegurar la trazabilidad económica y visual de cada transacción.

## Diseño de Pantalla

### Vista de Registro de Nueva Venta (`pages/sales/new`)
- **Selector de Producto**: Buscador autocomplete para añadir items.
- **Lista del Carrito**: Tabla dinámica mostrando Producto, Precio Unit, Cantidad (ajustable +/-) y Subtotal.
- **Panel de Resumen**: Cálculo en vivo del `Total General` sumando subtotales.
- **Botón "Crear Venta"**: Lanza la venta en estado inicial `PENDIENTE`.

### Monitor de Ventas (`pages/sales/board`)
- **Lista/Kanban**: Visualización de ventas agrupadas por estado (Pendiente, Pagada, Finalizada, Cancelada).
- **Badge Dinámico**: Colores según estado: Amarillo (Pendiente), Verde (Pagada), Azul (Finalizada), Rojo (Cancelada).
- **Controles de Transición**: Botones de acción contextuales para disparar las transiciones de API (`PAGAR`, `FINALIZAR`, `CANCELAR`).

---

## Criterios de Aceptación

### Escenario 1: Carrito dinámico
**Dado** que el operador está agregando productos al carrito,  
**Cuando** cambia la cantidad de un ítem de 1 a 2,  
**Entonces** el frontend debe recalcular y mostrar inmediatamente el `Total Amount` proyectado sin invocar al API backend.

### Escenario 2: Bloqueo visual por falta de productos
**Dado** una venta nueva vacía,  
**Cuando** no hay ítems agregados al carrito,  
**Entonces** el botón "Finalizar Pedido" debe estar inactivo (`disabled`).

### Escenario 3: Flujo de Pago y feedback de stock
**Dado** una venta en estado `PENDIENTE` en el monitor de ventas,  
**Cuando** el operador pulsa el botón "Marcar como Pagada",  
**Entonces** el frontend invoca `PATCH /sales/{id}/pagar` y al recibir confirmación exitosa, desplaza la tarjeta a la columna "PAGADA" con una animación visual suave.

### Escenario 4: Error por falta de stock (NegocioException)
**Dado** que la API devuelve un error 400 `"No hay stock suficiente para el producto X"`,  
**Cuando** el operador intenta pagar una venta,  
**Entonces** el frontend debe interceptar la excepción y mostrar una alerta flotante con el mensaje exacto retornado por el backend, impidiendo el avance del estado de la venta.
