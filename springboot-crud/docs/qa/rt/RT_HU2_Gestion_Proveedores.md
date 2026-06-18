# Requerimientos de Test: HU002 - Gestión de Proveedores

Este documento detalla los puntos de verificación técnicos derivados de los criterios de aceptación para la gestión de catálogo de proveedores detallada en la [HU002](../../historias_usuario/HU2_Gestion_Proveedores.md).

---

## RT-HU002-01: Registro y Persistencia de Proveedor
* **Criterio Relacionado**: Escenario 1 (Creación exitosa)
* **Objetivo**: Comprobar que un proveedor sin vínculos previos se registra adecuadamente.
* **Datos de Prueba**: 
  - Nombre: "Proveedor Express S.A."
  - Teléfono/Contacto: "011-44445555"
  - Dirección: "Calle Falsa 123"
* **Resultado Esperado**: 
  1. Respuesta HTTP 201 en endpoint `POST /suppliers`.
  2. El registro resultante se visualiza correctamente en la lista general `GET /suppliers`.
* **Tipo de Test**: Integración API.

## RT-HU002-02: Validación de Vinculación Obligatoria
* **Criterio Relacionado**: Escenario 2 (Vinculación obligatoria al producto)
* **Objetivo**: Verificar la integridad referencial y las anotaciones `@NotNull` a nivel de negocio y modelo de persistencia.
* **Escenario A**: Intento de crear producto sin campo `"supplier"`.
* **Escenario B**: Intento de crear producto con `supplier_id` inexistente en la base de datos.
* **Resultado Esperado**:
  - En ambos escenarios la API debe responder con error y rechazar la escritura (Evitar `ConstraintViolationException` sin control).
* **Tipo de Test**: Integración (Repository/Service) / API.

## RT-HU002-03: Obtención de Productos por Proveedor
* **Criterio Relacionado**: Escenario 3 (Recuperar productos vinculados)
* **Objetivo**: Asegurar que la relación bidireccional o las consultas filtradas funcionen para listados logísticos.
* **Prueba**: Dado un Proveedor X, con 3 productos asociados a él.
* **Resultado Esperado**: La recuperación del Proveedor debe permitir ver (por join o subconsulta) la existencia de esos 3 ítems mapeados a su clave foránea.
* **Tipo de Test**: Unitario (Service logic) / Integración.
