package com.unrn.vv.springbootcrud.controller;

import com.unrn.vv.springbootcrud.model.Sale;
import com.unrn.vv.springbootcrud.service.SaleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/sales")
@Tag(name = "Ventas", description = "API para la gestión del ciclo de vida de ventas y control de stock")
public class SaleController {

    private final SaleService service;

    public SaleController(SaleService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Registrar Venta", description = "Genera una nueva venta en estado PENDIENTE.")
    public Sale registerSale(@Valid @RequestBody Sale sale) {
        return service.createSale(sale);
    }

    @GetMapping
    @Operation(summary = "Listar Ventas", description = "Obtiene el historial total de ventas.")
    public List<Sale> getAll() {
        return service.getAllSales();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar Venta", description = "Recupera una venta específica por su identificador único.")
    public Sale getById(@PathVariable Long id) {
        return service.getSaleById(id);
    }

    @PatchMapping("/{id}/pagar")
    @Operation(summary = "Confirmar Pago", description = "Pasa la venta a estado PAGADA y descuenta el stock correspondiente.")
    public Sale pay(@PathVariable Long id) {
        return service.confirmPayment(id);
    }

    @PatchMapping("/{id}/cancelar")
    @Operation(summary = "Cancelar Venta", description = "Anula la venta. Si estaba pagada, repone el stock a los productos.")
    public Sale cancel(@PathVariable Long id) {
        return service.cancelSale(id);
    }

    @PatchMapping("/{id}/finalizar")
    @Operation(summary = "Finalizar Venta", description = "Marca la venta como FINALIZADA (proceso concluido).")
    public Sale finalizeOrder(@PathVariable Long id) {
        return service.finalizeSale(id);
    }
}
