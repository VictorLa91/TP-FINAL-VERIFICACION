# Skill: Creación de CRUD Completo en Spring Boot

Este archivo describe el conjunto de instrucciones detalladas para que una IA genere un flujo completo de creación, lectura, actualización y borrado (CRUD) para una nueva entidad, respetando la arquitectura del proyecto.

## Objetivo
Generar las 4 capas (Entidad, Repository, Service, Controller) para una nueva entidad del dominio, asegurando el uso de Lombok e inyección por constructor.

## Flujo de Trabajo Paso a Paso

### Paso 1: Generar la Entidad (`model`)
1. Ubicación: `src/main/java/com/unrn/vv/springbootcrud/model/{NombreEntidad}.java`
2. Anotaciones requeridas:
   - `@Entity`
   - `@Table(name = "nombre_tabla")`
   - `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`, `@Builder`
3. Utilizar `@Id` y `@GeneratedValue(strategy = GenerationType.IDENTITY)` para el ID de tipo Long.

### Paso 2: Generar el Repositorio (`repository`)
1. Ubicación: `src/main/java/com/unrn/vv/springbootcrud/repository/{NombreEntidad}Repository.java`
2. Debe ser una `interface` anotada con `@Repository`.
3. Debe extender de `JpaRepository<{NombreEntidad}, Long>`.

### Paso 3: Generar el Servicio (`service`)
1. Ubicación: `src/main/java/com/unrn/vv/springbootcrud/service/{NombreEntidad}Service.java`
2. Anotaciones: `@Service`, `@RequiredArgsConstructor`, `@Slf4j` (opcional para logs).
3. Inyectar el repositorio usando `private final`.
4. Implementar métodos:
   - `findAll()`
   - `findById(Long id)` (Lanzar excepción si no se encuentra).
   - `save({NombreEntidad} entity)`
   - `deleteById(Long id)`

### Paso 4: Generar el Controlador (`controller`)
1. Ubicación: `src/main/java/com/unrn/vv/springbootcrud/controller/{NombreEntidad}Controller.java`
2. Anotaciones: `@RestController`, `@RequestMapping("/api/{nombre-recurso}")`, `@RequiredArgsConstructor`.
3. Inyectar el servicio usando `private final`.
4. Implementar mapeos RESTful:
   - `@GetMapping` -> Retorna `List` o página.
   - `@GetMapping("/{id}")` -> Retorna `ResponseEntity` con el objeto.
   - `@PostMapping` -> Retorna `ResponseEntity.status(HttpStatus.CREATED)`.
   - `@PutMapping("/{id}")` -> Actualiza y retorna.
   - `@DeleteMapping("/{id}")` -> Retorna `ResponseEntity.noContent()`.

## Plantilla de Prompts para el Usuario

Puedes copiar y pegar lo siguiente para que la IA use este skill:

> *"Utiliza la skill `specs/skills/skill-crear-crud.md` para generar el flujo completo de la entidad [NOMBRE_DE_LA_ENTIDAD]. Sus atributos son: [ATRIBUTOS Y TIPOS]. Asegúrate de seguir el orden Entidad -> Repositorio -> Servicio -> Controlador."*
