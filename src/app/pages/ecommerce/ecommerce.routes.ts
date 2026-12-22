import { Routes } from '@angular/router';
import { MessageService } from 'primeng/api';
import { CREATE_STEPS } from '../../mock/ecommerce/user-create.mock';

const steps = () => import('./user-create/steps');
const stepComponents = {
  'basic-information': () => steps().then((m) => m.BasicInformation),
  'business-information': () => steps().then((m) => m.BusinessInformation),
  'location-information': () => steps().then((m) => m.LocationInformation),
  authorization: () => steps().then((m) => m.Authorization),
  'account-status': () => steps().then((m) => m.AccountStatus),
} as const;

/** Route nằm TRONG layout. Phụ trách: ecommerce/* (7 pages), profile/list, profile/create. Mỗi route cần data.breadcrumb. */
export const ECOMMERCE_ROUTES: Routes = [
  {
    path: 'ecommerce',
    data: { breadcrumb: 'E-Commerce' },
    children: [
      {
        path: 'product-overview',
        data: { breadcrumb: 'Product Overview' },
        loadComponent: () =>
          import('./product-overview').then((m) => m.ProductOverview),
      },
      {
        path: 'product-list',
        data: { breadcrumb: 'Product List' },
        loadComponent: () =>
          import('./product-list').then((m) => m.ProductList),
      },
      {
        path: 'new-product',
        data: { breadcrumb: 'New Product' },
        loadComponent: () => import('./new-product').then((m) => m.NewProduct),
      },
      {
        path: 'shopping-cart',
        data: { breadcrumb: 'Shopping Cart' },
        loadComponent: () =>
          import('./shopping-cart').then((m) => m.ShoppingCart),
      },
      {
        path: 'checkout-form',
        data: { breadcrumb: 'Checkout Form' },
        loadComponent: () =>
          import('./checkout-form').then((m) => m.CheckoutForm),
      },
      {
        path: 'order-history',
        data: { breadcrumb: 'Order History' },
        loadComponent: () =>
          import('./order-history').then((m) => m.OrderHistory),
      },
      {
        path: 'order-summary',
        data: { breadcrumb: 'Order Summary' },
        loadComponent: () =>
          import('./order-summary').then((m) => m.OrderSummary),
      },
    ],
  },
  {
    path: 'profile',
    data: { breadcrumb: 'User Management' },
    providers: [MessageService],
    children: [
      {
        path: 'list',
        data: { breadcrumb: 'List' },
        loadComponent: () => import('./user-list').then((m) => m.UserList),
      },
      {
        path: 'create',
        data: { breadcrumb: 'Create' },
        loadComponent: () =>
          import('./user-create/create-layout').then((m) => m.CreateLayout),
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'basic-information' },
          ...CREATE_STEPS.map((s) => ({
            path: s.path,
            data: { breadcrumb: s.breadcrumb },
            loadComponent:
              stepComponents[s.path as keyof typeof stepComponents],
          })),
        ],
      },
    ],
  },
];
