import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  forwardRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { AutoComplete, AutoCompleteCompleteEvent, AutoCompleteModule, AutoCompleteSelectEvent } from 'primeng/autocomplete';
import { ChipModule } from 'primeng/chip';

/**
 * app-input-tags – ô nhập nhiều thẻ (chip) như InputTags của PrimeNG 22 / Diamond.
 * Tự viết trên PrimeNG 21 (Chip + AutoComplete đơn làm ô gõ).
 *
 * - Enter hoặc ký tự `separator` (mặc định ',') thêm thẻ từ chữ đang gõ.
 * - Chọn một gợi ý (nếu có `suggestions`) thêm thẻ là phần tử gợi ý đó.
 * - Backspace khi ô gõ rỗng xoá thẻ cuối; nút x trên thẻ xoá thẻ đó.
 * - Giá trị (CVA): mảng thẻ (chuỗi hoặc object của `suggestions`).
 * - Tuỳ chọn: `<ng-template #item let-tag>` thay chip mặc định (không có nút x, xoá bằng Backspace như Diamond),
 *   `<ng-template #option let-option>` cho dòng gợi ý; `matchMode="contains"` để lọc gợi ý theo chứa chuỗi.
 */
@Component({
  selector: 'app-input-tags',
  standalone: true,
  imports: [NgTemplateOutlet, FormsModule, AutoCompleteModule, ChipModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => InputTagsComponent), multi: true }],
  host: {
    class: 'p-inputtags p-component p-inputwrapper',
    role: 'listbox',
    'aria-orientation': 'horizontal',
    '[attr.aria-label]': 'ariaLabel() || null',
    '[class.p-inputtags-fluid]': 'fluid()',
    '[class.p-focus]': 'focused()',
    '[class.p-disabled]': 'isDisabled()',
    '[class.p-invalid]': 'invalid()',
    '[class.p-inputwrapper-filled]': 'tags().length > 0',
    '(click)': 'focusInput()',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'onFocusOut($event)',
  },
  template: `
    @for (tag of tags(); track $index) {
      @if (itemTemplate(); as tpl) {
        <ng-container *ngTemplateOutlet="tpl; context: { $implicit: tag, index: $index }" />
      } @else {
        <p-chip
          class="p-inputtags-item"
          [label]="labelOf(tag)"
          [removable]="!isDisabled()"
          (onRemove)="removeAt($index, $event)"
        />
      }
    }
    <p-autocomplete
      #ac
      [ngModel]="query()"
      (ngModelChange)="onQuery($event)"
      [suggestions]="filtered()"
      (completeMethod)="search($event)"
      (onSelect)="onSelect($event)"
      [optionLabel]="optionLabel() || undefined"
      [placeholder]="placeholder()"
      [disabled]="isDisabled()"
      [inputId]="inputId() || undefined"
      [delay]="0"
      appendTo="body"
      inputStyleClass="p-inputtags-input"
      (keydown)="onKeydown($event)"
      (onBlur)="onTouched()"
    >
      <ng-template #item let-option>
        @if (optionTemplate(); as otpl) {
          <ng-container *ngTemplateOutlet="otpl; context: { $implicit: option }" />
        } @else {
          {{ labelOf(option) }}
        }
      </ng-template>
    </p-autocomplete>
  `,
  styleUrl: './input-tags.component.scss',
})
export class InputTagsComponent implements ControlValueAccessor {
  /** Chữ gợi ý trong ô gõ. */
  readonly placeholder = input<string>('');
  /** Danh sách gợi ý (lọc theo chữ đang gõ). Bỏ trống = không gợi ý. */
  readonly suggestions = input<any[]>([]);
  /** Field làm nhãn khi thẻ/gợi ý là object. */
  readonly optionLabel = input<string>('');
  /** Ký tự tách thẻ khi gõ (ngoài Enter). */
  readonly separator = input<string>(',');
  readonly allowDuplicate = input(false, { transform: booleanAttribute });
  readonly max = input<number | null>(null);
  readonly fluid = input(true, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string>('');
  readonly inputId = input<string>('');
  /** Cách lọc gợi ý theo chữ đang gõ (mặc định 'startsWith'). */
  readonly matchMode = input<'startsWith' | 'contains'>('startsWith');

  /** Template hiển thị một thẻ (thay chip mặc định). */
  readonly itemTemplate = contentChild<TemplateRef<any>>('item');
  /** Template hiển thị một dòng gợi ý. */
  readonly optionTemplate = contentChild<TemplateRef<any>>('option');

  readonly add = output<any>();
  readonly remove = output<any>();

  readonly tags = signal<any[]>([]);
  readonly query = signal<string>('');
  readonly focused = signal(false);
  private readonly filteredList = signal<any[]>([]);
  readonly filtered = computed(() => this.filteredList());
  private readonly cvaDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private readonly ac = viewChild<AutoComplete>('ac');
  private justSelected = false;
  private onChange: (v: any[]) => void = () => {};
  onTouched: () => void = () => {};

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  labelOf(tag: any): string {
    if (tag == null) return '';
    if (typeof tag !== 'object') return String(tag);
    const f = this.optionLabel();
    return f ? String(tag[f] ?? '') : String(tag);
  }

  focusInput(): void {
    if (this.isDisabled()) return;
    this.inputEl()?.focus();
  }

  onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) this.focused.set(false);
  }

  search(event: AutoCompleteCompleteEvent): void {
    const q = (event.query ?? '').trim().toLowerCase();
    const taken = new Set(this.tags().map((t) => this.labelOf(t).toLowerCase()));
    this.filteredList.set(
      this.suggestions().filter((s) => {
        const l = this.labelOf(s).toLowerCase();
        return (this.matchMode() === 'contains' ? l.includes(q) : l.startsWith(q)) && (this.allowDuplicate() || !taken.has(l));
      }),
    );
  }

  onQuery(value: any): void {
    this.query.set(typeof value === 'string' ? value : '');
  }

  onSelect(event: AutoCompleteSelectEvent): void {
    this.justSelected = true;
    this.addTag(event.value);
    this.clearQuery();
  }

  onKeydown(event: KeyboardEvent): void {
    const el = event.target as HTMLInputElement;
    const text = (el?.value ?? '').trim();
    if (event.key === 'Enter') {
      if (this.justSelected) {
        this.justSelected = false;
        return;
      }
      if (text) {
        event.preventDefault();
        this.addTag(text);
        this.clearQuery();
        this.ac()?.hide();
      }
    } else if (this.separator() && event.key === this.separator()) {
      event.preventDefault();
      if (text) {
        this.addTag(text);
        this.clearQuery();
        this.ac()?.hide();
      }
    } else if (event.key === 'Backspace' && !el?.value && this.tags().length) {
      this.removeAt(this.tags().length - 1, event);
    }
    this.justSelected = false;
  }

  removeAt(index: number, event?: Event): void {
    if (this.isDisabled()) return;
    event?.stopPropagation?.();
    const list = [...this.tags()];
    const [removed] = list.splice(index, 1);
    this.tags.set(list);
    this.onChange(list);
    this.remove.emit(removed);
    this.focusInput();
  }

  private addTag(tag: any): void {
    const max = this.max();
    if (max != null && this.tags().length >= max) return;
    const label = this.labelOf(tag).toLowerCase();
    if (!this.allowDuplicate() && this.tags().some((t) => this.labelOf(t).toLowerCase() === label)) return;
    const list = [...this.tags(), tag];
    this.tags.set(list);
    this.onChange(list);
    this.add.emit(tag);
  }

  private clearQuery(): void {
    this.query.set('');
    const el = this.inputEl();
    if (el) el.value = '';
  }

  private inputEl(): HTMLInputElement | null {
    return this.host.nativeElement.querySelector('input.p-inputtags-input, p-autocomplete input');
  }

  // ---- ControlValueAccessor ----
  writeValue(value: any[] | null): void {
    this.tags.set(Array.isArray(value) ? [...value] : []);
  }
  registerOnChange(fn: (v: any[]) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
