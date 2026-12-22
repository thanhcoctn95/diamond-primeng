import type { MenuItem } from 'primeng/api';

/** Mục menu: thêm `path` (khóa nhóm, như Diamond) để xác định nhóm đang mở theo activePath. */
export interface AppMenuItem extends MenuItem {
  path?: string;
  items?: AppMenuItem[];
}

/**
 * Cấu hình menu (1:1 với Diamond).
 * - Cấp 1: nhóm. Ở Static/Overlay/Reveal/Drawer hiện dạng tiêu đề nhỏ;
 *   ở Slim/Compact/Horizontal hiện thành nút (icon + nhãn) mở popup.
 * - Cấp 2+: mục có `routerLink`/`url` hoặc có `items` để xổ menu con.
 */
export const APP_MENU: AppMenuItem[] = [
  {
    label: 'Dashboards',
    icon: 'pi pi-home',
    path: '/dashboard',
    items: [
      { label: 'E-Commerce', icon: 'pi pi-fw pi-warehouse', routerLink: ['/dashboard/e-commerce'] },
      { label: 'Banking', icon: 'pi pi-fw pi-building-columns', routerLink: ['/dashboard/banking'] },
      { label: 'Marketing', icon: 'pi pi-fw pi-gauge', routerLink: ['/dashboard/marketing'] },
    ],
  },
  { separator: true },
  {
    label: 'Apps',
    icon: 'pi pi-th-large',
    path: '/apps',
    items: [
      {
        label: 'CMS',
        icon: 'pi pi-fw pi-comment',
        path: '/apps/cms',
        items: [
          { label: 'Detail', icon: 'pi pi-fw pi-list', routerLink: ['/apps/cms/detail'] },
          { label: 'Detail 2', icon: 'pi pi-fw pi-list', routerLink: ['/apps/cms/detail2'] },
          { label: 'List', icon: 'pi pi-fw pi-image', routerLink: ['/apps/cms/list'] },
          { label: 'Edit', icon: 'pi pi-fw pi-pencil', routerLink: ['/apps/cms/edit'] },
        ],
      },
      { label: 'Chat', icon: 'pi pi-fw pi-comments', routerLink: ['/apps/chat'] },
      { label: 'Files', icon: 'pi pi-fw pi-folder', routerLink: ['/apps/files'] },
      { label: 'Mail', icon: 'pi pi-fw pi-envelope', routerLink: ['/apps/mail/inbox'] },
      { label: 'Task List', icon: 'pi pi-fw pi-check-square', routerLink: ['/apps/tasklist'] },
    ],
  },
  { separator: true },
  {
    label: 'UI Kit',
    icon: 'pi pi-fw pi-star-fill',
    path: '/uikit',
    items: [
      { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', routerLink: ['/uikit/formlayout'] },
      { label: 'Input', icon: 'pi pi-fw pi-check-square', routerLink: ['/uikit/input'] },
      { label: 'Button', icon: 'pi pi-fw pi-box', routerLink: ['/uikit/button'] },
      { label: 'Table', icon: 'pi pi-fw pi-table', routerLink: ['/uikit/table'] },
      { label: 'List', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/list'] },
      { label: 'Tree', icon: 'pi pi-fw pi-share-alt', routerLink: ['/uikit/tree'] },
      { label: 'Panel', icon: 'pi pi-fw pi-tablet', routerLink: ['/uikit/panel'] },
      { label: 'Overlay', icon: 'pi pi-fw pi-clone', routerLink: ['/uikit/overlay'] },
      { label: 'Media', icon: 'pi pi-fw pi-image', routerLink: ['/uikit/media'] },
      { label: 'Menu', icon: 'pi pi-fw pi-bars', routerLink: ['/uikit/menu'] },
      { label: 'Message', icon: 'pi pi-fw pi-comment', routerLink: ['/uikit/message'] },
      { label: 'File', icon: 'pi pi-fw pi-file', routerLink: ['/uikit/file'] },
      { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/uikit/charts'] },
      { label: 'Timeline', icon: 'pi pi-fw pi-calendar', routerLink: ['/uikit/timeline'] },
      { label: 'Misc', icon: 'pi pi-fw pi-circle-off', routerLink: ['/uikit/misc'] },
    ],
  },
  { separator: true },
  {
    label: 'Prime Blocks',
    icon: 'pi pi-fw pi-prime',
    path: '/blocks',
    items: [
      { label: 'Free Blocks', icon: 'pi pi-fw pi-eye', routerLink: ['/blocks/free'] },
      { label: 'All Blocks', icon: 'pi pi-fw pi-globe', url: 'https://primeblocks.dev', target: '_blank' },
    ],
  },
  { separator: true },
  {
    label: 'Utilities',
    icon: 'pi pi-fw pi-compass',
    path: '/utilities',
    items: [
      {
        label: 'Figma',
        icon: 'pi pi-fw pi-pencil',
        url: 'https://www.figma.com/design/PUKCTdB0YbqY2NVRGRgdEB/Preview-%7C%C2%A0Diamond-%7C%C2%A03.0.0?node-id=0-1&t=4iPjWVN9cs4g6XTA-1',
        target: '_blank',
      },
    ],
  },
  { separator: true },
  {
    label: 'Pages',
    icon: 'pi pi-fw pi-briefcase',
    path: '/pages',
    items: [
      { label: 'Landing', icon: 'pi pi-fw pi-globe', routerLink: ['/landing'] },
      {
        label: 'Auth',
        icon: 'pi pi-fw pi-user',
        path: '/auth',
        items: [
          { label: 'Login', icon: 'pi pi-fw pi-sign-in', routerLink: ['/auth/login'] },
          { label: 'Error', icon: 'pi pi-fw pi-times-circle', routerLink: ['/auth/error'] },
          { label: 'Access Denied', icon: 'pi pi-fw pi-lock', routerLink: ['/auth/access'] },
          { label: 'Register', icon: 'pi pi-fw pi-user-plus', routerLink: ['/auth/register'] },
          { label: 'Forgot Password', icon: 'pi pi-fw pi-question', routerLink: ['/auth/forgot-password'] },
          { label: 'New Password', icon: 'pi pi-fw pi-cog', routerLink: ['/auth/new-password'] },
          { label: 'Verification', icon: 'pi pi-fw pi-envelope', routerLink: ['/auth/register/verification'] },
          { label: 'Lock Screen', icon: 'pi pi-fw pi-eye-slash', routerLink: ['/auth/lock-screen'] },
        ],
      },
      { label: 'Crud', icon: 'pi pi-fw pi-pencil', routerLink: ['/pages/crud'] },
      { label: 'Invoice', icon: 'pi pi-fw pi-dollar', routerLink: ['/pages/invoice'] },
      { label: 'About Us', icon: 'pi pi-fw pi-user', routerLink: ['/pages/aboutus'] },
      { label: 'Help', icon: 'pi pi-fw pi-question-circle', routerLink: ['/pages/help'] },
      { label: 'Oops', icon: 'pi pi-fw pi-exclamation-circle', routerLink: ['/auth/oops'] },
      { label: 'Not Found', icon: 'pi pi-fw pi-exclamation-circle', routerLink: ['/pages/notfound'] },
      { label: 'Empty', icon: 'pi pi-fw pi-circle-off', routerLink: ['/pages/empty'] },
      { label: 'FAQ', icon: 'pi pi-fw pi-question', routerLink: ['/pages/faq'] },
      { label: 'Contact Us', icon: 'pi pi-fw pi-phone', routerLink: ['/landing/contact'] },
    ],
  },
  { separator: true },
  {
    label: 'E-Commerce',
    icon: 'pi pi-fw pi-wallet',
    path: '/ecommerce',
    items: [
      { label: 'Product Overview', icon: 'pi pi-fw pi-image', routerLink: ['/ecommerce/product-overview'] },
      { label: 'Product List', icon: 'pi pi-fw pi-list', routerLink: ['/ecommerce/product-list'] },
      { label: 'New Product', icon: 'pi pi-fw pi-plus', routerLink: ['/ecommerce/new-product'] },
      { label: 'Shopping Cart', icon: 'pi pi-fw pi-shopping-cart', routerLink: ['/ecommerce/shopping-cart'] },
      { label: 'Checkout Form', icon: 'pi pi-fw pi-check-square', routerLink: ['/ecommerce/checkout-form'] },
      { label: 'Order History', icon: 'pi pi-fw pi-history', routerLink: ['/ecommerce/order-history'] },
      { label: 'Order Summary', icon: 'pi pi-fw pi-file', routerLink: ['/ecommerce/order-summary'] },
    ],
  },
  { separator: true },
  {
    label: 'User Management',
    icon: 'pi pi-fw pi-user',
    path: '/profile',
    items: [
      { label: 'List', icon: 'pi pi-fw pi-list', routerLink: ['/profile/list'] },
      { label: 'Create', icon: 'pi pi-fw pi-plus', routerLink: ['/profile/create'] },
    ],
  },
  { separator: true },
  {
    label: 'Hierarchy',
    icon: 'pi pi-fw pi-align-left',
    path: '/hierarchy',
    items: [
      {
        label: 'Submenu 1',
        icon: 'pi pi-fw pi-align-left',
        path: '/submenu_1',
        items: [
          {
            label: 'Submenu 1.1',
            icon: 'pi pi-fw pi-align-left',
            path: '/submenu_1_1',
            items: [
              { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-align-left' },
              { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-align-left' },
              { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-align-left' },
            ],
          },
          {
            label: 'Submenu 1.2',
            icon: 'pi pi-fw pi-align-left',
            path: '/submenu_1_2',
            items: [{ label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-align-left' }],
          },
        ],
      },
      {
        label: 'Submenu 2',
        icon: 'pi pi-fw pi-align-left',
        path: '/submenu_2',
        items: [
          {
            label: 'Submenu 2.1',
            icon: 'pi pi-fw pi-align-left',
            path: '/submenu_2_1',
            items: [
              { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-align-left' },
              { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-align-left' },
            ],
          },
          {
            label: 'Submenu 2.2',
            icon: 'pi pi-fw pi-align-left',
            path: '/submenu_2_2',
            items: [{ label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-align-left' }],
          },
        ],
      },
    ],
  },
  { separator: true },
  {
    label: 'Start',
    icon: 'pi pi-fw pi-download',
    path: '/start',
    items: [
      { label: 'Buy Now', icon: 'pi pi-fw pi-shopping-cart', url: 'https://www.primefaces.org/store', target: '_blank' },
      { label: 'Documentation', icon: 'pi pi-fw pi-info-circle', routerLink: ['/start/documentation'] },
    ],
  },
];

/** Tiêu đề breadcrumb theo route, sinh từ menu. */
export function menuRoutes(items: MenuItem[] = APP_MENU, out: { path: string; label: string }[] = []) {
  for (const i of items) {
    if (i.routerLink) out.push({ path: (i.routerLink as string[]).join('/').replace(/^\//, ''), label: i.label! });
    if (i.items) menuRoutes(i.items, out);
  }
  return out;
}
