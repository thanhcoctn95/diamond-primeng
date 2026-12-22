/**
 * Dialog Models và Types
 * Tập trung các interface và type definitions cho dialog system
 */

// ==================== BUTTON ====================

/**
 * Cấu hình button trong dialog
 */
export interface DialogButton {
  label: string;
  icon?: string;
  severity?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'info'
    | 'warn'
    | 'danger'
    | 'help'
    | 'contrast';
  styleClass?: string;
  outlined?: boolean;
  text?: boolean;
  raised?: boolean;
  rounded?: boolean;
  action?: () => void | Promise<void>;
  disabled?: boolean;
  loading?: boolean;
}

// ==================== FIELD TYPES ====================

/**
 * Loại field trong view dialog
 */
export type ViewFieldType = 'text' | 'tag' | 'date' | 'code' | 'html';

/**
 * Cấu hình cho một field trong view dialog
 */
export interface ViewField {
  /** Key để lấy giá trị từ data object */
  key: string;
  /** Label hiển thị */
  label: string;
  /** Loại field */
  type?: ViewFieldType;
  /** Số cột chiếm (1 hoặc 2, mặc định 1) */
  colSpan?: 1 | 2;
  /** Format cho date (mặc định 'dd/MM/yyyy HH:mm') */
  dateFormat?: string;
  /** Severity cho tag */
  tagSeverity?:
    | 'success'
    | 'info'
    | 'warn'
    | 'danger'
    | 'secondary'
    | 'contrast';
  /** Function để lấy tag severity từ value */
  tagSeverityFn?: (
    value: any,
  ) => 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';
  /** Function để format giá trị hiển thị */
  valueFn?: (value: any, data: any) => string;
  /** Style class cho value */
  valueClass?: string;
  /** Ẩn field nếu value là null/undefined/empty */
  hideIfEmpty?: boolean;
  /** Background color cho code type (deprecated - use codeClass) */
  codeBackground?: string;
  /** CSS class cho code type (theme-aware: 'field-code--success' | 'field-code--danger') */
  codeClass?: string;
}

/**
 * Cấu hình cho một panel trong view dialog
 */
export interface ViewPanel {
  /** Tiêu đề panel */
  title: string;
  /** Icon cho panel header */
  icon?: string;
  /** Các fields trong panel */
  fields: ViewField[];
  /** Có thể toggle không */
  toggleable?: boolean;
  /** Mặc định collapsed không */
  collapsed?: boolean;
  /** Ẩn panel nếu tất cả fields đều empty */
  hideIfAllEmpty?: boolean;
  /** Condition để hiển thị panel */
  showIf?: (data: any) => boolean;
}

// ==================== DIALOG CONFIGS ====================

/**
 * Cấu hình dialog chung (base)
 */
export interface BaseDialogConfig {
  /** Tiêu đề dialog */
  header?: string;
  /** Chiều rộng dialog */
  width?: string;
  /** Chiều cao dialog */
  height?: string;
  /** Có thể đóng không */
  closable?: boolean;
  /** Có thể kéo không */
  draggable?: boolean;
  /** Có thể resize không */
  resizable?: boolean;
  /** Có thể maximize không */
  maximizable?: boolean;
  /** Style class cho dialog */
  styleClass?: string;
}

/**
 * Cấu hình cho confirmation dialog
 */
export interface ConfirmDialogConfig extends BaseDialogConfig {
  type: 'confirm';
  /** Message hiển thị */
  message: string;
  /** Icon hiển thị */
  icon?: string;
  /** Màu icon */
  iconColor?: string;
  /** Các buttons */
  buttons?: DialogButton[];
}

/**
 * Cấu hình cho view dialog
 */
export interface ViewDialogConfig extends BaseDialogConfig {
  type: 'view';
  /** Dữ liệu để hiển thị */
  data: any;
  /** Các panels */
  panels: ViewPanel[];
  /** Footer buttons (mặc định chỉ có nút Đóng) */
  buttons?: DialogButton[];
}

/**
 * Union type cho tất cả dialog configs
 */
export type DialogConfig = ConfirmDialogConfig | ViewDialogConfig;

// ==================== OPTIONS INTERFACES ====================

/**
 * Options cho confirmation dialog (simple API)
 */
export interface ConfirmationOptions {
  title?: string;
  message: string;
  icon?: string;
  iconColor?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmSeverity?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'info'
    | 'warn'
    | 'danger'
    | 'help'
    | 'contrast';
  width?: string;
  closable?: boolean;
  /** Hiển thị input field (textarea) trong dialog */
  showInput?: boolean;
  /** Placeholder cho input field */
  inputPlaceholder?: string;
  /** Label cho input field */
  inputLabel?: string;
  /** Input bắt buộc */
  inputRequired?: boolean;
  /** Giới hạn ký tự cho input */
  inputMaxLength?: number;
}

/**
 * Options cho view dialog (simple API)
 */
export interface ViewOptions {
  header: string;
  data: any;
  panels: ViewPanel[];
  width?: string;
  maximizable?: boolean;
  closeLabel?: string;
}

// ==================== RESULT TYPES ====================

/**
 * Kết quả từ delete-with-reason dialog
 */
export interface ConfirmDeleteResult {
  confirmed: boolean;
  reason?: string;
}

/**
 * Type cho dialog result
 */
export type DialogResult<T = any> = T | false | undefined;

// ==================== PRESETS ====================

/**
 * Preset icons cho các loại dialog
 */
export const DIALOG_ICONS = {
  CONFIRMATION: 'pi pi-question-circle',
  DELETE: 'pi pi-trash',
  INFO: 'pi pi-info-circle',
  WARNING: 'pi pi-exclamation-triangle',
  SUCCESS: 'pi pi-check-circle',
  ERROR: 'pi pi-times-circle',
} as const;

/**
 * Preset colors cho icons
 */
export const DIALOG_ICON_COLORS = {
  PRIMARY: 'var(--p-primary-500)',
  DANGER: 'var(--p-red-500)',
  SUCCESS: 'var(--p-green-500)',
  WARNING: 'var(--p-yellow-500)',
  INFO: 'var(--p-blue-500)',
} as const;
