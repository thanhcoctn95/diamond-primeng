// Dữ liệu demo trang UI Kit / Message (theo diamond.primeng.dev/uikit/message)

export type UikitSeverity = 'success' | 'info' | 'warn' | 'error' | 'secondary' | 'contrast';
export type UikitButtonSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';

export const BASIC_TOAST = {
  summary: 'Successfully completed',
  detail: 'The task was completed successfully. You can now view the details.',
};

export interface SeverityToastDemo {
  label: string;
  buttonSeverity: UikitButtonSeverity;
  severity: UikitSeverity;
  summary: string;
  detail: string;
}

export const SEVERITY_TOASTS: SeverityToastDemo[] = [
  { label: 'Info', buttonSeverity: 'info', severity: 'info', summary: 'Heads up', detail: 'There is something you might want to check.' },
  { label: 'Success', buttonSeverity: 'success', severity: 'success', summary: 'Saved successfully', detail: 'Your changes have been saved.' },
  { label: 'Warn', buttonSeverity: 'warn', severity: 'warn', summary: 'Check this', detail: 'Some fields may need your attention.' },
  { label: 'Error', buttonSeverity: 'danger', severity: 'error', summary: 'Something went wrong', detail: 'We could not complete the action. Please try again.' },
  { label: 'Secondary', buttonSeverity: 'secondary', severity: 'secondary', summary: 'For your information', detail: 'This is a secondary toast message.' },
  { label: 'Contrast', buttonSeverity: 'contrast', severity: 'contrast', summary: 'High contrast', detail: 'This is a contrast toast message.' },
];

export const CUSTOM_TOAST = {
  title: 'Purchase complete!',
  titleLink: 'View receipt',
  text: 'Your order is being processed. Track all orders or',
  textLink: 'learn about returns',
  dismiss: 'Dismiss',
  action: 'Track all orders',
};

export const ACTION_TOAST = {
  summary: 'Allow camera access',
  detail: 'We need access to your camera to scan QR codes.',
  action: 'Enable camera',
};

export const INLINE_MESSAGES = {
  banner: 'Validation Failed',
  usernamePlaceholder: 'Username',
  usernameError: 'Username is required',
  phoneMask: '(999) 999-9999',
  phonePlaceholder: 'Phone',
  phoneError: 'Phone number is required',
};

export interface MessageDemo {
  severity: UikitSeverity;
  icon: string;
  /** Nội dung cho biến thể filled (không có link) */
  text: string;
  /** Nội dung cho biến thể outlined/simple (có thể có link) */
  pre?: string;
  link?: string;
  post?: string;
}

export const MESSAGES: MessageDemo[] = [
  { severity: 'success', icon: 'pi pi-check', text: 'Your account is now ready.', pre: 'Your account is now ready.' },
  { severity: 'info', icon: 'pi pi-sparkles', text: 'Upgrade now and save %5.', link: 'Upgrade', post: ' now and save %5.' },
  { severity: 'warn', icon: 'pi pi-receipt', text: 'Your subscription is about to expire.', pre: 'Your subscription is about to expire. ', link: 'Renew' },
  { severity: 'error', icon: 'pi pi-exclamation-triangle', text: 'Something went wrong.', pre: 'Something went wrong. Please ', link: 'try again', post: '.' },
  { severity: 'secondary', icon: 'pi pi-spinner', text: 'Processing may take a few moments.', pre: 'Processing may take a few moments.' },
  { severity: 'contrast', icon: 'pi pi-wifi', text: "You're currently in offline mode.", pre: "You're currently in offline mode." },
];
