import { Injectable, signal } from '@angular/core';
import { Contact } from '@app/core/models/contact';

const INITIAL_STATE: Contact[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '123-456-7890',
    group: 'touch1',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '098-765-4321',
    group: 'touch1',
  },
  {
    id: 3,
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    phone: '555-123-4567',
    group: 'touch2',
  },
  {
    id: 4,
    name: 'Bob Brown',
    email: 'bob.brown@example.com',
    phone: '555-987-6543',
    group: 'touch2',
  },
];

@Injectable({
  providedIn: 'root',
})
export class ContactStore {
  private readonly _store = signal<Contact[]>(INITIAL_STATE);

  readonly contacts = this._store.asReadonly();

  add(contact: Omit<Contact, 'id'>) {
    this._store.update((contacts) => [...contacts, { ...contact, id: contacts.length + 1 }]);
  }

  update(id: number | string, updatedContact: Partial<Omit<Contact, 'id'>>) {
    this._store.update((contacts) =>
      contacts.map((contact) => (contact.id === +id ? { ...contact, ...updatedContact } : contact)),
    );
  }

  getById(id: number | string): Contact | null {
    return this._store().find((contact) => contact.id === +id) ?? null;
  }

  delete(id: number | string) {
    this._store.update((contacts) => contacts.filter((contact) => contact.id !== +id));
  }
}
