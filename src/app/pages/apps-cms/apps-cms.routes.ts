import { Routes } from '@angular/router';

/** Route nằm TRONG layout. Phụ trách: apps/cms/detail, apps/cms/detail2, apps/cms/list, apps/cms/edit, apps/files. Mỗi route cần data.breadcrumb. */
export const APPS_CMS_ROUTES: Routes = [
  { path: 'apps/cms/detail', data: { breadcrumb: 'Detail' }, loadComponent: () => import('./cms-detail').then((m) => m.CmsDetail) },
  { path: 'apps/cms/detail2', data: { breadcrumb: 'Detail 2' }, loadComponent: () => import('./cms-detail2').then((m) => m.CmsDetail2) },
  { path: 'apps/cms/list', data: { breadcrumb: 'List' }, loadComponent: () => import('./cms-list').then((m) => m.CmsList) },
  { path: 'apps/cms/edit', data: { breadcrumb: 'Edit' }, loadComponent: () => import('./cms-edit').then((m) => m.CmsEdit) },
  { path: 'apps/files', data: { breadcrumb: 'Files' }, loadComponent: () => import('./files').then((m) => m.Files) },
];
