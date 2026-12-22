import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CustomButtonComponent } from '../custom-button/custom-button.component';
import { I18nService } from '../../i18n/i18n.service';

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

export interface DialogConfig {
  title?: string;
  message?: string;
  icon?: string;
  iconColor?: string;
  buttons?: DialogButton[];
  closable?: boolean;
  draggable?: boolean;
  resizable?: boolean;
  width?: string;
  height?: string;
  contentStyleClass?: string;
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

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-common-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomButtonComponent],
  templateUrl: './common-dialog.component.html',
  styleUrls: ['./common-dialog.component.scss'],
})
export class CommonDialogComponent {
  private readonly i18n = inject(I18nService);
  title?: string;
  message?: string;
  icon?: string;
  iconColor?: string;
  buttons: DialogButton[] = [];
  closable = true;
  draggable = false;
  resizable = false;
  width = '450px';
  height?: string;
  contentStyleClass?: string;
  buttonLoadingStates: { [key: number]: boolean } = {};

  // Input fields
  showInput = false;
  inputPlaceholder = this.i18n.t('dialog.deleteReasonPlaceholder');
  inputLabel = this.i18n.t('dialog.deleteReasonLabel');
  inputRequired = false;
  inputMaxLength = 500;
  inputValue = '';
  inputError = '';

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
  ) {
    if (config.data) {
      const dialogConfig: DialogConfig = config.data;
      this.title = dialogConfig.title;
      this.message = dialogConfig.message;
      this.icon = dialogConfig.icon;
      this.iconColor = dialogConfig.iconColor;
      this.buttons = dialogConfig.buttons || this.getDefaultButtons();
      this.closable =
        dialogConfig.closable !== undefined ? dialogConfig.closable : true;
      this.draggable = dialogConfig.draggable || false;
      this.resizable = dialogConfig.resizable || false;
      this.width = dialogConfig.width || '450px';
      this.height = dialogConfig.height;
      this.contentStyleClass = dialogConfig.contentStyleClass;

      // Input config
      this.showInput = dialogConfig.showInput || false;
      this.inputPlaceholder =
        dialogConfig.inputPlaceholder ||
        this.i18n.t('dialog.deleteReasonPlaceholder');
      this.inputLabel =
        dialogConfig.inputLabel || this.i18n.t('dialog.deleteReasonLabel');
      this.inputRequired = dialogConfig.inputRequired || false;
      this.inputMaxLength = dialogConfig.inputMaxLength || 500;
    } else {
      this.buttons = this.getDefaultButtons();
    }
  }

  private getDefaultButtons(): DialogButton[] {
    return [
      {
        label: this.i18n.t('common.cancel'),
        severity: 'secondary',
        outlined: true,
        action: () => this.ref.close(false),
      },
      {
        label: this.i18n.t('common.confirm'),
        severity: 'primary',
        action: () => this.ref.close(true),
      },
    ];
  }

  async onButtonClick(button: DialogButton, index: number) {
    if (button.disabled || this.buttonLoadingStates[index]) {
      return;
    }

    // For delete-with-reason: validate and close with reason
    if (this.showInput && button.severity === 'danger') {
      if (!this.validateInput()) {
        return;
      }
      this.ref.close({ confirmed: true, reason: this.inputValue.trim() });
      return;
    }

    if (button.action) {
      try {
        this.buttonLoadingStates[index] = true;
        const result = button.action();
        if (result instanceof Promise) {
          await result;
        }
      } catch (error) {
        console.error('Error executing button action:', error);
      } finally {
        this.buttonLoadingStates[index] = false;
      }
    }
  }

  isButtonLoading(index: number): boolean {
    return this.buttonLoadingStates[index] || false;
  }

  isButtonDisabled(button: DialogButton, index: number): boolean {
    if (button.disabled || this.isButtonLoading(index)) {
      return true;
    }

    if (this.showInput && this.inputRequired && button.severity === 'danger') {
      return !this.inputValue.trim();
    }

    return false;
  }

  validateInput(): boolean {
    if (this.inputRequired && !this.inputValue.trim()) {
      this.inputError = this.i18n.t('common.fieldRequired');
      return false;
    }
    if (this.inputValue.length > this.inputMaxLength) {
      this.inputError = this.i18n.t('validation.maxlength', {
        field: this.inputLabel,
        requiredLength: this.inputMaxLength,
      });
      return false;
    }
    this.inputError = '';
    return true;
  }

  onInputChange(): void {
    if (this.inputError) {
      this.validateInput();
    }
  }
}
