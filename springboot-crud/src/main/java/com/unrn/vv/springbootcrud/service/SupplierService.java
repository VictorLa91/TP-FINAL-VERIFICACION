package com.unrn.vv.springbootcrud.service;

import com.unrn.vv.springbootcrud.exception.ResourceNotFoundException;
import com.unrn.vv.springbootcrud.model.Supplier;
import com.unrn.vv.springbootcrud.repository.SupplierRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SupplierService {

    private final SupplierRepository repository;

    // Constructor injection manual
    public SupplierService(SupplierRepository repository) {
        this.repository = repository;
    }

    public Supplier saveSupplier(Supplier supplier) {
        return repository.save(supplier);
    }

    public List<Supplier> getAllSuppliers() {
        return repository.findAll();
    }

    public Supplier getSupplierById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Proveedor no encontrado con ID: " + id));
    }

    public Supplier updateSupplier(Long id, Supplier updatedSupplier) {
        Supplier existing = getSupplierById(id);
        existing.setName(updatedSupplier.getName());
        existing.setContact(updatedSupplier.getContact());
        existing.setAddress(updatedSupplier.getAddress());
        return repository.save(existing);
    }

    public void deleteSupplier(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("No se puede borrar. Proveedor no encontrado con ID: " + id);
        }
        repository.deleteById(id);
    }
}
