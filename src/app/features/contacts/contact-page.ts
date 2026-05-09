import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactStore } from './store/contact-store';
import { ContactList } from './components/contact-list';

@Component({
  selector: 'app-contact-page',
  imports: [ContactList, RouterLink],
  template: ` <div class="header">
      <button [routerLink]="['create']">New contact</button>
      <input
        type="text"
        placeholder="Search contacts..."
        [value]="searchTerm()"
        (input)="searchTerm.set($event.target.value)"
      />
    </div>
    <app-contact-list [contacts]="contacts()" />`,
  styles: `
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  `,
})
export class ContactPage {
  private readonly _store = inject(ContactStore);

  readonly searchTerm = signal<string>('');
  readonly contacts = computed(() => {
    return this._store.contacts().filter((contact) => {
      const term = this.searchTerm().toLowerCase();
      return (
        contact.name.toLowerCase().includes(term) ||
        contact.email.toLowerCase().includes(term) ||
        contact.phone.toLowerCase().includes(term)
      );
    });
  });
}
