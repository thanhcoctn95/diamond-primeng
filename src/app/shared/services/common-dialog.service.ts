import { Injectable, inject, Type } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { I18nService } from '@/shared/i18n/i18n.service';
import { CommonDialogComponent } from '../components/common-dialog/common-dialog.component';
import { ViewDialogComponent } from '../components/view-dialog/view-dialog.component';
import {
  DialogButton,
  ConfirmationOptions,
  ConfirmDeleteResult,
  ViewOptions,
  ViewDialogConfig,
  DIALOG_ICONS,
  DIALOG_ICON_COLORS,
} from '../models/dialog.model';

@Injectable({
  providedIn: 'root',
})
export class CommonDialogService {
  private currentRef: DynamicDialogRef | null = null;
  private readonly i18n = inject(I18nService);

  constructor(private dialogService: DialogService) {}

  // ==================== CONFIRMATION DIALOGS ====================

  /**
   * Hiển thị dialog confirmation với Yes/No
   * @param options - Các tuỳ chọn cho dialog
   * @returns Promise<boolean> - true nếu user click Confirm, false nếu Cancel
   */
  confirm(options: ConfirmationOptions): Promise<boolean> {
    const buttons: DialogButton[] = [
      {
        label: options.cancelLabel || this.i18n.t('common.cancel'),
        icon: 'pi pi-times',
        text: true,
        action: () => this.closeDialog(false),
      },
      {
        label: options.confirmLabel || this.i18n.t('common.confirm'),
        icon: 'pi pi-check',
        severity: options.confirmSeverity || 'primary',
        action: () => this.closeDialog(true),
      },
    ];

    return this.openConfirmDialog({
      title: options.title,
      message: options.message,
      icon: options.icon || DIALOG_ICONS.CONFIRMATION,
      iconColor: options.iconColor || DIALOG_ICON_COLORS.PRIMARY,
      buttons: buttons,
      closable: options.closable !== undefined ? options.closable : true,
      width: options.width || '450px',
    });
  }

  /**
   * Hiển thị dialog confirmation Delete với style danger
   * @param options - Các tuỳ chọn cho dialog
   * @returns Promise<boolean>
   */
  confirmDelete(
    options: Omit<
      ConfirmationOptions,
      'icon' | 'iconColor' | 'confirmSeverity'
    >,
  ): Promise<boolean> {
    return this.confirm({
      ...options,
      title: options.title || this.i18n.t('dialog.confirmDeleteTitle'),
      icon: DIALOG_ICONS.DELETE,
      iconColor: DIALOG_ICON_COLORS.DANGER,
      confirmLabel: options.confirmLabel || this.i18n.t('common.delete'),
      confirmSeverity: 'danger',
    });
  }
  /**
   * Hiển thị dialog confirmation Delete với style danger và input lý do xoá
   * @param options - Các tuỳ chọn cho dialog
   * @returns Promise<ConfirmDeleteResult> - { confirmed: boolean, reason?: string }
   */
  confirmDeleteWithReason(
    options: Omit<
      ConfirmationOptions,
      'icon' | 'iconColor' | 'confirmSeverity' | 'showInput' | 'inputRequired'
    >,
  ): Promise<ConfirmDeleteResult> {
    const buttons: DialogButton[] = [
      {
        label: options.cancelLabel || this.i18n.t('common.cancel'),
        icon: 'pi pi-times',
        text: true,
        action: () => this.closeDialog({ confirmed: false }),
      },
      {
        label: options.confirmLabel || this.i18n.t('common.delete'),
        icon: 'pi pi-trash',
        severity: 'danger',
        action: () => {
          // inputValue được lấy từ component qua dialog close result
          // Component sẽ gửi { confirmed: true, reason: inputValue } khi button click
        },
      },
    ];

    return this.openDeleteWithReasonDialog({
      title: options.title || this.i18n.t('dialog.confirmDeleteTitle'),
      message: options.message,
      icon: DIALOG_ICONS.DELETE,
      iconColor: DIALOG_ICON_COLORS.DANGER,
      buttons: buttons,
      closable: options.closable !== undefined ? options.closable : true,
      width: options.width || '450px',
      showInput: true,
      inputRequired: true,
      inputLabel: this.i18n.t('dialog.deleteReasonLabel'),
      inputPlaceholder: this.i18n.t('dialog.deleteReasonPlaceholder'),
      inputMaxLength: 500,
    });
  }

  // ==================== VIEW DIALOG ====================

  /**
   * Hiển thị view dialog để xem chi tiết dữ liệu
   * @param options - Các tuỳ chọn cho view dialog
   * @returns Promise<void>
   */
  view(options: ViewOptions): Promise<void> {
    const buttons: DialogButton[] = [
      {
        label: options.closeLabel || this.i18n.t('common.close'),
        icon: 'pi pi-times',
        text: true,
        action: () => this.closeDialog(),
      },
    ];

    const config: ViewDialogConfig = {
      type: 'view',
      data: options.data,
      panels: options.panels,
      buttons: buttons,
      header: options.header,
      width: options.width || '700px',
      maximizable: options.maximizable !== false,
    };

    return this.openViewDialog(config);
  }

  // ==================== PRIVATE METHODS ====================

  private openConfirmDialog(config: any): Promise<boolean> {
    this.currentRef = this.dialogService.open(CommonDialogComponent, {
      header: '',
      width: config.width || '450px',
      height: config.height,
      closable: config.closable !== undefined ? config.closable : true,
      draggable: config.draggable || false,
      resizable: config.resizable || false,
      modal: true,
      dismissableMask: false,
      data: config,
      styleClass: 'common-dialog',
    });

    return new Promise((resolve) => {
      this.currentRef?.onClose.subscribe((result: any) => {
        resolve(result !== undefined ? result : false);
        this.currentRef = null;
      });
    });
  }

  private openDeleteWithReasonDialog(
    config: any,
  ): Promise<ConfirmDeleteResult> {
    this.currentRef = this.dialogService.open(CommonDialogComponent, {
      header: '',
      width: config.width || '450px',
      height: config.height,
      closable: config.closable !== undefined ? config.closable : true,
      draggable: config.draggable || false,
      resizable: config.resizable || false,
      modal: true,
      dismissableMask: false,
      data: config,
      styleClass: 'common-dialog',
    });

    return new Promise((resolve) => {
      this.currentRef?.onClose.subscribe((result: any) => {
        if (result && result.confirmed) {
          resolve({ confirmed: true, reason: result.reason });
        } else {
          resolve({ confirmed: false });
        }
        this.currentRef = null;
      });
    });
  }

  private openViewDialog(config: ViewDialogConfig): Promise<void> {
    this.currentRef = this.dialogService.open(ViewDialogComponent, {
      header: config.header || this.i18n.t('dialog.detailHeader'),
      width: config.width || '700px',
      height: config.height,
      closable: config.closable !== undefined ? config.closable : true,
      draggable: config.draggable || false,
      resizable: config.resizable || false,
      maximizable: config.maximizable !== false,
      modal: true,
      dismissableMask: false,
      data: config,
      styleClass: 'view-dialog',
    });

    return new Promise((resolve) => {
      this.currentRef?.onClose.subscribe(() => {
        resolve();
        this.currentRef = null;
      });
    });
  }

  /**
   * Đóng dialog hiện tại
   */
  private closeDialog(result?: any): void {
    if (this.currentRef) {
      this.currentRef.close(result);
    }
  }

  /**
   * Đóng dialog hiện tại (public API)
   */
  close(result?: any): void {
    this.closeDialog(result);
  }
}
