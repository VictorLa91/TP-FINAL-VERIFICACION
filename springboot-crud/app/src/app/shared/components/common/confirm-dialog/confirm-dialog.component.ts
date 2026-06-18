import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalComponent } from '../../ui/modal/modal.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { ConfirmDialogService } from '../../../services/confirm-dialog.service';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, ModalComponent, ButtonComponent],
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.css'],
  host: {
    class: 'contents'
  }
})
export class ConfirmDialogComponent {
  readonly dialog = inject(ConfirmDialogService);
  readonly vm$ = this.dialog.vm$;

  onModalClose(): void {
    this.dialog.dismiss();
  }

  onPrimary(): void {
    this.dialog.primaryAction();
  }

  onSecondary(): void {
    this.dialog.secondaryAction();
  }
}
