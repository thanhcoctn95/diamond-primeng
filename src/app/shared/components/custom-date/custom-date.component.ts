import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import {
  ControlValueAccessor,
  FormGroup,
  NG_VALUE_ACCESSOR,
  FormsModule,
} from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { MessageErrorCustomComponent } from '../message-error/message-error-custom.component';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-date',
  // `id` là @Input cho ô nhập bên trong — gỡ khỏi host để không trùng id (label[for] trỏ đúng ô nhập).
  host: { '[attr.id]': 'null' },
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DatePickerModule,
    MessageErrorCustomComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: CustomDateComponent,
      multi: true,
    },
  ],
  templateUrl: './custom-date.component.html',
  styleUrls: ['./custom-date.component.scss'],
})
export class CustomDateComponent implements ControlValueAccessor {
  private readonly i18n = inject(I18nService);
  @Input() id: string = '';
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() showTime: boolean = false;
  /** false: không vẽ icon lịch phụ (ô nhập trơn như p-datepicker mặc định). */
  @Input() showIcon: boolean = true;
  /** Nút xoá giá trị khi hover/focus. */
  @Input() showClear: boolean = true;
  @Input() showButtonBar: boolean = true;
  @Input() hourFormat: '12' | '24' = '24';
  @Input() iconDisplay: 'input' | 'button' = 'input';
  @Input() tooltip?: string;
  @Input() minDate?: Date | null;
  @Input() maxDate?: Date | null;
  @Input() format: string = 'dd/mm/yy';
  @Input() timeFormat: string = 'hh:mm';
  @Input() readonlyInput: boolean = false;
  @Input() form?: FormGroup;
  @Input() controlName?: string;

  // ---- Bổ sung cho UI Kit (mặc định giữ nguyên hành vi cũ) ----
  @Input() wrapperClass: string = 'flex flex-col gap-1';
  @Input() labelClass: string = 'font-semibold';
  /** Dùng nút lịch của PrimeNG (iconDisplay="button") như demo PrimeNG/Diamond. */
  @Input() buttonIcon: boolean = false;
  @Input() ariaLabel?: string;

  @Output() change = new EventEmitter<Date | null>();

  private _value: Date | null = null;
  private onChange = (value: Date | null) => {};
  onTouched = () => {};

  isFocused: boolean = false;
  isHovered: boolean = false;

  constructor(private cdr: ChangeDetectorRef) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  get value(): Date | null {
    return this._value;
  }

  get minDateValue(): Date | undefined {
    return this.minDate || undefined;
  }

  get maxDateValue(): Date | undefined {
    return this.maxDate || undefined;
  }

  get dynamicFormat(): string {
    // Khi showTime=true, chỉ sử dụng format ngày, PrimeNG sẽ tự format time
    return this.format;
  }

  set value(val: Date | null) {
    this._value = val;
    this.onChange(val);
    this.change.emit(val);
  }

  writeValue(value: Date | null): void {
    this._value = value;
    this.cdr.detectChanges();
  }

  registerOnChange(fn: (value: Date | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onDateChange(event: Date | null): void {
    this.value = event;
    this.onTouched();
    this.markFormControlTouched();
  }

  onFocus(): void {
    this.onTouched();
  }

  onBlur(): void {
    this.onTouched();
    this.markFormControlTouched();
  }

  clearDate(): void {
    this.value = null;
    this.onTouched();
    this.markFormControlTouched();
  }

  private markFormControlTouched(): void {
    if (!this.form || !this.controlName) return;

    const control = this.form.get(this.controlName);
    control?.markAsTouched();
    control?.updateValueAndValidity();
  }
}
