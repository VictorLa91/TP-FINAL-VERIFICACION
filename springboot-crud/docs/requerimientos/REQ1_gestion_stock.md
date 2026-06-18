# REQ1: Gestión de Stock de Productos

## Descripción
El sistema debe permitir dar de alta productos, listar su existencia actual y mantener actualizado el stock disponible en el inventario para evitar la sobreventa o desabastecimiento.

## Criterios de Aceptación
1. El usuario puede crear un producto con nombre, cantidad inicial y precio.
2. El sistema no debe permitir stocks negativos mediante operaciones estándar.
3. Al realizar una venta (referencia REQ3), el stock disponible del producto debe disminuir automáticamente.
4. El usuario puede consultar el stock actual de cualquier producto mediante su ID o listando todos los productos.

## Entidades Relacionadas
- **Product**: Campos `id`, `name`, `quantity` (stock), `price`.

## Diagrama de Flujo de Actualización de Stock

```mermaid
sequenceDiagram
    actor Usuario
    participant API as API Controller
    participant SVC as Service Layer
    participant DB as Database

    Usuario->>API: GET /api/products/{id}
    API->>SVC: findById(id)
    SVC->>DB: SELECT from products
    DB-->>SVC: Product data
    SVC-->>API: Product Object
    API-->>Usuario: 200 OK (Stock actual)

    Usuario->>API: PUT /api/products/{id} (Actualizar Cantidad)
    API->>SVC: updateProduct(id, newQuantity)
    SVC->>SVC: Validar que newQuantity >= 0
    SVC->>DB: UPDATE products SET quantity = X WHERE id = Y
    DB-->>SVC: Success
    SVC-->>API: Updated Product
    API-->>Usuario: 200 OK
```
