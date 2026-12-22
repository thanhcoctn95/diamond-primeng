import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  FormsModule,
} from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-checkbox',
  // `id` là @Input cho ô nhập bên trong — gỡ khỏi host để không trùng id (label[for] trỏ đúng ô nhập).
  host: { '[attr.id]': 'null' },
  standalone: true,
  imports: [CommonModule, FormsModule, CheckboxModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: CustomCheckboxComponent,
      multi: true,
    },
  ],
  templateUrl: './custom-checkbox.component.html',
  styleUrls: ['./custom-checkbox.component.scss'],
})
export class CustomCheckboxComponent implements ControlValueAccessor {
  @Input() id: string = '';
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() binary: boolean = true;
  /** Giá trị của ô khi binary=false (model là mảng). */
  @Input() checkboxValue: any = null;
  @Input() tooltip?: string;
  /** Class của khối bọc (mặc định như cũ). Diamond: 'flex items-center'. */
  @Input() wrapperClass: string = 'flex items-center gap-2';
  /** Class của label (mặc định như cũ). Diamond: 'ml-2'. */
  @Input() labelClass: string =
    'cursor-pointer select-none font-medium text-sm text-surface-900 dark:text-surface-0';

  @Output() change = new EventEmitter<any>();

  private _value: any = false;
  private onChange = (value: any) => {};
  onTouched = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  get value(): any {
    return this._value;
  }

  set value(val: any) {
    this._value = val;
    this.onChange(val);
    this.change.emit(val);
  }

  writeValue(value: any): void {
    this._value = value;
    this.cdr.detectChanges();
    // Không gọi onChange ở đây để tránh infinite loop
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
}
