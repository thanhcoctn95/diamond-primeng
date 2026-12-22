/** Mock data for the UI Kit > Overlay page (clone of diamond.primeng.dev/uikit/overlay). */

/** Card "Dialog": Edit Profile dialog. */
export const DIALOG_PROFILE = {
  header: 'Edit Profile',
  width: '28rem',
  avatar: 'https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png',
  name: 'Amanda Miller',
  username: '@amandamiller',
  email: 'amanda@example.com',
};

/** Card "Popover": create workspace form. */
export const POPOVER_WORKSPACE = {
  title: 'Create a New Workspace',
  description: 'Name your workspace to get started. You can always change this later.',
  placeholder: 'Workspace Name',
  hint: 'Lowercase letters and dashes only',
};

/** Card "Tooltip". */
export const TOOLTIP_POSITIONS: ('top' | 'bottom' | 'left' | 'right')[] = ['top', 'bottom', 'left', 'right'];
export const TOOLTIP_INTERACTIVE = {
  placeholder: 'Interactive',
  text: 'Move your cursor onto the tooltip to keep it open',
};
export const TOOLTIP_RICH = {
  title: 'Quick Tip',
  text: 'You can use tooltips to display helpful information on hover.',
};

/** Card "Drawer": one icon button per position. */
export const DRAWER_BUTTONS: {
  position: 'left' | 'right' | 'top' | 'bottom' | 'full';
  icon: string;
  ariaLabel: string;
}[] = [
  { position: 'left', icon: 'pi pi-arrow-right', ariaLabel: 'Open left drawer' },
  { position: 'right', icon: 'pi pi-arrow-left', ariaLabel: 'Open right drawer' },
  { position: 'top', icon: 'pi pi-arrow-down', ariaLabel: 'Open top drawer' },
  { position: 'bottom', icon: 'pi pi-arrow-up', ariaLabel: 'Open bottom drawer' },
  { position: 'full', icon: 'pi pi-external-link', ariaLabel: 'Open full screen drawer' },
];
export const DRAWER_CONTENT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

/** Cards "ConfirmPopup" / "ConfirmDialog". */
export const CONFIRM_POPUP = {
  message: 'Are you sure you want to proceed?',
  icon: 'pi pi-exclamation-circle',
};
export const CONFIRM_DIALOG = {
  header: 'Confirmation',
  message: 'Are you sure that you want to proceed?',
  icon: 'pi pi-exclamation-triangle',
};
export const CONFIRM_TOASTS = {
  accepted: { severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 },
  rejected: { severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 },
};
