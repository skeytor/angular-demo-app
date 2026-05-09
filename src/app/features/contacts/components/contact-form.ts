import { Component, computed, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Contact } from '@app/core/models/contact';
import { exhaustMap, filter, Subject, map, tap, finalize, of, timer } from 'rxjs';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { ContactStore } from '../store/contact-store';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  template: `
    <label>{{ submitLabel() }} Contact</label>
    <form class="contact-form" [formGroup]="form" (ngSubmit)="onSubmit()">
      <div>
        <label for="name">Name:</label>
        <input id="name" formControlName="name" />
        @if (form.get('name')?.invalid && form.get('name')?.touched) {
          <div class="error">Name is required.</div>
        }
      </div>
      <div>
        <label for="email">Email:</label>
        <input id="email" formControlName="email" type="email" />
        @if (form.get('email')?.invalid && form.get('email')?.touched) {
          <div class="error">
            @if (form.get('email')?.errors?.['required']) {
              <span>Email is required.</span>
            }
            @if (form.get('email')?.errors?.['email']) {
              <span>Please enter a valid email address.</span>
            }
          </div>
        }
      </div>
      <div>
        <label for="phone">Phone:</label>
        <input id="phone" formControlName="phone" type="tel" />
        @if (form.get('phone')?.invalid && form.get('phone')?.touched) {
          <div class="error">Phone number is required.</div>
        }
      </div>
      <div>
        <label for="group">Group:</label>
        <select id="group" formControlName="group">
          <option value="">Select a group</option>
          @for (item of groups(); track $index) {
            <option [value]="item">{{ item }}</option>
          }
        </select>
        @if (form.get('group')?.invalid && form.get('group')?.touched) {
          <div class="error">Group is required.</div>
        }
      </div>
      <div class="form-actions">
        <button type="submit" [disabled]="form.invalid || isLoading()">
          {{ submitLabel() }}
        </button>
        <button type="button" [disabled]="isLoading()" (click)="router.navigate(['/contacts'])">
          Cancel
        </button>
      </div>
    </form>
  `,
  styles: `
    .contact-form {
      max-width: 400px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .contact-form div {
      display: flex;
      flex-direction: column;
    }
    .form-actions {
      display: flex;
      gap: 1rem;
    }
    .error {
      color: red;
      font-size: 0.8em;
    }
  `,
})
export class ContactForm {
  private readonly _fb = inject(FormBuilder);
  private readonly _store = inject(ContactStore);
  private readonly _submit$ = new Subject<void>();
  private readonly _isEditMode = computed<boolean>(() => !!this.initialValue());

  readonly form = this._fb.group({
    name: ['test', [Validators.required]],
    email: ['test@example.com', [Validators.required, Validators.email]],
    phone: ['123-456-7890', [Validators.required]],
    group: ['touch1', [Validators.required]],
  });
  readonly router = inject(Router);
  readonly isLoading = signal<boolean>(false);
  readonly submitLabel = computed<string>(() => (this._isEditMode() ? 'Update' : 'Create'));
  readonly initialValue = input<Contact | null>(null);
  readonly groups = input.required<string[]>();

  constructor() {
    effect(() => this.initialValue() && this.form.patchValue({ ...this.initialValue() }));
    this.subscribeToSubmit();
  }

  onSubmit() {
    this._submit$.next();
  }

  private subscribeToSubmit() {
    this._submit$
      .pipe(
        tap(() => this.form.markAllAsTouched()),
        filter(() => this.form.valid),
        map(() => this.form.value as Omit<Contact, 'id'>),
        tap(() => {
          this.isLoading.set(true);
          this.form.disable();
        }),
        exhaustMap((value) => {
          // Simulate API call with a delay
          return timer(2000).pipe(
            map(() => {
              if (this._isEditMode()) {
                this._store.update(this.initialValue()!.id, value);
                return { ...value, id: this.initialValue()!.id };
              }
              this._store.add(value);
              return value;
            }),
            finalize(() => {
              this.isLoading.set(false);
              console.log('Form submission process completed');
            }),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: (data) => {
          console.log('Form submitted successfully', data);
          this.router.navigate(['/contacts']);
        },
        error: (err) => console.error('Error submitting form', err),
      });
  }
}
