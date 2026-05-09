import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Contact } from '@app/core/models/contact';
import { ContactStore } from '../store/contact-store';

@Component({
  selector: 'app-contact-list',
  imports: [RouterLink],
  template: `
    <table class="contact-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        @for (item of contacts(); track $index) {
          <tr>
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.email }}</td>
            <td>{{ item.phone }}</td>
            <td class="actions">
              <button [routerLink]="['edit', item.id]">Edit</button>
              <button (click)="delete(item.id)">Delete</button>
            </td>
          </tr>
        } @empty {
          <tr>
            <td colspan="5">No contacts found.</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: `
    .contact-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    .contact-table th,
    .contact-table td {
      border: 1px solid #ddd;
      padding: 0.5rem;
    }
    .actions {
      display: flex;
      gap: 0.5rem;
    }
  `,
})
export class ContactList {
  private readonly _store = inject(ContactStore);

  readonly contacts = input.required<Contact[]>();

  delete(id: number | string) {
    if (confirm('Are you sure you want to delete this contact?')) {
      this._store.delete(id);
    }
  }
}
