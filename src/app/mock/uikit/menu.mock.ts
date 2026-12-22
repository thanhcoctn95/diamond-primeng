// Dữ liệu demo trang UI Kit / Menu (theo diamond.primeng.dev/uikit/menu)
import { MegaMenuItem, MenuItem } from 'primeng/api';

/** Menubar + Tiered Menu dùng chung cấu trúc */
export const NESTED_MENU_ITEMS: MenuItem[] = [
  {
    label: 'Customers',
    icon: 'pi pi-fw pi-table',
    items: [
      {
        label: 'New',
        icon: 'pi pi-fw pi-user-plus',
        items: [
          { label: 'Customer', icon: 'pi pi-fw pi-plus' },
          { label: 'Duplicate', icon: 'pi pi-fw pi-copy' },
        ],
      },
      { label: 'Edit', icon: 'pi pi-fw pi-user-edit' },
    ],
  },
  {
    label: 'Orders',
    icon: 'pi pi-fw pi-shopping-cart',
    items: [
      { label: 'View', icon: 'pi pi-fw pi-list' },
      { label: 'Search', icon: 'pi pi-fw pi-search' },
    ],
  },
  {
    label: 'Shipments',
    icon: 'pi pi-fw pi-envelope',
    items: [
      { label: 'Tracker', icon: 'pi pi-fw pi-compass' },
      { label: 'Map', icon: 'pi pi-fw pi-map-marker' },
      { label: 'Manage', icon: 'pi pi-fw pi-pencil' },
    ],
  },
  {
    label: 'Profile',
    icon: 'pi pi-fw pi-user',
    items: [
      { label: 'Settings', icon: 'pi pi-fw pi-cog' },
      { label: 'Billing', icon: 'pi pi-fw pi-file' },
    ],
  },
  { separator: true },
  { label: 'Quit', icon: 'pi pi-fw pi-sign-out' },
];

/** Menubar không có separator */
export const MENUBAR_ITEMS: MenuItem[] = NESTED_MENU_ITEMS.filter((i) => !i.separator);

export const BREADCRUMB_HOME: MenuItem = { icon: 'pi pi-home', url: '' };

export const BREADCRUMB_ITEMS: MenuItem[] = [
  { label: 'Computer' },
  { label: 'Notebook' },
  { label: 'Accessories' },
  { label: 'Backpacks' },
  { label: 'Item' },
];

export interface UikitStep {
  value: number;
  icon: string;
  text: string;
  input?: string;
  back?: boolean;
  next?: boolean;
}

export const STEPPER_STEPS: UikitStep[] = [
  { value: 1, icon: 'pi pi-truck', text: 'Enter the address the order should be shipped to.', input: 'Shipping address', next: true },
  { value: 2, icon: 'pi pi-credit-card', text: "Select how you'd like to pay for this order.", input: 'Card number', back: true, next: true },
  { value: 3, icon: 'pi pi-check-circle', text: 'Your order has been placed successfully.', back: true },
];

export interface UikitTab {
  value: string;
  icon: string;
  label: string;
  badge?: string;
  text?: string;
  list?: { icon: string; text: string }[];
}

export const TABS: UikitTab[] = [
  { value: '0', icon: 'pi pi-home', label: 'Overview', text: 'Account activity, recent orders and quick stats appear here at a glance.' },
  {
    value: '1',
    icon: 'pi pi-bell',
    label: 'Notifications',
    badge: '3',
    list: [
      { icon: 'pi pi-shopping-cart', text: 'Your order #1024 has shipped.' },
      { icon: 'pi pi-user', text: 'New comment on your profile.' },
      { icon: 'pi pi-exclamation-circle', text: 'Password expires in 3 days.' },
    ],
  },
  { value: '2', icon: 'pi pi-cog', label: 'Settings', text: 'Manage your notification preferences, theme and account details.' },
];

export const TIERED_MENU_ITEMS: MenuItem[] = NESTED_MENU_ITEMS;

export const PLAIN_MENU_ITEMS: MenuItem[] = [
  {
    label: 'Customers',
    items: [
      { label: 'New', icon: 'pi pi-fw pi-plus' },
      { label: 'Edit', icon: 'pi pi-fw pi-user-edit' },
    ],
  },
  {
    label: 'Orders',
    items: [
      { label: 'View', icon: 'pi pi-fw pi-list' },
      { label: 'Search', icon: 'pi pi-fw pi-search' },
    ],
  },
];

export const OVERLAY_MENU_ITEMS: MenuItem[] = [
  { label: 'Save', icon: 'pi pi-save' },
  { label: 'Update', icon: 'pi pi-refresh' },
  { label: 'Delete', icon: 'pi pi-trash' },
  { separator: true },
  { label: 'Home', icon: 'pi pi-home' },
];

export const CONTEXT_MENU_ITEMS: MenuItem[] = [
  { label: 'Save', icon: 'pi pi-save' },
  { label: 'Update', icon: 'pi pi-refresh' },
  { label: 'Delete', icon: 'pi pi-trash' },
  { separator: true },
  { label: 'Options', icon: 'pi pi-cog' },
];

const group = (label: string, count: number) => ({
  label,
  items: Array.from({ length: count }, () => ({ label: `${label} Item` })),
});

export const MEGA_MENU_ITEMS: MegaMenuItem[] = [
  {
    label: 'Fashion',
    icon: 'pi pi-fw pi-tag',
    items: [
      [group('Woman', 3), group('Men', 3)],
      [group('Kids', 2), group('Luggage', 3)],
    ],
  },
  {
    label: 'Electronics',
    icon: 'pi pi-fw pi-desktop',
    items: [
      [group('Computer', 2), group('Camcorder', 3)],
      [group('TV', 2), group('Audio', 3)],
      [{ label: 'Sports.7', items: [{ label: 'Sports.7.1' }, { label: 'Sports.7.2' }] }],
    ],
  },
  {
    label: 'Furniture',
    icon: 'pi pi-fw pi-image',
    items: [
      [group('Living Room', 2), group('Kitchen', 3)],
      [group('Bedroom', 2), group('Outdoor', 3)],
    ],
  },
  {
    label: 'Sports',
    icon: 'pi pi-fw pi-star',
    items: [
      [group('Basketball', 2), group('Football', 3)],
      [group('Tennis', 2)],
    ],
  },
];

export const COMMAND_MENU_GROUPS: MenuItem[] = [
  {
    label: 'Customers',
    items: [
      { label: 'New Customer', icon: 'pi pi-fw pi-user-plus' },
      { label: 'Edit Customer', icon: 'pi pi-fw pi-user-edit' },
      { label: 'Duplicate Customer', icon: 'pi pi-fw pi-copy' },
    ],
  },
  {
    label: 'Orders',
    items: [
      { label: 'View Orders', icon: 'pi pi-fw pi-list' },
      { label: 'Search Orders', icon: 'pi pi-fw pi-search' },
    ],
  },
  {
    label: 'Shipments',
    items: [
      { label: 'Track Shipment', icon: 'pi pi-fw pi-compass' },
      { label: 'View Shipment Map', icon: 'pi pi-fw pi-map-marker' },
      { label: 'Manage Shipments', icon: 'pi pi-fw pi-pencil' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Open Settings', icon: 'pi pi-fw pi-cog' },
      { label: 'View Billing', icon: 'pi pi-fw pi-file' },
      { label: 'Sign Out', icon: 'pi pi-fw pi-sign-out' },
    ],
  },
];
