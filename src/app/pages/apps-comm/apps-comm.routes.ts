import { Routes } from '@angular/router';

/** Route nằm TRONG layout. Phụ trách: apps/chat, apps/mail/** (inbox, detail/:id), apps/tasklist. Mỗi route cần data.breadcrumb. */
export const APPS_COMM_ROUTES: Routes = [
  { path: 'apps/chat', data: { breadcrumb: 'Chat' }, loadComponent: () => import('./chat/chat').then((m) => m.Chat) },
  { path: 'apps/mail', redirectTo: 'apps/mail/inbox', pathMatch: 'full' },
  { path: 'apps/mail/inbox', data: { breadcrumb: 'Inbox' }, loadComponent: () => import('./mail/mail-inbox').then((m) => m.MailInbox) },
  { path: 'apps/mail/detail/:id', data: { breadcrumb: 'Detail' }, loadComponent: () => import('./mail/mail-detail').then((m) => m.MailDetail) },
  { path: 'apps/tasklist', data: { breadcrumb: 'Task List' }, loadComponent: () => import('./tasklist/tasklist').then((m) => m.TaskList) },
];
