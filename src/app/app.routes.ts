import { Routes } from '@angular/router';
import { ClientList } from './feature/clients/pages/client-list/client-list';
import { LoanList } from './feature/loans/pages/loan-list/loan-list';
import { PaymentList } from './feature/payments/pages/payment-list/payment-list';

export const routes: Routes = [
  {
    path: 'clients',
    component: ClientList,
  },
  {
    path: 'clients/:clientId/loans',
    component: LoanList,
  },
  {
    path: 'clients/:clientId/loans/:loanId',
    component: PaymentList,
  },
  { path: '', redirectTo: 'clients', pathMatch: 'full' },
  { path: '**', redirectTo: 'clients' },
];
