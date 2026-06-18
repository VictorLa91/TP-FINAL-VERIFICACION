# Requerimientos de Test: HU001 - Gestión de Stock

Este documento define los requisitos técnicos para las pruebas basadas en los criterios de aceptación definidos en la [HU001](../../historias_usuario/HU1_Gestion_Stock.md).

---

## RT-HU001-01: Validar Alta Exitosa de Producto
* **Criterio Relacionado**: Escenario 1 (Alta exitosa)
* **Objetivo**: Garantizar que los productos con datos correctos se persisten y devuelven un ID único.
* **Datos de Prueba**: 
  - Nombre: "Producto Test"
  - Precio: 150.00
  - Stock inicial: 10
  - Proveedor ID: [Válido]
* **Resultado Esperado**: 
  1. HTTP Status: 201 CREATED (API).
  2. El objeto de respuesta debe contener el ID autogenerado y no ser nulo.
  3. Persistencia en base de datos confirmada.
* **Tipo de Test**: Unitario / Integración API.

## RT-HU001-02: Validar Rechazo por Stock Negativo
* **Criterio Relacionado**: Escenario 2 (Rechazo de stock negativo)
* **Objetivo**: Probar que el validador `@Min(0)` bloquea registros no permitidos.
* **Datos de Prueba**: 
  - Nombre: "Mal Producto"
  - Stock inicial: -1
* **Resultado Esperado**: 
  1. HTTP Status: 400 BAD REQUEST.
  2. Body de respuesta debe indicar el fallo de validación del campo `quantity`.
  3. La transacción no debe guardarse en BD.
* **Tipo de Test**: Unitario (Model) / Integración API.

## RT-HU001-03: Recuperación del Valor de Existencias
* **Criterio Relacionado**: Escenario 3 (Consulta de existencia actual)
* **Objetivo**: Verificar que la API expone correctamente la cantidad de stock en los métodos GET.
* **Datos de Prueba**: 
  - Producto preexistente con stock de 25 unidades.
* **Resultado Esperado**: 
  1. La petición `GET /products/{id}` debe retornar un JSON conteniendo el atributo `"quantity": 25`.
* **Tipo de Test**: Funcional API.

## RT-HU001-04: Modificación de Stock sin Negativos
* **Criterio Relacionado**: Escenario 4 (Actualización manual de stock)
* **Objetivo**: Verificar que al actualizar (`PUT`) el producto, se acepten cambios siempre que el stock resultante no infrinja restricciones.
* **Escenario A (Válido)**: Cambiar stock de 10 a 5 -> Espera HTTP 200 y persistsencia de 5.
* **Escenario B (Inválido)**: Cambiar stock de 10 a -2 -> Espera HTTP 400.
* **Tipo de Test**: Integración Servicio / API.
