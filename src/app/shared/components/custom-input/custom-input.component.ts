import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  forwardRef,
  inject,
  Input,
  Output, ChangeDetectionStrategy } from '@angular/core';
import {
  ControlValueAccessor,
  FormGroup,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { MessageErrorCustomComponent } from '../message-error/message-error-custom.component';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { MessageModule } from 'primeng/message';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { FloatLabelModule } from 'primeng/floatlabel';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-input',
  // `id` là @Input cho ô nhập bên trong — gỡ khỏi host để không trùng id (label[for] trỏ đúng ô nhập).
  host: { '[attr.id]': 'null' },
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    TextareaModule,
    MessageModule,
    IconFieldModule,
    InputIconModule,
    FloatLabelModule,
    MessageErrorCustomComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomInputComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-input.component.html',
  styleUrls: ['./custom-input.component.scss'],
})
export class CustomInputComponent implements ControlValueAccessor {
  private readonly i18n = inject(I18nService);
  @Input() form?: FormGroup; // optional
  @Input() controlName?: string; // optional
  @Input() id: string = '';
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: string = 'text';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  @Input() autofocus: boolean = false;
  @Input() autocomplete: string = 'off';
  @Input() showTooltip: boolean = true;
  @Input() truncate: boolean = true; // hiển thị ... khi quá dài
  @Input() tooltipPosition: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() invalid: boolean = false; // optional override
  @Input() errorText?: string; // optional override
  @Input() autoResize: boolean = false; // auto resize cho textarea
  @Input() maxLength?: number;
  @Input() inputMode?:
    | 'text'
    | 'numeric'
    | 'decimal'
    | 'tel'
    | 'search'
    | 'email'
    | 'url'
    | 'none';
  @Input() digitsOnly: boolean = false;
  @Input() sanitizePattern?: RegExp | string;

  // ---- Bổ sung cho UI Kit (giữ tương thích ngược: mặc định như cũ) ----
  /** Class của khối bọc ngoài (layout dọc). */
  /** Class thêm cho ô nhập (input/textarea), vd. 'py-2! rounded-xl!'. */
  @Input() inputClass = '';
  /** Chỉ đọc (opt-in). */
  @Input() readonly = false;
  /** Class của dòng báo lỗi errorText (opt-in). */
  @Input() errorClass = 'text-red-500 text-xs';
  @Input() wrapperClass: string = 'flex flex-col gap-1';
  /** Class của label (mặc định đậm như trước; Diamond dùng label thường: ''). */
  @Input() labelClass: string = 'font-semibold';
  /** 'vertical' (label trên) | 'horizontal' (grid 12 cột: label 2 / input 10). */
  @Input() layout: 'vertical' | 'horizontal' = 'vertical';
  /** Ẩn label về mặt hiển thị (sr-only), vẫn giữ cho trình đọc màn hình. */
  @Input() srOnlyLabel: boolean = false;
  /** Dòng hướng dẫn nhỏ dưới ô nhập. */
  @Input() helpText: string = '';
  /** Icon trong ô nhập (vd. 'pi pi-user'), dùng p-iconfield/p-inputicon. */
  @Input() icon: string = '';
  @Input() iconPosition: 'left' | 'right' = 'left';
  /** Dùng p-floatlabel (label nổi) thay cho label trên. Chỉ áp dụng cho text. */
  @Input() floatLabel: boolean = false;
  @Input() floatLabelVariant: 'over' | 'in' | 'on' = 'over';
  /** Hiện nút xoá (X) khi có giá trị. */
  @Input() showClear: boolean = true;
  /** Số dòng/cột cho textarea. */
  @Input() rows: number = 3;
  @Input() cols: number = 20;

  @Output() enter = new EventEmitter<void>();
  @Output() valueChange = new EventEmitter<string | null>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();
  @Output() keyup = new EventEmitter<KeyboardEvent>();
  @Output() keydown = new EventEmitter<KeyboardEvent>();
  @Output() mouseup = new EventEmitter<MouseEvent>();
  @Output() mousedown = new EventEmitter<MouseEvent>();

  value: string | null = null;
  showPassword: boolean = false;
  onChange: (value: string | null) => void = () => {};
  onTouched: () => void = () => {};

  t(key: string): string {
    return this.i18n.t(key);
  }

  get rootClass(): string {
    return this.layout === 'horizontal' ? 'grid grid-cols-12 gap-2' : this.wrapperClass;
  }

  get labelClasses(): string {
    if (this.srOnlyLabel) return 'sr-only';
    const base =
      this.layout === 'horizontal'
        ? 'flex items-center col-span-12 mb-2 md:col-span-2 md:mb-0'
        : '';
    return `${base} ${this.labelClass}`.trim();
  }

  // Resolve runtime type: map unsupported to 'text', treat 'email' as 'text'
  get resolvedType(): 'text' | 'number' | 'password' | 'textarea' {
    const t = (this.type || 'text').toLowerCase();
    if (t === 'textarea') return 'textarea';
    if (t === 'number') return 'number';
    if (t === 'password') return 'password';
    return 'text';
  }

  /** type gốc của ô text: giữ email/tel/url/search để có bàn phím & validate của trình duyệt. */
  get textInputType(): string {
    const t = (this.type || 'text').toLowerCase();
    return ['email', 'tel', 'url', 'search'].includes(t) ? t : 'text';
  }

  writeValue(value: string | null): void {
    this.value = this.sanitizeValue(value);
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(value: string | null) {
    this.value = this.sanitizeValue(value);
    this.onChange(this.value);
    this.valueChange.emit(this.value);
  }

  onBlur(event: FocusEvent): void {
    this.onTouched();
    this.markFormControlTouched();
    this.blur.emit(event);
  }

  private markFormControlTouched(): void {
    if (!this.form || !this.controlName) return;

    const control = this.form.get(this.controlName);
    control?.markAsTouched();
    control?.updateValueAndValidity();
  }

  private sanitizeValue(value: string | null): string | null {
    if (value === null) return null;

    let nextValue = value;

    const sanitizePattern = this.resolveSanitizePattern();

    if (sanitizePattern) {
      nextValue = nextValue.replace(sanitizePattern, '');
    } else if (this.digitsOnly) {
      nextValue = nextValue.replace(/\D+/g, '');
    }

    if (typeof this.maxLength === 'number' && this.maxLength >= 0) {
      nextValue = nextValue.slice(0, this.maxLength);
    }

    return nextValue;
  }

  private resolveSanitizePattern(): RegExp | null {
    if (!this.sanitizePattern) {
      return null;
    }

    if (this.sanitizePattern instanceof RegExp) {
      return this.sanitizePattern.global
        ? this.sanitizePattern
        : new RegExp(
            this.sanitizePattern.source,
            `${this.sanitizePattern.flags}g`,
          );
    }

    return new RegExp(this.sanitizePattern, 'g');
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
