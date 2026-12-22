import { Routes } from '@angular/router';

/** UI Kit: mỗi trang dựng từ component trong shared (+ PrimeNG khi shared chưa có). */
export const UIKIT_ROUTES: Routes = [
  { path: 'uikit/formlayout', data: { breadcrumb: 'Form Layout' }, loadComponent: () => import('./formlayout').then((m) => m.FormLayoutDemo) },
  { path: 'uikit/input', data: { breadcrumb: 'Input' }, loadComponent: () => import('./input').then((m) => m.InputDemo) },
  { path: 'uikit/button', data: { breadcrumb: 'Button' }, loadComponent: () => import('./button').then((m) => m.ButtonDemo) },
  { path: 'uikit/table', data: { breadcrumb: 'Table' }, loadComponent: () => import('./table').then((m) => m.TableDemo) },
  { path: 'uikit/list', data: { breadcrumb: 'List' }, loadComponent: () => import('./list').then((m) => m.ListDemo) },
  { path: 'uikit/tree', data: { breadcrumb: 'Tree' }, loadComponent: () => import('./tree').then((m) => m.TreeDemo) },
  { path: 'uikit/panel', data: { breadcrumb: 'Panel' }, loadComponent: () => import('./panel').then((m) => m.PanelsDemo) },
  { path: 'uikit/overlay', data: { breadcrumb: 'Overlay' }, loadComponent: () => import('./overlay').then((m) => m.OverlayDemo) },
  { path: 'uikit/media', data: { breadcrumb: 'Media' }, loadComponent: () => import('./media').then((m) => m.MediaDemo) },
  { path: 'uikit/menu', data: { breadcrumb: 'Menu' }, loadComponent: () => import('./menu').then((m) => m.MenuDemo) },
  { path: 'uikit/message', data: { breadcrumb: 'Message' }, loadComponent: () => import('./message').then((m) => m.MessagesDemo) },
  { path: 'uikit/file', data: { breadcrumb: 'File' }, loadComponent: () => import('./file').then((m) => m.FileDemo) },
  { path: 'uikit/charts', data: { breadcrumb: 'Chart' }, loadComponent: () => import('./charts').then((m) => m.ChartDemo) },
  { path: 'uikit/timeline', data: { breadcrumb: 'Timeline' }, loadComponent: () => import('./timeline').then((m) => m.TimelineDemo) },
  { path: 'uikit/misc', data: { breadcrumb: 'Misc' }, loadComponent: () => import('./misc').then((m) => m.MiscDemo) },
];
