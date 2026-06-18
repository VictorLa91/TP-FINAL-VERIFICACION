# REQ3: Gestión y Flujo de Ventas

## Descripción
Se requiere la capacidad de registrar nuevas ventas en el sistema y controlar el ciclo de vida de las mismas a través de estados bien definidos, facilitando la trazabilidad desde la intención de compra hasta la entrega o cancelación.

## Criterios de Aceptación
1. Al crear una venta, el estado inicial por defecto es **PENDIENTE**.
2. El sistema debe permitir la transición de estados siguiendo las reglas del negocio.
3. Al pasar al estado **PAGADA**, se debe validar que existe stock suficiente de los productos incluidos y descontarlo (vincular con REQ1).
4. Estados válidos:
   - **PENDIENTE**: Creada pero sin confirmación de pago.
   - **PAGADA**: Pago confirmado, pendiente de entrega/cierre.
   - **FINALIZADA**: Venta entregada y proceso concluido.
   - **CANCELADA**: La venta se anula (puede ocurrir desde PENDIENTE o PAGADA, si es desde PAGADA requiere devolver stock).

## Diagrama de Estados de la Venta

```mermaid
stateDiagram-v2
    [*] --> PENDIENTE : Registro de Venta
    
    PENDIENTE --> PAGADA : Confirmar Pago (Descuenta Stock)
    PENDIENTE --> CANCELADA : Cancelar por Usuario/Timeout
    
    PAGADA --> FINALIZADA : Completar Entrega
    PAGADA --> CANCELADA : Cancelación Especial (Repone Stock)
    
    FINALIZADA --> [*]
    CANCELADA --> [*]
```
