import { Component, computed, inject, signal } from '@angular/core';
import { ContactForm } from './components/contact-form';
import { ActivatedRoute } from '@angular/router';
import { ContactStore } from './store/contact-store';

@Component({
  selector: 'app-register-contact',
  imports: [ContactForm],
  template: `
    <app-contact-form [groups]="groups()" [initialValue]="selectedContact()" />
  `,
  styles: ``,
})
export class ContactRegistration {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _store = inject(ContactStore);

  readonly groups = signal<string[]>(['touch1', 'touch2', 'touch3']);
  readonly contactId = signal<string>('');
  readonly selectedContact = computed(() => {
    return this._store.getById(this.contactId());
  });

  constructor() {
    this._activatedRoute.paramMap.subscribe((params) => {
      this.contactId.set(params.get('id') ?? '');
      console.log('Contact ID:', this.contactId());
      this._store.getById(this.contactId());
    });
  }
}
