import { CurrencyPipe } from '@angular/common';
import { Component, ElementRef, input, output, viewChild } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  isSelected?: boolean;
}

@Component({
  selector: 'order-detail-modal',
  imports: [CurrencyPipe],
  template: `
    <dialog class="modal" #dialog (close)="afterClosed.emit()" (click)="onBackdropClick($event)">
      <h1>Order Details</h1>
      <table class="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Options</th>
          </tr>
        </thead>
        <tbody>
          @for (item of products(); track item.id; let i = $index) {
            <tr>
              <td>{{ item.name }}</td>
              <td>{{ item.price | currency }}</td>
              <td>
                <button type="button" [disabled]="item.isSelected" (click)="selected.emit(item)">
                  {{ item.isSelected ? 'Added' : 'Add' }}
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </dialog>
  `,
  styles: `
    .table {
      width: 100%;
      border-collapse: collapse;
    }
    .table th,
    .table td {
      border: 1px solid #ddd;
    }
    .table th,
    .table td {
      padding: 8px;
      text-align: left;
    }
    .modal {
      border: none;
      border-radius: 8px;
      padding: 1rem;
    }
    .modal::backdrop {
      background: rgba(0, 0, 0, 0.5);
    }
    .modal h1 {
      margin-top: 0;
    }
  `,
})
export class OrderDetailModal {
  private readonly _dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  readonly products = input.required<Product[]>();
  readonly afterClosed = output<void>();
  readonly selected = output<Product>();

  showModal() {
    this._dialogRef()?.nativeElement.showModal();
  }

  close() {
    this._dialogRef()?.nativeElement.close();
  }

  protected onBackdropClick(event: MouseEvent) {
    const element = this._dialogRef()?.nativeElement;
    if (element && event.target === element) {
      element.close();
    }
  }
}
