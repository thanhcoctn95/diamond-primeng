import {
  Component,
  Input,
  Output,
  EventEmitter,
  ContentChild,
  TemplateRef,
  inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroupDirective } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { CustomButtonComponent } from '../custom-button/custom-button.component';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-dialog',
  standalone: true,
  imports: [CommonModule, DialogModule, CustomButtonComponent],
  templateUrl: './custom-dialog.component.html',
  styleUrls: ['./custom-dialog.component.scss'],
})
export class CustomDialogComponent {
  private readonly i18n = inject(I18nService);
  /**
   * Hiển thị/ẩn dialog
   */
  @Input() visible: boolean = false;

  /**
   * Tiêu đề dialog
   */
  @Input() header: string = '';

  /**
   * Chiều rộng dialog (CSS value)
   */
  @Input() width: string = '500px';

  /**
   * Có thể đóng dialog không
   */
  @Input() closable: boolean = true;

  /**
   * Có thể kéo dialog không
   */
  @Input() draggable: boolean = false;

  /**
   * Có thể resize dialog không
   */
  @Input() resizable: boolean = false;

  /**
   * Có thể maximize dialog không
   */
  @Input() maximizable: boolean = true;

  /**
   * Mở dialog ở chế độ full screen
   */
  @Input() fullScreen: boolean = false;

  /**
   * Modal overlay
   */
  @Input() modal: boolean = true;

  /**
   * Label nút Cancel
   */
  @Input() cancelLabel: string = this.i18n.t('common.cancel');

  /**
   * Label nút Save
   */
  @Input() saveLabel: string = this.i18n.t('common.save');

  /**
   * Icon nút Cancel
   */
  @Input() cancelIcon: string = 'pi pi-times';

  /**
   * Icon nút Save
   */
  @Input() saveIcon: string = 'pi pi-check';

  /**
   * Ẩn nút Cancel
   */
  @Input() hideCancelButton: boolean = false;

  /**
   * Ẩn nút Save
   */
  @Input() hideSaveButton: boolean = false;

  /**
   * Hiển thị footer (false: không render p-dialog-footer, nút đặt trong content - UI Kit)
   */
  @Input() showFooter: boolean = true;

  /**
   * Disable nút Save
   */
  @Input() saveDisabled: boolean = false;

  /**
   * Loading state cho nút Save
   */
  @Input() saveLoading: boolean = false;

  /** Class thêm cho p-dialog (vd. 'p-fluid'). */
  @Input() styleClass: string = '';
  /** Hiện thanh tiêu đề (p-dialog showHeader). */
  @Input() showHeader: boolean = true;
  /** Click ra mask để đóng. */
  @Input() dismissableMask: boolean = false;
  /** Class cho vùng nội dung (p-dialog contentStyleClass). */
  @Input() contentStyleClass: string = '';

  /**
   * Custom footer template
   */
  @ContentChild('footerTemplate') footerTemplate?: TemplateRef<any>;

  @ContentChild(FormGroupDirective) formGroupDirective?: FormGroupDirective;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() save = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() hide = new EventEmitter<void>();
  /** Dialog đã mở xong (p-dialog onShow). */
  @Output() show = new EventEmitter<void>();

  onHide(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.hide.emit();
  }

  onCancel(): void {
    this.cancel.emit();
    this.onHide();
  }

  onSave(): void {
    if (this.isSaveDisabled) {
      this.formGroupDirective?.form.markAllAsTouched();
      return;
    }

    this.save.emit();
  }

  get isSaveDisabled(): boolean {
    if (this.saveDisabled || this.saveLoading) {
      return true;
    }

    return this.formGroupDirective?.invalid ?? false;
  }

  /**
   * Có custom footer template không
   */
  get hasCustomFooter(): boolean {
    return !!this.footerTemplate;
  }

  /**
   * Computed style cho dialog
   */
  get dialogStyle(): { [key: string]: string } {
    if (this.fullScreen) {
      return {
        width: '100vw',
        height: '100vh',
        maxHeight: '100vh',
      };
    }
    return { width: this.width };
  }

  /**
   * Content style cho full screen mode
   */
  get contentStyle(): { [key: string]: string } | null {
    if (this.fullScreen) {
      return {
        height: 'calc(100vh - 120px)',
        overflow: 'auto',
      };
    }
    return null;
  }
}
