# REQ2: Administración de Proveedores

## Descripción
El sistema requiere un módulo para dar de alta, modificar y consultar proveedores. Cada producto comercializado por la empresa debe estar asociado obligatoriamente a un único proveedor responsable de suministrarlo.

## Criterios de Aceptación
1. Un proveedor tiene al menos: `id`, `nombre`, `contacto` (teléfono o email) y `dirección`.
2. Se debe poder listar todos los productos provistos por un proveedor específico.
3. Al crear o editar un producto, se debe especificar el `supplier_id` existente.
4. La relación es de N a 1: Muchos productos pueden pertenecer a un mismo proveedor, pero un producto solo tiene un proveedor asignado.

## Modelo de Datos (Entidad-Relación)

```mermaid
erDiagram
    SUPPLIER ||--o{ PRODUCT : "suministra"
    
    SUPPLIER {
        int id PK
        string name
        string contact
        string address
    }
    
    PRODUCT {
        int id PK
        string name
        int quantity
        double price
        int supplier_id FK
    }
```
