import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  forwardRef,
  inject,
  Input,
  Output, ChangeDetectionStrategy } from '@angular/core';
import {
  type ControlValueAccessor,
  type FormGroup,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { MessageErrorCustomComponent } from '../message-error/message-error-custom.component';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-number-input',
  // `id` là @Input cho ô nhập bên trong — gỡ khỏi host để không trùng id (label[for] trỏ đúng ô nhập).
  host: { '[attr.id]': 'null' },
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputNumberModule,
    MessageErrorCustomComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomNumberInputComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-number-input.component.html',
  styleUrls: ['./custom-number-input.component.scss'],
})
export class CustomNumberInputComponent implements ControlValueAccessor {
  private readonly i18n = inject(I18nService);
  @Input() id: string = '';
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  @Input() min: number | null = null;
  @Input() max: number | null = null;
  @Input() step: number = 1;
  @Input() showButtons: boolean = false;
  @Input() useGrouping: boolean = false;
  @Input() minFractionDigits: number | null = null;
  @Input() maxFractionDigits: number | null = null;
  @Input() prefix: string = '';
  @Input() suffix: string = '';
  @Input() currency: string | null = null;
  @Input() locale: string = '';
  @Input() styleClass: string = '';
  /** Class của label (opt-in, mặc định như cũ). */
  @Input() labelClass: string = 'block text-sm font-medium mb-1';
  /** Ô nhập giãn hết chiều ngang (p-inputnumber [fluid]). */
  @Input() fluid: boolean = false;
  @Input() form?: FormGroup;
  @Input() controlName?: string;

  @Output() valueChange = new EventEmitter<number | null>();
  @Output() blur = new EventEmitter<Event>();
  @Output() focus = new EventEmitter<Event>();

  value: number | null = null;
  private onChange = (value: number | null) => {};
  onTouched = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  get resolvedLocale(): string {
    return this.locale || this.i18n.locale();
  }

  writeValue(value: number | null): void {
    this.value = value;
    this.cdr.detectChanges();
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onModelChange(value: number | null): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
  }

  onBlur(event: Event): void {
    this.onTouched();
    if (this.form && this.controlName) {
      const c = this.form.get(this.controlName);
      c?.markAsTouched();
      c?.markAsDirty();
    }
    this.blur.emit(event);
  }

  onFocus(event: Event): void {
    this.focus.emit(event);
  }

  get isInvalid(): boolean {
    if (!this.form || !this.controlName) return false;
    const control = this.form.get(this.controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  get errorMessage(): string | null {
    if (!this.form || !this.controlName) return null;
    const control = this.form.get(this.controlName);
    if (!control || !control.errors) return null;
    if (control.errors['required'])
      return this.i18n.t('common.fieldRequired', {
        field: this.label || this.i18n.t('common.fieldFallback'),
      });
    if (control.errors['min'])
      return this.i18n.t('common.minValue', { min: control.errors['min'].min });
    if (control.errors['max'])
      return this.i18n.t('common.maxValue', { max: control.errors['max'].max });
    if (control.errors['server']) return control.errors['server'];
    return null;
  }
}
