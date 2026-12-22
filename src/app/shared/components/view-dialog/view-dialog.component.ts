import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import {
  ViewDialogConfig,
  ViewPanel,
  ViewField,
  DialogButton,
} from '../../models/dialog.model';
import { CustomButtonComponent } from '../custom-button/custom-button.component';
import { CustomPanelComponent } from '../custom-panel/custom-panel.component';
import { I18nService } from '../../i18n/i18n.service';
import { formatDisplayDateTime } from '../../utils/date.util';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-view-dialog',
  standalone: true,
  imports: [
    CommonModule,
    TagModule,
    TooltipModule,
    CustomButtonComponent,
    CustomPanelComponent,
  ],
  templateUrl: './view-dialog.component.html',
  styleUrls: ['./view-dialog.component.scss'],
})
export class ViewDialogComponent {
  private readonly i18n = inject(I18nService);
  data: any;
  panels: ViewPanel[] = [];
  buttons: DialogButton[] = [];
  buttonLoadingStates: { [key: number]: boolean } = {};
  copiedFields: Set<string> = new Set();

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
  ) {
    if (config.data) {
      const dialogConfig: ViewDialogConfig = config.data;
      this.data = dialogConfig.data;
      this.panels = dialogConfig.panels || [];
      this.buttons = dialogConfig.buttons || this.getDefaultButtons();
    } else {
      this.buttons = this.getDefaultButtons();
    }
  }

  private getDefaultButtons(): DialogButton[] {
    return [
      {
        label: this.i18n.t('common.close'),
        icon: 'pi pi-times',
        text: true,
        action: () => this.ref.close(),
      },
    ];
  }

  t(key: string): string {
    return this.i18n.t(key);
  }

  /**
   * Kiểm tra panel có nên hiển thị không
   */
  shouldShowPanel(panel: ViewPanel): boolean {
    // Check showIf condition
    if (panel.showIf && !panel.showIf(this.data)) {
      return false;
    }

    // Check hideIfAllEmpty
    if (panel.hideIfAllEmpty) {
      const hasValue = panel.fields.some((field) => {
        const value = this.getFieldValue(field);
        return value !== null && value !== undefined && value !== '';
      });
      return hasValue;
    }

    return true;
  }

  /**
   * Kiểm tra field có nên hiển thị không
   */
  shouldShowField(field: ViewField): boolean {
    if (field.hideIfEmpty) {
      const value = this.getFieldValue(field);
      return value !== null && value !== undefined && value !== '';
    }
    return true;
  }

  /**
   * Lấy giá trị của field từ data
   */
  getFieldValue(field: ViewField): any {
    if (!this.data) return null;

    // Support nested keys like 'user.name'
    const keys = field.key.split('.');
    let value = this.data;
    for (const key of keys) {
      if (value === null || value === undefined) return null;
      value = value[key];
    }

    return value;
  }

  /**
   * Lấy giá trị hiển thị của field
   */
  getDisplayValue(field: ViewField): string {
    const value = this.getFieldValue(field);

    if (value === null || value === undefined) {
      return '-';
    }

    // Use custom valueFn if provided
    if (field.valueFn) {
      return field.valueFn(value, this.data);
    }

    // Handle by type
    switch (field.type) {
      case 'date':
        return this.formatDate(value, field.dateFormat);
      case 'code':
        return this.formatCode(value);
      default:
        return String(value);
    }
  }

  /**
   * Lấy severity cho tag
   */
  getTagSeverity(
    field: ViewField,
  ): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    const value = this.getFieldValue(field);

    if (field.tagSeverityFn) {
      return field.tagSeverityFn(value);
    }

    return field.tagSeverity || 'info';
  }

  /**
   * Format date value
   */
  private formatDate(value: any, format?: string): string {
    return formatDisplayDateTime(value);
  }

  /**
   * Format code/JSON value
   */
  private formatCode(value: any): string {
    if (!value) return '-';
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        return JSON.stringify(parsed, null, 2);
      } catch {
        return value;
      }
    }
    return JSON.stringify(value, null, 2);
  }

  /**
   * Get CSS class for field container
   */
  getFieldClass(field: ViewField): string {
    return field.colSpan === 2 ? 'col-span-2' : '';
  }

  /**
   * Get CSS class for code field (theme-aware)
   */
  getCodeClass(field: ViewField): string {
    if (field.codeClass) {
      return field.codeClass;
    }
    // Map old codeBackground to new theme-aware classes for backward compatibility
    if (field.codeBackground) {
      const bg = field.codeBackground.toLowerCase();
      // Green/success backgrounds (ecfdf5, dcfce7, etc.)
      if (bg.includes('fdf') || bg.includes('fce') || bg.includes('green')) {
        return 'field-code--new';
      }
      // Red/danger backgrounds (fef2f2, fee2e2, etc.)
      if (bg.includes('fef') || bg.includes('fee') || bg.includes('red')) {
        return 'field-code--danger';
      }
      // Gray/neutral backgrounds (f3f4f6, e5e7eb, etc.) - for old values
      if (bg.includes('f3f') || bg.includes('e5e') || bg.includes('gray')) {
        return 'field-code--old';
      }
    }
    return '';
  }

  /**
   * Handle button click
   */
  async onButtonClick(button: DialogButton, index: number): Promise<void> {
    if (button.disabled || this.buttonLoadingStates[index]) {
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

  /**
   * Copy field value to clipboard
   */
  async copyToClipboard(field: ViewField): Promise<void> {
    const value = this.getDisplayValue(field);
    if (!value || value === '-') return;

    try {
      await navigator.clipboard.writeText(value);
      this.copiedFields.add(field.key);

      // Reset icon after 2 seconds
      setTimeout(() => {
        this.copiedFields.delete(field.key);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }

  /**
   * Get copy button icon based on copied state
   */
  getCopyIcon(field: ViewField): string {
    return this.copiedFields.has(field.key) ? 'pi pi-check' : 'pi pi-copy';
  }
}
