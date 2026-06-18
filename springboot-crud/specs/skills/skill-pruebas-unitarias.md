# Skill: Creación de Pruebas Unitarias e Integración

Este archivo detalla cómo la IA debe construir las pruebas para los diferentes componentes del proyecto Spring Boot, asegurando el uso correcto de JUnit 5 y Mockito.

## Pruebas de Capa de Servicio (Unitarias)

El objetivo es probar la lógica de negocio aislando la base de datos mediante Mocks.

### Estructura Requerida
- Ubicación: `src/test/java/com/unrn/vv/springbootcrud/service/{NombreEntidad}ServiceTest.java`
- Anotación de clase: `@ExtendWith(MockitoExtension.class)`
- Uso de `@Mock` para el repositorio.
- Uso de `@InjectMocks` para el servicio.

### Ejemplo de Patrón (AAA: Arrange, Act, Assert)
```java
@Test
@DisplayName("Debe retornar una entidad cuando existe por ID")
void testFindByIdExitoso() {
    // Arrange (Preparar)
    Long id = 1L;
    MiEntidad entidad = MiEntidad.builder().id(id).nombre("Test").build();
    when(repositorio.findById(id)).thenReturn(Optional.of(entidad));

    // Act (Actuar)
    MiEntidad resultado = servicio.findById(id);

    // Assert (Verificar)
    assertNotNull(resultado);
    assertEquals("Test", resultado.getNombre());
    verify(repositorio, times(1)).findById(id);
}
```

## Pruebas de Capa de Controlador (Integración Slice)

El objetivo es probar los endpoints REST, la serialización JSON y los códigos de estado HTTP.

### Estructura Requerida
- Ubicación: `src/test/java/com/unrn/vv/springbootcrud/controller/{NombreEntidad}ControllerTest.java`
- Anotación de clase: `@WebMvcTest({NombreEntidad}Controller.class)`
- Inyectar `@Autowired private MockMvc mockMvc`
- Usar `@MockBean` para simular la capa de servicio.

### Ejemplo de Patrón
```java
@Test
void testObtenerTodosDebeRetornar200() throws Exception {
    // Arrange
    when(servicio.findAll()).thenReturn(List.of(new MiEntidad()));

    // Act & Assert
    mockMvc.perform(get("/api/recurso")
            .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isArray());
}
```

## Instrucciones Generales para la IA
1. Priorizar nombres descriptivos para los tests (`testMetodo_Condicion_ResultadoEsperado` o usar `@DisplayName`).
2. Siempre verificar los flujos alternativos (excepciones, datos no encontrados).
3. Utilizar `@BeforeEach` para configuraciones repetitivas si es necesario.
