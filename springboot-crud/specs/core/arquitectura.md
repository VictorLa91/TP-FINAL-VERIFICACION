# Arquitectura y Estructura del Proyecto

Este documento detalla la arquitectura técnica y la organización de carpetas del proyecto backend **springboot-crud**.

## Stack Tecnológico
- **Lenguaje**: Java 17
- **Framework**: Spring Boot 2.6.7
- **Gestor de Dependencias**: Maven
- **Persistencia**: Spring Data JPA
- **Base de Datos**: H2 (Desarrollo/Pruebas) / MySQL (Producción)
- **Productividad**: Project Lombok
- **Testing**: JUnit 5 (Jupiter) & Mockito
- **Documentación API**: OpenAPI 3 / Swagger UI (`springdoc-openapi-ui`)

## Arquitectura de Capas

El proyecto sigue una arquitectura monolítica modular organizada en capas de responsabilidad única:

1. **Capa de Modelo (`model`)**: 
   - Contiene las entidades JPA que representan las tablas de la base de datos.
   - Utiliza anotaciones de Lombok (`@Data`, `@Entity`, etc.) para reducir el código repetitivo (boilerplate).
   
2. **Capa de Repositorio (`repository`)**:
   - Interfaces que extienden de `JpaRepository`.
   - Responsable de la comunicación directa con la base de datos mediante métodos derivados o consultas JPQL.

3. **Capa de Servicio (`service`)**:
   - Contiene la lógica de negocio del sistema.
   - Orquesta las llamadas a los repositorios y maneja la lógica de validación y transformaciones.
   - Anotada con `@Service` y utiliza `@Transactional` donde sea necesario.

4. **Capa de Controlador (`controller`)**:
   - Expone los endpoints de la API REST.
   - Anotada con `@RestController` y `@RequestMapping`.
   - Responsable de manejar las peticiones HTTP (GET, POST, PUT, DELETE) y devolver las respuestas HTTP correspondientes (`ResponseEntity`).

## Estructura de Directorios (Java)

```text
src/main/java/com/unrn/vv/springbootcrud/
  ├── SpringbootCrudApplication.java    # Punto de entrada de la aplicación
  ├── controller/                       # Endpoints REST
  ├── service/                          # Lógica de negocio e interfaces de servicio
  ├── repository/                       # Interfaces de Spring Data JPA
  └── model/                            # Entidades de persistencia y DTOs
```

## Flujo de Datos Típico

`Cliente HTTP` ➔ `Controller` ➔ `Service` ➔ `Repository` ➔ `Base de Datos`

## Documentación de API

La documentación viva de los endpoints está disponible automáticamente vía SpringDoc OpenAPI en las siguientes rutas mientras la aplicación está corriendo:

- **Swagger UI**: `http://localhost:[PUERTO]/swagger-ui/index.html`
- **OpenAPI JSON**: `http://localhost:[PUERTO]/v3/api-docs`

