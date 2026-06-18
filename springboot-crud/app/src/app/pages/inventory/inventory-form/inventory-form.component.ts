import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';

import { ProductService } from '../../../shared/services/api/product.service';
import { SupplierService } from '../../../shared/services/api/supplier.service';
import { Supplier } from '../../../shared/models/supplier.model';
import { Product } from '../../../shared/models/product.model';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '../../../shared/components/ui/button/button.component';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

@Component({
  selector: 'app-inventory-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    PageBreadcrumbComponent,
    ButtonComponent
  ],
  templateUrl: './inventory-form.component.html',
  styleUrls: ['./inventory-form.component.css']
})
export class InventoryFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private supplierService = inject(SupplierService);
  private confirmDialog = inject(ConfirmDialogService);

  productForm!: FormGroup;
  isEditMode = false;
  productId?: number;
  suppliers: Supplier[] = [];
  loading = true;
  submitting = false;

  ngOnInit(): void {
    this.initForm();
    this.loadSuppliersAndCheckMode();
  }

  private initForm(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0)]],
      quantity: [0, [Validators.required, Validators.min(0)]],
      supplierId: ['', [Validators.required]] // ID simple para el dropdown
    });
  }

  private loadSuppliersAndCheckMode(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.productId = idParam ? Number(idParam) : undefined;
    this.isEditMode = !!this.productId;

    const observables: any = {
      suppliers: this.supplierService.getAll()
    };

    if (this.isEditMode && this.productId) {
      observables.product = this.productService.getById(this.productId);
    }

    forkJoin(observables).subscribe({
      next: (res: any) => {
        this.suppliers = res.suppliers;
        if (this.isEditMode && res.product) {
          const prod = res.product as Product;
          this.productForm.patchValue({
            name: prod.name,
            price: prod.price,
            quantity: prod.quantity,
            supplierId: prod.supplier?.id || ''
          });
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar datos iniciales:', err);
        this.loading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/inventory']);
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const rawValue = this.productForm.value;

    // Construir el payload con la entidad Supplier anidada como pide el Backend
    const selectedSupplier = this.suppliers.find(s => s.id === Number(rawValue.supplierId));

    const productPayload: Product = {
      id: this.productId,
      name: rawValue.name,
      price: rawValue.price,
      quantity: rawValue.quantity,
      supplier: selectedSupplier!
    };

    const request$ = this.isEditMode && this.productId
      ? this.productService.update(this.productId, productPayload)
      : this.productService.create(productPayload);

    request$.subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/inventory']);
      },
      error: (err) => {
        console.error('Error al guardar producto:', err);
        this.submitting = false;
        void this.confirmDialog.inform({
          title: 'Error al guardar',
          message:
            'Hubo un error al procesar la solicitud. Valida los datos e intenta nuevamente.'
        });
      }
    });
  }
}
