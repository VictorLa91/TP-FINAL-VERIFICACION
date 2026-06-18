# Estándares de Desarrollo y Convenciones

Este documento establece las reglas y mejores prácticas de codificación para mantener la consistencia del código y facilitar el desarrollo colaborativo (con humanos e IA).

## 1. Convenciones de Nombres (Naming Conventions)

- **Clases/Interfaces**: `PascalCase` (ej. `ProductController`, `OrderService`).
- **Métodos y Variables**: `camelCase` (ej. `findById`, `productRepository`).
- **Constantes**: `UPPER_SNAKE_CASE` (ej. `DEFAULT_PAGE_SIZE`).
- **Paquetes**: Minúsculas, sin espacios ni guiones (ej. `com.unrn.vv.springbootcrud.service`).
- **Tablas de BD**: `snake_case` y plural preferred, o siguiendo la entidad (ej. `products`).

## 2. Uso de Lombok
Para mantener un código limpio, **DEBE** usarse Lombok en las entidades y clases de datos:
- Usar `@Data` para generar getters, setters, `toString`, `equals` y `hashCode`.
- Usar `@NoArgsConstructor` y `@AllArgsConstructor` para constructores.
- Usar `@Builder` para facilitar la creación de objetos de prueba.
- **PROHIBIDO**: Generar getters/setters manualmente en el código fuente a menos que tengan lógica específica.

## 3. Principios API REST

Los controladores deben adherirse a los estándares REST:
- **GET `/api/v1/recurso`**: Listar todos los elementos.
- **GET `/api/v1/recurso/{id}`**: Obtener un elemento por ID.
- **POST `/api/v1/recurso`**: Crear un nuevo elemento (Retorna HTTP 201 Created).
- **PUT `/api/v1/recurso/{id}`**: Actualizar un elemento existente.
- **DELETE `/api/v1/recurso/{id}`**: Eliminar un elemento (Retorna HTTP 204 No Content).

## 4. Inyección de Dependencias

- Se prefiere la inyección de dependencias por **Constructor** sobre el uso de `@Autowired` en los campos.
- **Tip**: Usar la anotación de Lombok `@RequiredArgsConstructor` en la clase e indicar los campos inyectables como `private final`.

Ejemplo recomendado:
```java
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService; // Se inyecta automáticamente por el constructor de Lombok
    
    // ... endpoints
}
```

## 5. Estándar de Pruebas (Testing)
- El código de lógica de negocio en los `Service` debe tener pruebas unitarias utilizando Mockito para simular los `Repository`.
- Las pruebas de integración de controladores deben usar `@WebMvcTest` o `@SpringBootTest` con `MockMvc`.
