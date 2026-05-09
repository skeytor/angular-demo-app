import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { OrderDetailModal } from './order-detail-modal';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CurrencyPipe, JsonPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  isSelected?: boolean;
}

interface Customer {
  id: number;
  name: string;
}

type OrderDetailForm = FormGroup<{
  id: FormControl<number>;
  name: FormControl<string>;
  price: FormControl<number>;
  quantity: FormControl<number>;
}>;

type OrderForm = FormGroup<{
  customer: FormControl<string>;
  products: FormArray<OrderDetailForm>;
}>;

@Component({
  selector: 'app-order-registration',
  imports: [OrderDetailModal, JsonPipe, ReactiveFormsModule, CurrencyPipe],
  template: `
    <h1>Order Registration</h1>
    <div class="order-registration">
      <form class="form-detail" [formGroup]="form" (ngSubmit)="onSubmit()">
        <label for="">Customer: </label>
        <select formControlName="customer">
          <option value="">Select a customer</option>
          @for (customer of customers(); track customer) {
            <option [value]="customer.id">{{ customer.name }}</option>
          }
        </select>
        <label for="">Product: </label>
        <button type="button" (click)="openModal()">Add Products</button>
        <order-detail-modal [products]="productsForModal()" (selected)="addToOrder($event)" />

        <table class="order-detail">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody formArrayName="products">
            @for (control of products.controls; track $index) {
              <tr [formGroupName]="$index">
                <input type="hidden" formControlName="id" />
                <td><input type="text" formControlName="name" readonly /></td>
                <td><input type="text" formControlName="price" readonly /></td>
                <td>
                  <input type="number" placeholder="Quantity" formControlName="quantity" />
                  @if (control.get('quantity')?.invalid && control.get('quantity')?.touched) {
                    @if (
                      control.get('quantity')?.errors?.['required'] &&
                      control.get('quantity')?.touched
                    ) {
                      <div class="error">Quantity is required</div>
                    }
                    @if (
                      control.get('quantity')?.errors?.['min'] && control.get('quantity')?.touched
                    ) {
                      <div class="error">
                        Quantity must be at least {{ control.get('quantity')?.errors?.['min'].min }}
                      </div>
                    }
                    @if (
                      control.get('quantity')?.errors?.['max'] && control.get('quantity')?.touched
                    ) {
                      <div class="error">
                        Quantity must be at most {{ control.get('quantity')?.errors?.['max'].max }}
                      </div>
                    }
                  }
                </td>
                <button type="button" (click)="remove($index)">Remove</button>
              </tr>
            } @empty {
              <tr>
                <td colspan="4">No prodcuts selected yet.</td>
              </tr>
            }
          </tbody>
          <tfoot>
            <tr>
              <td colspan="4">Total: {{ total() | currency }}</td>
            </tr>
          </tfoot>
        </table>
        <button class="actions" type="submit" [disabled]="form.invalid">Save</button>
      </form>
      <pre>{{ form.value | json }}</pre>
    </div>
  `,
  styles: `
    .order-detail {
      width: 100%;
      border-collapse: collapse;
    }
    .order-detail th,
    .order-detail td {
      border: 1px solid #ddd;
    }
    .order-detail button,
    .order-detail input {
      width: 100%;
      box-sizing: border-box;
    }
    .form-detail {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .order-registration {
      max-width: 800px;
      margin: 0 auto;
    }
    .actions {
      align-self: flex-start;
    }
    .error {
      color: red;
      font-size: 0.8rem;
    }
  `,
})
export class OrderRegistration {
  private readonly _fb = inject(FormBuilder);
  private readonly modal = viewChild(OrderDetailModal);
  private readonly catalog = signal<Product[]>([
    { id: 1, name: 'Product 1', price: 10, stock: 5 },
    { id: 2, name: 'Product 2', price: 20, stock: 3 },
    { id: 3, name: 'Product 3', price: 15, stock: 10 },
  ]);

  protected readonly form: OrderForm = this._fb.group({
    customer: this._fb.nonNullable.control('', Validators.required),
    products: this._fb.array<OrderDetailForm>([]),
  });
  protected readonly formValues = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    {
      initialValue: this.form.getRawValue(),
    },
  );

  protected readonly total = computed(() => {
    const values = this.formValues();
    return values.products?.reduce((acc, item) => acc + item.price * item.quantity, 0);
  });

  protected readonly selectedIds = computed(() => {
    const ids = this.formValues().products?.map((value) => value.id);
    return new Set(ids);
  });

  protected readonly productsForModal = computed<Product[]>(() =>
    this.catalog().map((product) => ({
      ...product,
      isSelected: this.selectedIds().has(product.id),
    })),
  );

  readonly customers = signal<Customer[]>([
    { id: 1, name: 'Customer 1' },
    { id: 2, name: 'Customer 2' },
    { id: 3, name: 'Customer 3' },
  ]);

  get products(): FormArray<OrderDetailForm> {
    return this.form.controls.products;
  }

  openModal() {
    console.log('Opening modal');
    this.modal()?.showModal();
  }

  onSubmit() {
    if (this.form.valid && this.formValues().products?.length) {
      console.log('Form submitted:', this.form.value);
      this.form.reset();
      this.form.controls.products.clear();
    }
  }
  remove(index: number) {
    this.products.removeAt(index);
  }

  addToOrder(product: Product) {
    this.products.push(
      this._fb.group({
        id: this._fb.nonNullable.control(product.id),
        name: this._fb.nonNullable.control(product.name),
        price: this._fb.nonNullable.control(product.price),
        quantity: this._fb.nonNullable.control(1, [
          Validators.required,
          Validators.min(1),
          Validators.max(product.stock),
        ]),
      }),
    );
  }
}
