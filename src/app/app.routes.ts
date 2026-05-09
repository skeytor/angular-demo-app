import { Routes } from '@angular/router';
import { RootLayout } from './layout/root-layout/root-layout';
import { CONTACTS_ROUTE } from './features/contacts/routes';
import { ORDERS_ROUTE } from './features/orders/routes';

export const routes: Routes = [
  {
    path: '',
    component: RootLayout,
    children: [...CONTACTS_ROUTE, ...ORDERS_ROUTE],
    title: 'Home',
  },
];
