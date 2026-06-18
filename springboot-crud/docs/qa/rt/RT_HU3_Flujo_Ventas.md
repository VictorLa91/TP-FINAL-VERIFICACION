# Requerimientos de Test: HU003 - Flujo de Ventas y Estados

Mapeo técnico para testear la lógica transaccional, el descuento atómico de inventario y la reversión de mercancías especificada en la [HU003](../../historias_usuario/HU3_Flujo_Ventas.md).

---

## RT-HU003-01: Integridad en Generación de Venta Pendiente
* **Criterio Relacionado**: Escenario 1 (Generación de Venta Inicial)
* **Objetivo**: Validar que la creación de la orden NO descuenta stock prematuramente y el estado por defecto es PENDIENTE.
* **Datos de Prueba**: Venta de 5 unidades de un producto con stock de 10.
* **Resultado Esperado**: 
  1. Objeto Sale creado con `status: "PENDIENTE"`.
  2. Al consultar la entidad `Product`, el stock DEBE permanecer en 10.
* **Tipo de Test**: Unitario (Servicio) / Integración.

## RT-HU003-02: Cálculo y Actualización de Stock en Pago
* **Criterio Relacionado**: Escenario 2 (Pago de Venta y Descuento)
* **Objetivo**: Corroborar la lógica de decremento matemático del stock y la actualización del estado a PAGADA.
* **Condición Inicial**: Producto con Stock 100. Venta Pendiente por 30 unidades.
* **Acción**: Ejecutar transición a PAGADA.
* **Resultado Esperado**: 
  1. Estado de venta muta a `"PAGADA"`.
  2. El stock físico del producto reflejado en la base de datos debe ser exactamente 70.
* **Tipo de Test**: Integración Transaccional (`@Transactional`).

## RT-HU003-03: Prevención de Sobreventa (Falta de Stock)
* **Criterio Relacionado**: Escenario 3 (Denegación por Falta de Stock)
* **Objetivo**: Garantizar que no existan condiciones de carrera o validaciones débiles que generen stock negativo a través de ventas sobrepasadas.
* **Datos de Prueba**: Venta Pendiente de 50 unidades. Stock actual del producto: 10 unidades.
* **Resultado Esperado**: 
  1. El sistema debe arrojar `NegocioException` con mensaje descriptivo.
  2. La venta debe seguir en `"PENDIENTE"` (Rollback en caso de intentar actualizar el producto).
* **Tipo de Test**: Unitario (Lógica de Negocio) / Carga ligera.

## RT-HU003-04: Reintegro de Stock por Cancelación
* **Criterio Relacionado**: Escenario 4 (Cancelación y Retorno)
* **Objetivo**: Validar la correcta reversión de la mercancía al anularse una orden previamente abonada.
* **Condición Inicial**: Venta PAGADA (Stock ya descontado previamente en 5 unidades. Actual en BD: 15).
* **Acción**: Cambiar estado a CANCELADA.
* **Resultado Esperado**:
  1. Estado de venta muta a `"CANCELADA"`.
  2. Stock físico del producto debe incrementarse a 20 inmediatamente.
* **Tipo de Test**: Integración Transaccional.
