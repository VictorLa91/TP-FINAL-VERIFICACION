package com.unrn.vv.springbootcrud.controller;

import com.unrn.vv.springbootcrud.model.Supplier;
import com.unrn.vv.springbootcrud.service.SupplierService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/suppliers")
@Tag(name = "Proveedores", description = "API para la administración del catálogo de proveedores")
public class SupplierController {

    private final SupplierService service;

    public SupplierController(SupplierService service) {
        this.service = service;
    }

    @PostMapping
    @Operation(summary = "Crear proveedor", description = "Da de alta un nuevo proveedor en la base de datos.")
    public ResponseEntity<Supplier> createSupplier(@Valid @RequestBody Supplier supplier) {
        Supplier saved = service.saveSupplier(supplier);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Listar proveedores", description = "Devuelve todos los proveedores registrados.")
    public List<Supplier> listAll() {
        return service.getAllSuppliers();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar proveedor", description = "Recupera los detalles de un proveedor por su identificador.")
    public Supplier getById(@PathVariable Long id) {
        return service.getSupplierById(id);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar proveedor", description = "Actualiza los datos de contacto o nombre del proveedor.")
    public Supplier update(@PathVariable Long id, @Valid @RequestBody Supplier supplier) {
        return service.updateSupplier(id, supplier);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar proveedor", description = "Elimina el registro del proveedor por ID.")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.deleteSupplier(id);
    }
}
