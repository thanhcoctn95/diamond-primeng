import { Routes } from '@angular/router';

/** Route nằm TRONG layout. Phụ trách: pages/crud, pages/invoice, pages/aboutus, pages/help, pages/empty, pages/faq, start/documentation, blocks/free. Mỗi route cần data.breadcrumb. */
export const PAGES_ROUTES: Routes = [
  { path: 'pages/crud', data: { breadcrumb: 'Crud' }, loadComponent: () => import('./crud').then((m) => m.CrudPage) },
  { path: 'pages/invoice', data: { breadcrumb: 'Invoice' }, loadComponent: () => import('./invoice').then((m) => m.InvoicePage) },
  { path: 'pages/aboutus', data: { breadcrumb: 'About Us' }, loadComponent: () => import('./aboutus').then((m) => m.AboutUsPage) },
  { path: 'pages/help', data: { breadcrumb: 'Help' }, loadComponent: () => import('./help').then((m) => m.HelpPage) },
  { path: 'pages/empty', data: { breadcrumb: 'Empty' }, loadComponent: () => import('./empty-page').then((m) => m.EmptyPage) },
  { path: 'pages/faq', data: { breadcrumb: 'FAQ' }, loadComponent: () => import('./faq').then((m) => m.FaqPage) },
  { path: 'start/documentation', data: { breadcrumb: 'Documentation' }, loadComponent: () => import('./documentation').then((m) => m.DocumentationPage) },
  { path: 'blocks/free', data: { breadcrumb: 'Free Blocks' }, loadComponent: () => import('./blocks/free-blocks').then((m) => m.FreeBlocks) },
];
