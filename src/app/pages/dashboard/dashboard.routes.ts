import { Routes } from '@angular/router';

/** Route nằm TRONG layout. Phụ trách: dashboard/banking, dashboard/marketing. Mỗi route cần data.breadcrumb. */
export const DASHBOARD_ROUTES: Routes = [
  {
    path: 'dashboard/banking',
    loadComponent: () => import('./banking').then((m) => m.BankingDashboard),
    data: { breadcrumb: 'Banking Dashboard' },
  },
  {
    path: 'dashboard/marketing',
    loadComponent: () => import('./marketing').then((m) => m.MarketingDashboard),
    data: { breadcrumb: 'Marketing Dashboard' },
  },
];
