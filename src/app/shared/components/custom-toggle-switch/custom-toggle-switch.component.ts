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
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-toggle-switch',
  // `id` là @Input cho ô nhập bên trong — gỡ khỏi host để không trùng id (label[for] trỏ đúng ô nhập).
  host: { '[attr.id]': 'null' },
  standalone: true,
  imports: [CommonModule, FormsModule, ToggleSwitchModule, TooltipModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomToggleSwitchComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-toggle-switch.component.html',
  styleUrls: ['./custom-toggle-switch.component.scss'],
})
export class CustomToggleSwitchComponent implements ControlValueAccessor {
  @Input() id: string = '';
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() ariaLabel?: string;
  /** Tooltip khi bật */
  @Input() onTooltip: string = '';
  /** Tooltip khi tắt */
  @Input() offTooltip: string = '';
  /** Label hiển thị bên cạnh khi bật */
  @Input() onLabel: string = '';
  /** Label hiển thị bên cạnh khi tắt */
  @Input() offLabel: string = '';
  /** Hiển thị label inline bên phải switch */
  @Input() showInlineLabel: boolean = false;
  /** Nhãn cố định bên trái / phải công tắc (vd. 'Off' ... 'On' như Diamond). */
  @Input() leftLabel: string = '';
  @Input() rightLabel: string = '';

  @Output() change = new EventEmitter<boolean>();

  private _value: boolean = false;
  private onChange = (value: boolean) => {};
  onTouched = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  get value(): boolean {
    return this._value;
  }

  set value(val: boolean) {
    this._value = val;
    this.onChange(val);
    this.change.emit(val);
  }

  get currentTooltip(): string {
    if (this._value) return this.onTooltip;
    return this.offTooltip;
  }

  get currentInlineLabel(): string {
    if (!this.showInlineLabel) return '';
    return this._value ? this.onLabel : this.offLabel;
  }

  writeValue(value: boolean): void {
    this._value = !!value;
    this.cdr.detectChanges();
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
