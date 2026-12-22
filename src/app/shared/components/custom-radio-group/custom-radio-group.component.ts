import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  forwardRef,
  Input,
  Output, ChangeDetectionStrategy } from '@angular/core';
import {
  type ControlValueAccessor,
  type FormGroup,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { MessageErrorCustomComponent } from '../message-error/message-error-custom.component';

export interface RadioOption {
  label: string;
  value: any;
  disabled?: boolean;
  icon?: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-radio-group',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RadioButtonModule,
    MessageErrorCustomComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomRadioGroupComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-radio-group.component.html',
  styleUrls: ['./custom-radio-group.component.scss'],
})
export class CustomRadioGroupComponent implements ControlValueAccessor {
  @Input() name: string = '';
  @Input() label: string = '';
  @Input() options: RadioOption[] = [];
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  /**
   * Layout: 'horizontal' | 'vertical'
   */
  /** 'none': không áp layout mặc định, để containerClass quyết định. */
  @Input() layout: 'horizontal' | 'vertical' | 'none' = 'horizontal';
  /** Class cho từng dòng radio (khi set thì bỏ gap-2 mặc định). */
  @Input() itemClass: string = '';
  @Input() form?: FormGroup;
  @Input() controlName?: string;
  /** Class cho label từng option; rỗng = mặc định cũ ('cursor-pointer text-sm' + gap-2). Diamond: 'leading-none ml-2'. */
  @Input() labelClass: string = '';
  /** Class thêm cho khối chứa các option (vd. 'flex-col md:flex-row gap-4'). */
  @Input() containerClass: string = '';

  @Output() change = new EventEmitter<any>();

  value: any = null;
  private onChange = (value: any) => {};
  onTouched = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  writeValue(value: any): void {
    this.value = value;
    this.cdr.detectChanges();
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onModelChange(value: any): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
    this.change.emit(value);
  }

  isOptionDisabled(option: RadioOption): boolean {
    return this.disabled || !!option.disabled;
  }

  get isInvalid(): boolean {
    if (!this.form || !this.controlName) return false;
    const control = this.form.get(this.controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  trackByValue(_index: number, option: RadioOption): any {
    return option.value;
  }
}
