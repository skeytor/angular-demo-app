import { Routes } from '@angular/router';
import { OrderRegistration } from './order-registration';

export const ORDERS_ROUTE: Routes = [
  {
    path: 'orders/register',
    component: OrderRegistration,
  },
];
