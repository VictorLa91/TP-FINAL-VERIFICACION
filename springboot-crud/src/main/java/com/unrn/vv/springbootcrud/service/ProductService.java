package com.unrn.vv.springbootcrud.service;

import com.unrn.vv.springbootcrud.exception.NegocioException;
import com.unrn.vv.springbootcrud.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import com.unrn.vv.springbootcrud.model.Product;
import com.unrn.vv.springbootcrud.repository.ProductRepository;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public Product saveProduct(Product product) {
        validarStock(product.getQuantity());
        return repository.save(product);
    }

    public List<Product> saveProducts(List<Product> products) {
        for(Product p : products) {
            validarStock(p.getQuantity());
        }
        return repository.saveAll(products);
    }

    public List<Product> getProducts() {
        return repository.findAll();
    }

    public Product getProductById(int id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id: " + id));
    }

    public Product getProductByName(String name) {
        Product p = repository.findByName(name);
        if (p == null) {
             throw new ResourceNotFoundException("Producto no encontrado con nombre: " + name);
        }
        return p;
    }

    public String deleteProduct(int id) {
        if (!repository.existsById(id)) {
             throw new ResourceNotFoundException("No se puede eliminar. Producto no encontrado id: " + id);
        }
        repository.deleteById(id);
        return "product removed !! " + id;
    }

    public Product updateProduct(int productId, Product product) {
        Product existingProduct = getProductById(productId);
        validarStock(product.getQuantity());
        
        existingProduct.setName(product.getName());
        existingProduct.setQuantity(product.getQuantity());
        existingProduct.setPrice(product.getPrice());
        return repository.save(existingProduct);
    }

    private void validarStock(int quantity) {
        if (quantity < 0) {
            throw new NegocioException("El stock del producto no puede ser negativo.");
        }
    }
}
