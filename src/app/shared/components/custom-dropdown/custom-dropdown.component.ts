import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  OnInit,
  AfterViewInit,
  ElementRef,
  inject,
  ContentChild,
  TemplateRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NG_VALUE_ACCESSOR,
  ControlValueAccessor,
  ReactiveFormsModule,
  FormGroup,
} from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { FormsModule } from '@angular/forms';
import { DropdownOption } from '../../models/dropdown';
import { MessageErrorCustomComponent } from '../message-error/message-error-custom.component';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-dropdown',
  // `id` là @Input cho ô nhập bên trong — gỡ khỏi host để không trùng id (label[for] trỏ đúng ô nhập).
  host: { '[attr.id]': 'null' },
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SelectModule,
    MultiSelectModule,
    MessageErrorCustomComponent,
  ],
  templateUrl: './custom-dropdown.component.html',
  styleUrls: ['./custom-dropdown.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomDropdownComponent),
      multi: true,
    },
  ],
})
export class CustomDropdownComponent
  implements ControlValueAccessor, OnInit, AfterViewInit
{
  private readonly i18n = inject(I18nService);
  @Input() id: string = '';
  @Input() label: string = '';
  @Input() placeholder: string = '';
  /** Mảng object bất kỳ — field label/value cấu hình qua labelField/valueField (mặc định DropdownOption). */
  @Input() options: DropdownOption[] | Record<string, any>[] = [];
  // Cho phép cấu hình field dùng làm label/value
  @Input() labelField: string = 'displayName';
  @Input() valueField: string = 'id';
  @Input() loading: boolean = false;
  @Input() showClear: boolean = true;
  @Input() filter: boolean = false;
  @Input() filterPlaceholder: string = '';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  @Input() multiple: boolean = false;
  @Input() form?: FormGroup;
  @Input() controlName?: string;

  // ---- Bổ sung cho UI Kit (mặc định giữ nguyên hành vi cũ) ----
  @Input() wrapperClass: string = 'flex flex-col gap-1';
  @Input() labelClass: string = 'font-semibold';
  /** Class thêm cho p-select / p-multiselect (vd. 'md:w-56'). */
  @Input() styleClass: string = '';
  /** Style của panel; null để panel rộng bằng ô chọn (mặc định PrimeNG). */
  @Input() panelStyle: Record<string, string> | null = { width: '22rem' };
  @Input() appendTo: any = 'body';
  /** Hiện dấu ✓ ở option đã chọn (select đơn). */
  @Input() checkmark: boolean = false;
  /** Vị trí dấu ✓: 'left' (mặc định PrimeNG) | 'right' (như Diamond). */
  @Input() checkmarkPosition: 'left' | 'right' = 'left';
  @Input() filterBy?: string;
  /** Cách hiển thị giá trị của multiselect: 'chip' | 'comma'. */
  @Input() display: 'chip' | 'comma' = 'chip';
  @Input() maxSelectedLabels: number = 3;
  /** Hiện thanh đầu panel của multiselect (chọn tất cả/lọc). */
  @Input() showHeader: boolean = true;
  /** Class thêm cho panel overlay. */
  @Input() panelStyleClass: string = '';
  /** Template tuỳ biến giá trị đã chọn của select đơn: <ng-template #selectedValue let-value>. */
  @ContentChild('selectedValue') selectedValueTemplate?: TemplateRef<any>;
  /** Template tuỳ biến cho từng option: <ng-template #option let-option>. */
  @ContentChild('option') itemTemplate?: TemplateRef<any>;
  /** Template tuỳ biến phần hiển thị giá trị đã chọn của multiselect: <ng-template #selectedItems let-value>. */
  @ContentChild('selectedItems') selectedItemsTemplate?: TemplateRef<any>;

  @Output() onFilter = new EventEmitter<string>();
  @Output() onChange = new EventEmitter<any>();

  value: any = null;
  onChangeFn: (value: any) => void = () => {};
  onTouchedFn: () => void = () => {};
  private panelOpen = false;

  constructor(private el: ElementRef) {}

  optionLabelOf(option: any): string {
    if (option == null) return '';
    if (typeof option !== 'object') return String(option);
    return this.labelField ? (option[this.labelField] ?? '') : String(option);
  }

  t(key: string): string {
    return this.i18n.t(key);
  }

  get resolvedPlaceholder(): string {
    return this.placeholder || this.t('common.chooseValue');
  }

  get resolvedFilterPlaceholder(): string {
    return this.filterPlaceholder || this.t('common.searchPlaceholder');
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.setClearIconTitle();
  }

  writeValue(obj: any): void {
    if (this.multiple) {
      this.value = Array.isArray(obj) ? obj : obj != null ? [obj] : [];
    } else {
      this.value = Array.isArray(obj) ? (obj.length ? obj[0] : null) : obj;
    }
  }

  registerOnChange(fn: any): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouchedFn = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  shouldShowClearSingle(): boolean {
    if (!this.showClear) return false;
    const v = this.value;
    if (v === null || v === undefined) return false;
    if (typeof v === 'string') return v.trim().length > 0;
    return true;
  }

  shouldShowClearMulti(): boolean {
    if (!this.showClear) return false;
    const v = this.value;
    if (Array.isArray(v)) return v.length > 0;
    return !!v;
  }

  onModelChange(event: any): void {
    this.value = event;
    this.onChangeFn(this.value);
    this.onChange.emit(event);
    // update tooltip on clear icon after value changes
    setTimeout(() => this.setClearIconTitle());
  }

  onFilterEvent(event: any): void {
    // Chỉ emit khi có onFilter handler, không emit nếu không có
    if (this.onFilter.observers.length > 0) {
      this.onFilter.emit(event.filter);
    }
  }

  onBlur(): void {
    if (!this.panelOpen) {
      this.onTouchedFn();
    }
  }

  onPanelShow(): void {
    this.panelOpen = true;
    setTimeout(() => this.setClearIconTitle());
  }

  onPanelHide(): void {
    this.panelOpen = false;
    setTimeout(() => this.setClearIconTitle());
    this.onTouchedFn();
    if (this.form && this.controlName) {
      const c = this.form.get(this.controlName);
      c?.markAsTouched();
      c?.markAsDirty();
      c?.updateValueAndValidity();
    }
  }

  private setClearIconTitle(): void {
    try {
      const host: HTMLElement = this.el.nativeElement as HTMLElement;
      const selectors = ['.p-select-clear-icon', '.p-multiselect-clear-icon'];
      selectors.forEach((sel) => {
        host.querySelectorAll<HTMLElement>(sel).forEach((el) => {
          el.setAttribute('title', this.t('common.deleteTooltip'));
          el.setAttribute('aria-label', this.t('common.deleteTooltip'));
        });
      });
    } catch {}
  }
}
