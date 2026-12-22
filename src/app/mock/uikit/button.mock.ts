/** Mock dữ liệu trang UI Kit / Button (1:1 với Diamond). */
import type { MenuItem } from 'primeng/api';

export type DemoSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | 'contrast';

export interface SeverityButton {
  label: string;
  severity: DemoSeverity;
}

export interface IconButton {
  icon: string;
  severity: DemoSeverity;
}

/** Severities / Raised / Rounded / Text. */
export const BUTTON_SEVERITIES: SeverityButton[] = [
  { label: 'Primary', severity: 'primary' },
  { label: 'Secondary', severity: 'secondary' },
  { label: 'Success', severity: 'success' },
  { label: 'Info', severity: 'info' },
  { label: 'Warn', severity: 'warn' },
  { label: 'Help', severity: 'help' },
  { label: 'Danger', severity: 'danger' },
  { label: 'Contrast', severity: 'contrast' },
];

/** Card "Outlined" – Diamond viết thường nhãn "warn". */
export const BUTTON_OUTLINED: SeverityButton[] = BUTTON_SEVERITIES.map((b) =>
  b.severity === 'warn' ? { ...b, label: 'warn' } : b,
);

/** Rounded Icons / Rounded Text / Rounded Outlined. */
export const BUTTON_ROUNDED_ICONS: IconButton[] = [
  { icon: 'pi pi-check', severity: 'primary' },
  { icon: 'pi pi-bookmark', severity: 'secondary' },
  { icon: 'pi pi-search', severity: 'success' },
  { icon: 'pi pi-user', severity: 'info' },
  { icon: 'pi pi-bell', severity: 'warn' },
  { icon: 'pi pi-heart', severity: 'help' },
  { icon: 'pi pi-times', severity: 'danger' },
  { icon: 'pi pi-moon', severity: 'contrast' },
];

/** Card "Group". */
export const BUTTON_GROUP: { label: string; icon: string }[] = [
  { label: 'Save', icon: 'pi pi-check' },
  { label: 'Delete', icon: 'pi pi-trash' },
  { label: 'Cancel', icon: 'pi pi-times' },
];

/** Menu của SplitButton. */
export const SPLIT_BUTTON_ITEMS: MenuItem[] = [
  { label: 'Update', icon: 'pi pi-refresh' },
  { label: 'Delete', icon: 'pi pi-times' },
  { label: 'Angular.dev', icon: 'pi pi-info', url: 'https://angular.dev' },
  { separator: true },
  { label: 'Setup', icon: 'pi pi-cog' },
];

/** Card "Loading": 4 nút Search (icon trái, icon phải, chỉ icon, chỉ nhãn). */
export const LOADING_BUTTONS: { label: string; icon: string; iconPos: 'left' | 'right' }[] = [
  { label: 'Search', icon: 'pi pi-search', iconPos: 'left' },
  { label: 'Search', icon: 'pi pi-search', iconPos: 'right' },
  { label: '', icon: 'pi pi-search', iconPos: 'left' },
  { label: 'Search', icon: '', iconPos: 'left' },
];
