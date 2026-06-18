import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService } from '../../../shared/services/api/product.service';
import { Product } from '../../../shared/models/product.model';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { BadgeComponent } from '../../../shared/components/ui/badge/badge.component';
import { ButtonComponent } from '../../../shared/components/ui/button/button.component';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    PageBreadcrumbComponent, 
    BadgeComponent,
    ButtonComponent
  ],
  templateUrl: './inventory-list.component.html',
  styleUrls: ['./inventory-list.component.css']
})
export class InventoryListComponent implements OnInit {
  private productService = inject(ProductService);
  private router = inject(Router);
  private confirmDialog = inject(ConfirmDialogService);
  
  products: Product[] = [];
  loading = true;

  plusIcon = `<svg class="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.8333 9.16667V3.33334H9.16667V9.16667H3.33334V10.8333H9.16667V16.6667H10.8333V10.8333H16.6667V9.16667H10.8333Z" fill="currentColor"/>
  </svg>`;

  ngOnInit(): void {
    this.loadProducts();
  }

  goToNewProduct(): void {
    this.router.navigate(['/inventory/new']);
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        this.loading = false;
      }
    });
  }

  async onDelete(id: number | undefined): Promise<void> {
    if (!id) {
      return;
    }
    const ok = await this.confirmDialog.ask({
      title: 'Eliminar producto',
      message: '¿Estás seguro de eliminar este producto?',
      confirmLabel: 'Eliminar',
      cancelLabel: 'Cancelar',
      destructive: true
    });
    if (!ok) {
      return;
    }
    this.productService.delete(id).subscribe({
      next: () => {
        this.loadProducts();
      },
      error: (err) => {
        console.error('Delete failed:', err);
        void this.confirmDialog.inform({
          title: 'Error',
          message: 'No se pudo eliminar el producto.'
        });
      }
    });
  }
}
