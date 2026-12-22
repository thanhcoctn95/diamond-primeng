import { Routes } from '@angular/router';
import { ACCESS_DENIED_PAGE, NOT_FOUND_PAGE, OOPS_PAGE } from '../../mock/auth/auth.mock';

const auth = () => import('./auth-pages');
const landing = () => import('./landing-pages');
const errorPage = () => auth().then((m) => m.ErrorPage);

/** Route toàn trang (NGOÀI layout): auth/*, landing, landing/contact, pages/notfound… — 1:1 với Diamond. */
export const AUTH_FULLPAGE_ROUTES: Routes = [
  { path: 'auth/login', loadComponent: () => auth().then((m) => m.Login) },
  { path: 'auth/register', loadComponent: () => auth().then((m) => m.Register) },
  { path: 'auth/register/verification', loadComponent: () => auth().then((m) => m.Verification) },
  { path: 'auth/forgot-password', loadComponent: () => auth().then((m) => m.ForgotPassword) },
  { path: 'auth/new-password', loadComponent: () => auth().then((m) => m.NewPassword) },
  { path: 'auth/lock-screen', loadComponent: () => auth().then((m) => m.LockScreen) },
  { path: 'auth/error', loadComponent: errorPage, data: { page: NOT_FOUND_PAGE } },
  { path: 'auth/access', loadComponent: errorPage, data: { page: ACCESS_DENIED_PAGE } },
  { path: 'auth/oops', loadComponent: errorPage, data: { page: OOPS_PAGE } },
  { path: 'pages/notfound', loadComponent: errorPage, data: { page: NOT_FOUND_PAGE } },
  { path: 'landing', loadComponent: () => landing().then((m) => m.LandingPage) },
  { path: 'landing/contact', loadComponent: () => landing().then((m) => m.ContactPage) },
  { path: 'landing/features', loadComponent: () => landing().then((m) => m.FeaturesPage) },
  { path: 'landing/pricing', loadComponent: () => landing().then((m) => m.PricingPage) },
];

/** Trang hiển thị cho mọi URL không khớp (route '**') — trang 404 của Diamond. */
export const NOT_FOUND_ROUTE = { path: '**', loadComponent: errorPage, data: { page: NOT_FOUND_PAGE } };
