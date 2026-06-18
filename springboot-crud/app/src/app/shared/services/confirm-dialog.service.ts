import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ConfirmDialogVm {
  mode: 'confirm' | 'inform';
  title: string;
  message: string;
  primaryLabel: string;
  secondaryLabel?: string;
  destructive?: boolean;
}

type Pending =
  | { kind: 'confirm'; resolve: (value: boolean) => void }
  | { kind: 'inform'; resolve: () => void };

@Injectable({
  providedIn: 'root'
})
export class ConfirmDialogService {
  private readonly vmSubject = new BehaviorSubject<ConfirmDialogVm | null>(null);
  private pending: Pending | null = null;

  readonly vm$: Observable<ConfirmDialogVm | null> = this.vmSubject.asObservable();

  /**
   * Confirmación con dos botones (sustituye window.confirm).
   */
  ask(options: {
    title?: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    destructive?: boolean;
  }): Promise<boolean> {
    return new Promise((resolve) => {
      this.abortCurrent();
      this.pending = { kind: 'confirm', resolve };
      this.vmSubject.next({
        mode: 'confirm',
        title: options.title ?? 'Confirmar',
        message: options.message,
        primaryLabel: options.confirmLabel ?? 'Aceptar',
        secondaryLabel: options.cancelLabel ?? 'Cancelar',
        destructive: options.destructive ?? false
      });
    });
  }

  /**
   * Aviso con un botón (sustituye window.alert).
   */
  inform(options: { title?: string; message: string; okLabel?: string }): Promise<void> {
    return new Promise((resolve) => {
      this.abortCurrent();
      this.pending = { kind: 'inform', resolve };
      this.vmSubject.next({
        mode: 'inform',
        title: options.title ?? 'Aviso',
        message: options.message,
        primaryLabel: options.okLabel ?? 'Entendido',
        destructive: false
      });
    });
  }

  primaryAction(): void {
    const p = this.pending;
    if (!p) {
      return;
    }
    if (p.kind === 'confirm') {
      p.resolve(true);
    } else {
      p.resolve();
    }
    this.clear();
  }

  secondaryAction(): void {
    const p = this.pending;
    if (p?.kind === 'confirm') {
      p.resolve(false);
      this.clear();
    }
  }

  /** Backdrop o botón cerrar: cancelar en confirm, cerrar en inform */
  dismiss(): void {
    const p = this.pending;
    if (!p) {
      return;
    }
    if (p.kind === 'confirm') {
      p.resolve(false);
    } else {
      p.resolve();
    }
    this.clear();
  }

  private abortCurrent(): void {
    const p = this.pending;
    if (!p) {
      return;
    }
    if (p.kind === 'confirm') {
      p.resolve(false);
    } else {
      p.resolve();
    }
    this.pending = null;
    this.vmSubject.next(null);
  }

  private clear(): void {
    this.pending = null;
    this.vmSubject.next(null);
  }
}
