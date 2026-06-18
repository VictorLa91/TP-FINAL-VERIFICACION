package com.unrn.vv.springbootcrud.repository;

import com.unrn.vv.springbootcrud.model.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SupplierRepository extends JpaRepository<Supplier, Long> {
}
