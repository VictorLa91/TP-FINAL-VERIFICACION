import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../../../shared/services/api/product.service';
import { SaleService } from '../../../shared/services/api/sale.service';
import { Product } from '../../../shared/models/product.model';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '../../../shared/components/ui/button/button.component';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

interface CartLine {
  product: Product;
  quantity: number;
}

@Component({
  selector: 'app-sale-new',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    PageBreadcrumbComponent,
    ButtonComponent
  ],
  templateUrl: './sale-new.component.html',
  styleUrls: ['./sale-new.component.css']
})
export class SaleNewComponent implements OnInit {
  private productService = inject(ProductService);
  private saleService = inject(SaleService);
  private router = inject(Router);
  private confirmDialog = inject(ConfirmDialogService);

  products: Product[] = [];
  search = '';
  dropdownOpen = false;
  cart: CartLine[] = [];
  loading = true;
  submitting = false;

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.loading = false;
      }
    });
  }

  get filteredProducts(): Product[] {
    const q = this.search.trim().toLowerCase();
    if (!q) {
      return [];
    }
    return this.products
      .filter((p) => p.name.toLowerCase().includes(q))
      .slice(0, 12);
  }

  onSearchInput(): void {
    this.dropdownOpen = this.search.trim().length > 0;
  }

  pickProduct(p: Product): void {
    const existing = this.cart.find((l) => l.product.id === p.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ product: p, quantity: 1 });
    }
    this.search = '';
    this.dropdownOpen = false;
  }

  inc(line: CartLine): void {
    line.quantity += 1;
  }

  dec(line: CartLine): void {
    if (line.quantity <= 1) {
      this.cart = this.cart.filter((l) => l !== line);
    } else {
      line.quantity -= 1;
    }
  }

  lineSubtotal(line: CartLine): number {
    return line.product.price * line.quantity;
  }

  get totalAmount(): number {
    return this.cart.reduce((sum, line) => sum + this.lineSubtotal(line), 0);
  }

  get cartEmpty(): boolean {
    return this.cart.length === 0;
  }

  goBoard(): void {
    this.router.navigate(['/sales/board']);
  }

  createSale(): void {
    if (this.cartEmpty || this.submitting) {
      return;
    }
    this.submitting = true;
    const payload = {
      items: this.cart.map((line) => ({
        product: { id: line.product.id! },
        quantity: line.quantity
      }))
    };

    this.saleService.create(payload).subscribe({
      next: () => {
        this.submitting = false;
        sessionStorage.setItem('sales_board_flash', 'Venta registrada en estado Pendiente.');
        this.router.navigate(['/sales/board']);
      },
      error: (err) => {
        console.error('Error al crear venta:', err);
        this.submitting = false;
        void this.confirmDialog.inform({
          title: 'Error al crear venta',
          message: 'No se pudo crear la venta. Verifique los datos.'
        });
      }
    });
  }
}
