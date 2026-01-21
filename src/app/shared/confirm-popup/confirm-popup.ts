import {Component, EventEmitter, input, Input, InputSignal, Output} from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-confirm-popup',
  imports: [CommonModule],
  templateUrl: './confirm-popup.html',
  styleUrl: './confirm-popup.css',
})
export class ConfirmPopup {
  // Inputs
  title: InputSignal<string> = input<string>('Confirmation');
  message: InputSignal<string> = input<string>('Êtes-vous sûr de vouloir continuer ?');
  confirmText: InputSignal<string> = input<string>('Confirmer');
  cancelText: InputSignal<string> = input<string>('Annuler');
  confirmButtonClass: InputSignal<string> = input<string>('bg-red-600 hover:bg-red-500');

  // Outputs
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onConfirm(): void {
    this.confirm.emit();
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
