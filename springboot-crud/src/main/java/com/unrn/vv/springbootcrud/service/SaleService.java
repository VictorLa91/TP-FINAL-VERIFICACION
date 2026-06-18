package com.unrn.vv.springbootcrud.service;

import com.unrn.vv.springbootcrud.exception.NegocioException;
import com.unrn.vv.springbootcrud.exception.ResourceNotFoundException;
import com.unrn.vv.springbootcrud.model.Product;
import com.unrn.vv.springbootcrud.model.Sale;
import com.unrn.vv.springbootcrud.model.SaleItem;
import com.unrn.vv.springbootcrud.model.SaleStatus;
import com.unrn.vv.springbootcrud.repository.ProductRepository;
import com.unrn.vv.springbootcrud.repository.SaleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SaleService {

    private final SaleRepository saleRepository;
    private final ProductRepository productRepository;

    public SaleService(SaleRepository saleRepository, ProductRepository productRepository) {
        this.saleRepository = saleRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public Sale createSale(Sale saleInput) {
        if (saleInput.getItems() == null || saleInput.getItems().isEmpty()) {
            throw new NegocioException("Una venta debe contener al menos un producto.");
        }

        Sale newSale = new Sale();
        newSale.setSaleDate(LocalDateTime.now());
        newSale.setStatus(SaleStatus.PENDIENTE);

        for (SaleItem item : saleInput.getItems()) {
            // Validar producto existe y capturar precio actual
            Product dbProduct = productRepository.findById(item.getProduct().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con ID: " + item.getProduct().getId()));
            
            SaleItem newItem = new SaleItem();
            newItem.setProduct(dbProduct);
            newItem.setQuantity(item.getQuantity());
            newItem.setUnitPrice(dbProduct.getPrice()); // Congela precio en momento de registro
            
            newSale.getItems().add(newItem);
        }

        newSale.calculateTotal();
        return saleRepository.save(newSale);
    }

    @Transactional
    public Sale confirmPayment(Long id) {
        Sale sale = saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Venta no encontrada ID: " + id));

        if (sale.getStatus() != SaleStatus.PENDIENTE) {
            throw new NegocioException("Solo se pueden pagar ventas en estado PENDIENTE. Estado actual: " + sale.getStatus());
        }

        // 1. Validar stock total antes de descontar nada (Atomicidad)
        for (SaleItem item : sale.getItems()) {
            Product p = item.getProduct();
            if (p.getQuantity() < item.getQuantity()) {
                throw new NegocioException("Stock insuficiente para el producto '" + p.getName() + 
                        "'. Requerido: " + item.getQuantity() + ", Disponible: " + p.getQuantity());
            }
        }

        // 2. Descontar stock y actualizar
        for (SaleItem item : sale.getItems()) {
            Product p = item.getProduct();
            p.setQuantity(p.getQuantity() - item.getQuantity());
            productRepository.save(p);
        }

        sale.setStatus(SaleStatus.PAGADA);
        return saleRepository.save(sale);
    }

    @Transactional
    public Sale cancelSale(Long id) {
        Sale sale = saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Venta no encontrada ID: " + id));

        if (sale.getStatus() == SaleStatus.FINALIZADA || sale.getStatus() == SaleStatus.CANCELADA) {
            throw new NegocioException("No se puede cancelar una venta en estado " + sale.getStatus());
        }

        // Si estaba pagada, hay que devolver el stock
        if (sale.getStatus() == SaleStatus.PAGADA) {
            for (SaleItem item : sale.getItems()) {
                Product p = item.getProduct();
                p.setQuantity(p.getQuantity() + item.getQuantity());
                productRepository.save(p);
            }
        }

        sale.setStatus(SaleStatus.CANCELADA);
        return saleRepository.save(sale);
    }

    @Transactional
    public Sale finalizeSale(Long id) {
        Sale sale = saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Venta no encontrada ID: " + id));

        if (sale.getStatus() != SaleStatus.PAGADA) {
            throw new NegocioException("Solo se puede finalizar una venta si está PAGADA.");
        }

        sale.setStatus(SaleStatus.FINALIZADA);
        return saleRepository.save(sale);
    }

    public List<Sale> getAllSales() {
        return saleRepository.findAll();
    }

    public Sale getSaleById(Long id) {
        return saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Venta no encontrada ID: " + id));
    }
}
