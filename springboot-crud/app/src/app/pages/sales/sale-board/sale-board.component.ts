import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { SaleService } from '../../../shared/services/api/sale.service';
import { Sale, SaleStatus } from '../../../shared/models/sale.model';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '../../../shared/components/ui/button/button.component';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

const BOARD_FLASH_KEY = 'sales_board_flash';

@Component({
  selector: 'app-sale-board',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './sale-board.component.html',
  styleUrls: ['./sale-board.component.css']
})
export class SaleBoardComponent implements OnInit, OnDestroy {
  private saleService = inject(SaleService);
  private confirmDialog = inject(ConfirmDialogService);

  sales: Sale[] = [];
  loading = true;
  processingIds = new Set<number>();
  highlightId: number | null = null;
  infoBanner: string | null = null;
  toastMessage: string | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  readonly columns: { status: SaleStatus; title: string }[] = [
    { status: 'PENDIENTE', title: 'Pendiente' },
    { status: 'PAGADA', title: 'Pagada' },
    { status: 'FINALIZADA', title: 'Finalizada' },
    { status: 'CANCELADA', title: 'Cancelada' }
  ];

  ngOnDestroy(): void {
    this.clearToastTimer();
  }

  ngOnInit(): void {
    const flash = sessionStorage.getItem(BOARD_FLASH_KEY);
    if (flash) {
      this.infoBanner = flash;
      sessionStorage.removeItem(BOARD_FLASH_KEY);
    }
    this.loadSales();
  }

  dismissInfo(): void {
    this.infoBanner = null;
  }

  dismissToast(): void {
    this.clearToastTimer();
    this.toastMessage = null;
  }

  salesInColumn(status: SaleStatus): Sale[] {
    return this.sales.filter((s) => s.status === status);
  }

  badgeClass(status: SaleStatus): string {
    const map: Record<SaleStatus, string> = {
      PENDIENTE:
        'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-100',
      PAGADA:
        'border-success-500 bg-success-50 text-green-900 dark:border-success-500/40 dark:bg-success-500/15 dark:text-green-100',
      FINALIZADA:
        'border-blue-light-500 bg-blue-light-50 text-blue-900 dark:border-blue-light-500/40 dark:bg-blue-light-500/15 dark:text-blue-100',
      CANCELADA:
        'border-error-500 bg-error-50 text-red-900 dark:border-error-500/40 dark:bg-error-500/15 dark:text-red-100'
    };
    return map[status];
  }

  isProcessing(id: number | undefined): boolean {
    return id != null && this.processingIds.has(id);
  }

  isHighlighted(id: number | undefined): boolean {
    return id != null && this.highlightId === id;
  }

  pay(sale: Sale): void {
    const id = sale.id;
    if (id == null || this.processingIds.has(id)) {
      return;
    }
    this.processingIds.add(id);
    this.saleService.pay(id).subscribe({
      next: (updated) => {
        this.processingIds.delete(id);
        this.patchSale(updated);
        this.highlightId = updated.id ?? null;
        setTimeout(() => {
          if (this.highlightId === updated.id) {
            this.highlightId = null;
          }
        }, 900);
      },
      error: (err) => {
        this.processingIds.delete(id);
        this.showToast(this.extractApiMessage(err));
      }
    });
  }

  finalize(sale: Sale): void {
    const id = sale.id;
    if (id == null || this.processingIds.has(id)) {
      return;
    }
    this.processingIds.add(id);
    this.saleService.finalize(id).subscribe({
      next: (updated) => {
        this.processingIds.delete(id);
        this.patchSale(updated);
      },
      error: (err) => {
        this.processingIds.delete(id);
        this.showToast(this.extractApiMessage(err));
      }
    });
  }

  async cancel(sale: Sale): Promise<void> {
    const id = sale.id;
    if (id == null || this.processingIds.has(id)) {
      return;
    }
    const ok = await this.confirmDialog.ask({
      title: 'Cancelar venta',
      message: '¿Cancelar esta venta?',
      confirmLabel: 'Sí, cancelar',
      cancelLabel: 'No',
      destructive: true
    });
    if (!ok) {
      return;
    }
    this.processingIds.add(id);
    this.saleService.cancel(id).subscribe({
      next: (updated) => {
        this.processingIds.delete(id);
        this.patchSale(updated);
      },
      error: (err) => {
        this.processingIds.delete(id);
        this.showToast(this.extractApiMessage(err));
      }
    });
  }

  formatDate(iso: string | undefined): string {
    if (!iso) {
      return '—';
    }
    try {
      const d = new Date(iso);
      return d.toLocaleString('es', { dateStyle: 'short', timeStyle: 'short' });
    } catch {
      return iso;
    }
  }

  private loadSales(): void {
    this.loading = true;
    this.saleService.getAll().subscribe({
      next: (data) => {
        this.sales = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar ventas:', err);
        this.loading = false;
        this.showToast('No se pudo cargar el listado de ventas.');
      }
    });
  }

  private patchSale(updated: Sale): void {
    const idx = this.sales.findIndex((s) => s.id === updated.id);
    if (idx >= 0) {
      this.sales[idx] = updated;
      this.sales = [...this.sales];
    }
  }

  private extractApiMessage(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      const body = err.error;
      if (body && typeof body === 'object' && 'message' in body) {
        return String((body as { message: string }).message);
      }
      return err.message || 'Error en la solicitud';
    }
    return 'Error desconocido';
  }

  private showToast(message: string): void {
    this.clearToastTimer();
    this.toastMessage = message;
    this.toastTimer = setTimeout(() => {
      this.toastMessage = null;
      this.toastTimer = null;
    }, 8000);
  }

  private clearToastTimer(): void {
    if (this.toastTimer != null) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }
}
