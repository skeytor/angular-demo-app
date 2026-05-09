import { Routes } from '@angular/router';
import { ContactPage } from './contact-page';
import { ContactRegistration } from './register-contact';

export const CONTACTS_ROUTE: Routes = [
  {
    path: 'contacts',
    component: ContactPage,
    title: 'Contacts',
  },
  {
    path: 'contacts/create',
    component: ContactRegistration,
    title: 'Create Contact',
  },
  {
    path: 'contacts/edit/:id',
    component: ContactRegistration,
    title: 'Edit Contact',
  }
];
