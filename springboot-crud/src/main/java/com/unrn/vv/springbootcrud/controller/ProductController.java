package com.unrn.vv.springbootcrud.controller;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import com.unrn.vv.springbootcrud.model.Product;
import com.unrn.vv.springbootcrud.service.ProductService;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/products")
@Tag(name = "Productos", description = "API para la gestión de inventario y stock")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    @PostMapping
    @Operation(summary = "Crear producto", description = "Registra un nuevo producto validando que el stock inicial no sea negativo.")
    public Product addProduct(@Valid @RequestBody Product product) {
        return service.saveProduct(product);
    }

    @GetMapping
    @Operation(summary = "Listar productos", description = "Obtiene la colección completa de productos registrados.")
    public List<Product> findAllProducts() {
        return service.getProducts();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar por ID", description = "Recupera la información de un producto específico.")
    public Product findProductById(@PathVariable int id) {
        return service.getProductById(id);
    }

    @PutMapping("/update/{id}")
    @Operation(summary = "Actualizar producto", description = "Modifica los datos de un producto existente por su ID.")
    public Product updateProduct(@Valid @RequestBody Product product, @PathVariable int id) {
        return service.updateProduct(id, product);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar producto", description = "Remueve permanentemente un producto de la base de datos.")
    public String deleteProduct(@PathVariable int id) {
        return service.deleteProduct(id);
    }
}
