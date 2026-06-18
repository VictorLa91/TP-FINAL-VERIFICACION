import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { SupplierService } from '../../../shared/services/api/supplier.service';
import { Supplier } from '../../../shared/models/supplier.model';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '../../../shared/components/ui/button/button.component';
import { AlertComponent } from '../../../shared/components/ui/alert/alert.component';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

const FLASH_STORAGE_KEY = 'supplier_list_flash';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    PageBreadcrumbComponent,
    ButtonComponent,
    AlertComponent
  ],
  templateUrl: './supplier-list.component.html',
  styleUrls: ['./supplier-list.component.css']
})
export class SupplierListComponent implements OnInit {
  private supplierService = inject(SupplierService);
  private router = inject(Router);
  private confirmDialog = inject(ConfirmDialogService);

  suppliers: Supplier[] = [];
  filteredSuppliers: Supplier[] = [];
  loading = true;
  searchTerm = '';
  successMessage: string | null = null;

  plusIcon = `<svg class="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.8333 9.16667V3.33334H9.16667V9.16667H3.33334V10.8333H9.16667V16.6667H10.8333V10.8333H16.6667V9.16667H10.8333Z" fill="currentColor"/>
  </svg>`;

  ngOnInit(): void {
    this.readFlashMessage();
    this.loadSuppliers();
  }

  dismissSuccess(): void {
    this.successMessage = null;
  }

  goToNewSupplier(): void {
    this.router.navigate(['/suppliers/new']);
  }

  loadSuppliers(): void {
    this.loading = true;
    this.supplierService.getAll().subscribe({
      next: (data) => {
        this.suppliers = [...data].sort((a, b) =>
          a.name.localeCompare(b.name, 'es', { sensitivity: 'base' })
        );
        this.applySearchFilter();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar proveedores:', err);
        this.loading = false;
      }
    });
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.applySearchFilter();
  }

  private applySearchFilter(): void {
    const value = this.searchTerm.toLowerCase().trim();
    if (!value) {
      this.filteredSuppliers = [...this.suppliers];
    } else {
      this.filteredSuppliers = this.suppliers.filter((s) =>
        s.name.toLowerCase().includes(value)
      );
    }
  }

  private readFlashMessage(): void {
    const raw = sessionStorage.getItem(FLASH_STORAGE_KEY);
    if (raw) {
      this.successMessage = raw;
      sessionStorage.removeItem(FLASH_STORAGE_KEY);
    }
  }

  async onDelete(id: number): Promise<void> {
    const ok = await this.confirmDialog.ask({
      title: 'Eliminar proveedor',
      message:
        '¿Estás seguro de que deseas eliminar este proveedor? Esto podría afectar a los productos vinculados.',
      confirmLabel: 'Eliminar',
      cancelLabel: 'Cancelar',
      destructive: true
    });
    if (!ok) {
      return;
    }
    this.supplierService.delete(id).subscribe({
      next: () => {
        this.suppliers = this.suppliers.filter((s) => s.id !== id);
        this.applySearchFilter();
      },
      error: (err) => {
        console.error('Error al borrar proveedor:', err);
        void this.confirmDialog.inform({
          title: 'No se pudo eliminar',
          message:
            'No se pudo eliminar el proveedor. Verifique si tiene productos asociados.'
        });
      }
    });
  }
}
