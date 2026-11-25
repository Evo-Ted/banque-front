import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/accounts/pages/accounts-page').then(
        (component) => component.AccountsPageComponent
      ),
  },
];
