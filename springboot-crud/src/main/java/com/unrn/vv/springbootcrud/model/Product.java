package com.unrn.vv.springbootcrud.model;

import javax.persistence.*;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue
    private int id;

    @NotBlank(message = "El nombre del producto es obligatorio")
    private String name;

    @Min(value = 0, message = "El stock no puede ser negativo")
    private int quantity;

    @Min(value = 0, message = "El precio no puede ser negativo")
    private double price;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "supplier_id", nullable = false)
    @NotNull(message = "El proveedor es obligatorio")
    private Supplier supplier;

    // Constructores
    public Product() {
    }

    public Product(int id, String name, int quantity, double price) {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
        this.price = price;
    }

    public Product(String name, int quantity, double price) {
        this.name = name;
        this.quantity = quantity;
        this.price = price;
    }

    // Builder estático manual para mantener compatibilidad si se usa
    public static ProductBuilder builder() {
        return new ProductBuilder();
    }

    public static class ProductBuilder {
        private int id;
        private String name;
        private int quantity;
        private double price;

        public ProductBuilder id(int id) { this.id = id; return this; }
        public ProductBuilder name(String name) { this.name = name; return this; }
        public ProductBuilder quantity(int quantity) { this.quantity = quantity; return this; }
        public ProductBuilder price(double price) { this.price = price; return this; }
        public Product build() { return new Product(id, name, quantity, price); }
    }

    // Getters y Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public Supplier getSupplier() { return supplier; }
    public void setSupplier(Supplier supplier) { this.supplier = supplier; }
}
