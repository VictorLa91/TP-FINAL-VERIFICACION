# Backlog y Seguimiento de Requerimientos

Este documento actúa como el tablero de control para conocer el avance actual de la implementación de requerimientos y su calidad.

## Tablero de Avance General

| ID Requerimiento | Historia de Usuario | Estado Desarrollo | Pruebas Unitarias | Notas |
| :--- | :--- | :--- | :--- | :--- |
| **[REQ1](requerimientos/REQ1_gestion_stock.md)** | [HU1 - Gestión de Stock](historias_usuario/HU1_Gestion_Stock.md) | ✅ **IMPLEMENTADO** | ⚠️ PENDIENTE | Refactorizado a POJO. Integrado Swagger UI. |
| **[REQ2](requerimientos/REQ2_gestion_proveedores.md)** | [HU2 - Gestión Proveedores](historias_usuario/HU2_Gestion_Proveedores.md) | ✅ **IMPLEMENTADO** | ⚠️ PENDIENTE | Creada entidad, API y relación ManyToOne obligatoria en Product. |
| **[REQ3](requerimientos/REQ3_gestion_ventas.md)** | [HU3 - Flujo de Ventas](historias_usuario/HU3_Flujo_Ventas.md) | ✅ **IMPLEMENTADO** | ⚠️ PENDIENTE | Finalizado motor de estados transaccional, gestión de stock y devoluciones. |

## Glosario de Estados

### Desarrollo
- ⏳ **PENDIENTE**: El desarrollo aún no ha comenzado.
- 🚧 **EN CURSO**: En proceso de codificación o revisión de pull request.
- ✅ **IMPLEMENTADO**: El código ha sido escrito y compila satisfactoriamente.

### Pruebas (QA)
- ❌ **N/A**: No aplica aún por falta de código base.
- ⚠️ **PENDIENTE**: Código listo pero sin cobertura de tests unitarios/integración.
- 🟢 **PASADO**: Cubierto por tests y ejecutándose exitosamente.
- 🔴 **FALLIDO**: Tests fallan actualmente.

---
*Última actualización: 2026-05-11*
