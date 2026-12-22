import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/app.layout';
import { menuRoutes } from './app/layout/menu.model';
import { APPS_CMS_ROUTES } from './app/pages/apps-cms/apps-cms.routes';
import { APPS_COMM_ROUTES } from './app/pages/apps-comm/apps-comm.routes';
import { AUTH_FULLPAGE_ROUTES, NOT_FOUND_ROUTE } from './app/pages/auth/auth.routes';
import { DASHBOARD_ROUTES } from './app/pages/dashboard/dashboard.routes';
import { ECOMMERCE_ROUTES } from './app/pages/ecommerce/ecommerce.routes';
import { PAGES_ROUTES } from './app/pages/pages/pages.routes';
import { UIKIT_ROUTES } from './app/pages/uikit/uikit.routes';

const empty = () => import('./app/pages/empty/empty').then((m) => m.Empty);

/** Các trang nằm trong layout (sidebar + topbar). */
const LAYOUT_ROUTES: Routes = [
  {
    path: 'dashboard/e-commerce',
    data: { breadcrumb: 'E-Commerce Dashboard' },
    loadComponent: () => import('./app/pages/dashboard/ecommerce').then((m) => m.EcommerceDashboard),
  },
  ...DASHBOARD_ROUTES,
  ...APPS_CMS_ROUTES,
  ...APPS_COMM_ROUTES,
  ...UIKIT_ROUTES,
  ...PAGES_ROUTES,
  ...ECOMMERCE_ROUTES,
];

/** Mục menu chưa có giao diện → trang trống, tiêu đề lấy từ menu. */
const taken = new Set([...LAYOUT_ROUTES, ...AUTH_FULLPAGE_ROUTES].map((r) => r.path));
const placeholderRoutes: Routes = menuRoutes()
  .filter((r) => !taken.has(r.path))
  .map((r) => ({ path: r.path, loadComponent: empty, data: { breadcrumb: r.label } }));

export const appRoutes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [{ path: '', redirectTo: 'dashboard/e-commerce', pathMatch: 'full' }, ...LAYOUT_ROUTES, ...placeholderRoutes],
  },
  ...AUTH_FULLPAGE_ROUTES,
  NOT_FOUND_ROUTE,
];
