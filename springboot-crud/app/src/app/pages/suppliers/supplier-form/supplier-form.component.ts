import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { SupplierService } from '../../../shared/services/api/supplier.service';
import { Supplier } from '../../../shared/models/supplier.model';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '../../../shared/components/ui/button/button.component';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

const FLASH_STORAGE_KEY = 'supplier_list_flash';

function nameNotBlank(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = (control.value ?? '').toString().trim();
    return v.length === 0 ? { required: true } : null;
  };
}

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    PageBreadcrumbComponent,
    ButtonComponent
  ],
  templateUrl: './supplier-form.component.html',
  styleUrls: ['./supplier-form.component.css']
})
export class SupplierFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private supplierService = inject(SupplierService);
  private confirmDialog = inject(ConfirmDialogService);

  supplierForm!: FormGroup;
  isEditMode = false;
  supplierId?: number;
  loading = true;
  submitting = false;

  ngOnInit(): void {
    this.supplierForm = this.fb.group({
      name: ['', [nameNotBlank()]],
      contact: [''],
      address: ['']
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    this.supplierId = idParam ? Number(idParam) : undefined;
    this.isEditMode = !!this.supplierId;

    if (this.isEditMode && this.supplierId) {
      this.supplierService.getById(this.supplierId).subscribe({
        next: (s) => {
          this.supplierForm.patchValue({
            name: s.name,
            contact: s.contact ?? '',
            address: s.address ?? ''
          });
          this.loading = false;
        },
        error: (err) => {
          console.error('Error al cargar proveedor:', err);
          this.loading = false;
          this.router.navigate(['/suppliers']);
        }
      });
    } else {
      this.loading = false;
    }
  }

  goBack(): void {
    this.router.navigate(['/suppliers']);
  }

  onSubmit(): void {
    if (this.supplierForm.invalid) {
      this.supplierForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const raw = this.supplierForm.getRawValue();
    const payload: Supplier = {
      name: raw.name.toString().trim(),
      contact: raw.contact?.toString().trim() || undefined,
      address: raw.address?.toString().trim() || undefined
    };

    const request$ =
      this.isEditMode && this.supplierId
        ? this.supplierService.update(this.supplierId, payload)
        : this.supplierService.create(payload);

    request$.subscribe({
      next: () => {
        this.submitting = false;
        const message = this.isEditMode
          ? 'Proveedor actualizado correctamente.'
          : 'Proveedor registrado correctamente.';
        sessionStorage.setItem(FLASH_STORAGE_KEY, message);
        this.router.navigate(['/suppliers']);
      },
      error: (err) => {
        console.error('Error al guardar proveedor:', err);
        this.submitting = false;
        void this.confirmDialog.inform({
          title: 'Error al guardar',
          message:
            'No se pudo guardar el proveedor. Revisa los datos e intenta de nuevo.'
        });
      }
    });
  }
}
