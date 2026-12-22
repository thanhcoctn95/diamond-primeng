import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  ElementRef,
  HostListener,
  ViewEncapsulation,
  effect,
  forwardRef,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface RichEditorOption {
  label: string;
  value: string;
}

export type RichEditorAlign = 'left' | 'center' | 'right' | 'justify';

type Picker = 'header' | 'font' | 'color' | 'background' | 'align' | null;

/**
 * app-rich-editor – trình soạn thảo văn bản giàu định dạng, giao diện giống p-editor (Quill "snow") của Diamond.
 * Tự viết bằng contenteditable + document.execCommand (không cần Quill).
 * Toolbar: Heading/Font, B/I/U, màu chữ/màu nền, danh sách số/chấm, căn lề, link, ảnh (base64), code block, xoá định dạng.
 * Giá trị: chuỗi HTML — dùng `[(value)]` hoặc ngModel/formControl.
 */
@Component({
  selector: 'app-rich-editor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './rich-editor.component.scss',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RichEditorComponent), multi: true }],
  host: { class: 'app-rich-editor' },
  template: `
    <div #toolbar class="re-toolbar" (mousedown)="keepSelection($event)">
      @if (headers().length || fonts().length) {
        <span class="re-formats">
          @if (headers().length) {
            <span class="re-picker re-picker-header" [class.re-expanded]="open() === 'header'">
              <span class="re-picker-label" role="button" tabindex="0" (click)="toggle('header')">
                <span class="re-picker-text">{{ headerLabel() }}</span>
                <ng-container *ngTemplateOutlet="arrows" />
              </span>
              @if (open() === 'header') {
                <span class="re-picker-options">
                  @for (h of headers(); track h.value) {
                    <span class="re-picker-item" [class.re-selected]="h.value === block()" [attr.data-block]="h.value" (click)="setBlock(h.value)">{{ h.label }}</span>
                  }
                </span>
              }
            </span>
          }
          @if (fonts().length) {
            <span class="re-picker re-picker-font" [class.re-expanded]="open() === 'font'">
              <span class="re-picker-label" role="button" tabindex="0" (click)="toggle('font')">
                <span class="re-picker-text">{{ fontLabel() }}</span>
                <ng-container *ngTemplateOutlet="arrows" />
              </span>
              @if (open() === 'font') {
                <span class="re-picker-options">
                  @for (f of fonts(); track f.value) {
                    <span class="re-picker-item" [class.re-selected]="f.value === font()" [style.font-family]="f.value" (click)="setFont(f.value)">{{ f.label }}</span>
                  }
                </span>
              }
            </span>
          }
        </span>
      }

      <span class="re-formats">
        <button type="button" [class.re-active]="state().bold" (click)="exec('bold')" aria-label="Bold">
          <svg viewBox="0 0 18 18"><path class="re-stroke" d="M5,4H9.5A2.5,2.5,0,0,1,12,6.5v0A2.5,2.5,0,0,1,9.5,9H5A0,0,0,0,1,5,9V4A0,0,0,0,1,5,4Z"></path><path class="re-stroke" d="M5,9h5.5A2.5,2.5,0,0,1,13,11.5v0A2.5,2.5,0,0,1,10.5,14H5a0,0,0,0,1,0,0V9A0,0,0,0,1,5,9Z"></path></svg>
        </button>
        <button type="button" [class.re-active]="state().italic" (click)="exec('italic')" aria-label="Italic">
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="7" x2="13" y1="4" y2="4"></line><line class="re-stroke" x1="5" x2="11" y1="14" y2="14"></line><line class="re-stroke" x1="8" x2="10" y1="14" y2="4"></line></svg>
        </button>
        <button type="button" [class.re-active]="state().underline" (click)="exec('underline')" aria-label="Underline">
          <svg viewBox="0 0 18 18"><path class="re-stroke" d="M5,3V9a4.012,4.012,0,0,0,4,4H9a4.012,4.012,0,0,0,4-4V3"></path><rect class="re-fill" height="1" rx="0.5" ry="0.5" width="12" x="3" y="15"></rect></svg>
        </button>
      </span>

      @if (colors().length) {
        <span class="re-formats">
          <span class="re-picker re-color-picker" [class.re-expanded]="open() === 'color'">
            <span class="re-picker-label" role="button" tabindex="0" aria-label="Color" (click)="toggle('color')">
              <svg viewBox="0 0 18 18"><line class="re-stroke" [style.stroke]="color() || null" x1="3" x2="15" y1="15" y2="15"></line><polyline class="re-stroke" points="5.5 11 9 3 12.5 11"></polyline><line class="re-stroke" x1="11.63" x2="6.38" y1="9" y2="9"></line></svg>
            </span>
            @if (open() === 'color') {
              <span class="re-picker-options">
                @for (c of colors(); track c; let i = $index) {
                  <span class="re-picker-item" [class.re-primary]="i < 7" [class.re-selected]="i === 0 ? !color() : c === color()" [style.background-color]="i === 0 ? null : c" (click)="setColor(i === 0 ? '' : c)"></span>
                }
              </span>
            }
          </span>
          <span class="re-picker re-color-picker" [class.re-expanded]="open() === 'background'">
            <span class="re-picker-label" role="button" tabindex="0" aria-label="Background" (click)="toggle('background')">
              <svg viewBox="0 0 18 18"><g class="re-fill" [style.fill]="background() || null"><polygon points="6 6.868 6 6 5 6 5 7 5.942 7 6 6.868"></polygon><rect height="1" width="1" x="4" y="4"></rect><polygon points="6.817 5 6 5 6 6 6.38 6 6.817 5"></polygon><rect height="1" width="1" x="2" y="6"></rect><rect height="1" width="1" x="3" y="5"></rect><rect height="1" width="1" x="4" y="7"></rect><polygon points="4 11.439 4 11 3 11 3 12 3.755 12 4 11.439"></polygon><rect height="1" width="1" x="2" y="12"></rect><rect height="1" width="1" x="2" y="9"></rect><rect height="1" width="1" x="2" y="15"></rect><polygon points="4.63 10 4 10 4 11 4.192 11 4.63 10"></polygon><rect height="1" width="1" x="3" y="8"></rect><path d="M10.832,4.2L11,4.582V4H10.708A1.948,1.948,0,0,1,10.832,4.2Z"></path><path d="M7,4.582L7.168,4.2A1.929,1.929,0,0,1,7.292,4H7V4.582Z"></path><path d="M8,13H7.683l-0.351.8a1.933,1.933,0,0,1-.124.2H8V13Z"></path><rect height="1" width="1" x="12" y="2"></rect><rect height="1" width="1" x="11" y="3"></rect><path d="M9,3H8V3.282A1.985,1.985,0,0,1,9,3Z"></path><rect height="1" width="1" x="2" y="3"></rect><rect height="1" width="1" x="6" y="2"></rect><rect height="1" width="1" x="3" y="2"></rect><rect height="1" width="1" x="5" y="3"></rect><rect height="1" width="1" x="9" y="2"></rect><rect height="1" width="1" x="15" y="14"></rect><polygon points="13.447 10.174 13.469 10.225 13.472 10.232 13.808 11 14 11 14 10 13.37 10 13.447 10.174"></polygon><rect height="1" width="1" x="13" y="7"></rect><rect height="1" width="1" x="15" y="5"></rect><rect height="1" width="1" x="14" y="6"></rect><rect height="1" width="1" x="15" y="8"></rect><rect height="1" width="1" x="14" y="9"></rect><path d="M3.775,14H3v1H4V14.314A1.97,1.97,0,0,1,3.775,14Z"></path><rect height="1" width="1" x="14" y="3"></rect><polygon points="12 6.868 12 6 11.62 6 12 6.868"></polygon><rect height="1" width="1" x="15" y="2"></rect><rect height="1" width="1" x="12" y="5"></rect><rect height="1" width="1" x="13" y="4"></rect><polygon points="12.933 9 13 9 13 8 12.495 8 12.933 9"></polygon><rect height="1" width="1" x="9" y="14"></rect><rect height="1" width="1" x="8" y="15"></rect><path d="M6,14.926V15H7V14.316A1.993,1.993,0,0,1,6,14.926Z"></path><rect height="1" width="1" x="5" y="15"></rect><path d="M10.668,13.8L10.317,13H10v1h0.792A1.947,1.947,0,0,1,10.668,13.8Z"></path><rect height="1" width="1" x="11" y="15"></rect><path d="M14.332,12.2a1.99,1.99,0,0,1,.166.8H15V12H14.245Z"></path><rect height="1" width="1" x="14" y="15"></rect><rect height="1" width="1" x="15" y="11"></rect></g><polyline class="re-stroke" points="5.5 13 9 5 12.5 13"></polyline><line class="re-stroke" x1="11.63" x2="6.38" y1="11" y2="11"></line></svg>
            </span>
            @if (open() === 'background') {
              <span class="re-picker-options">
                @for (c of colors(); track c; let i = $index) {
                  <span class="re-picker-item" [class.re-primary]="i < 7" [class.re-selected]="i === 7 ? !background() : c === background()" [style.background-color]="i === 7 ? null : c" (click)="setBackground(i === 7 ? '' : c)"></span>
                }
              </span>
            }
          </span>
        </span>
      }

      <span class="re-formats">
        <button type="button" [class.re-active]="state().ordered" (click)="exec('insertOrderedList')" aria-label="Ordered list">
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="7" x2="15" y1="4" y2="4"></line><line class="re-stroke" x1="7" x2="15" y1="9" y2="9"></line><line class="re-stroke" x1="7" x2="15" y1="14" y2="14"></line><line class="re-stroke re-thin" x1="2.5" x2="4.5" y1="5.5" y2="5.5"></line><path class="re-fill" d="M3.5,6A0.5,0.5,0,0,1,3,5.5V3.085l-0.276.138A0.5,0.5,0,0,1,2.053,3c-0.124-.247-0.023-0.324.224-0.447l1-.5A0.5,0.5,0,0,1,4,2.5v3A0.5,0.5,0,0,1,3.5,6Z"></path><path class="re-stroke re-thin" d="M4.5,10.5h-2c0-.234,1.85-1.076,1.85-2.234A0.959,0.959,0,0,0,2.5,8.156"></path><path class="re-stroke re-thin" d="M2.5,14.846a0.959,0.959,0,0,0,1.85-.109A0.7,0.7,0,0,0,3.75,14a0.688,0.688,0,0,0,.6-0.736,0.959,0.959,0,0,0-1.85-.109"></path></svg>
        </button>
        <button type="button" [class.re-active]="state().bullet" (click)="exec('insertUnorderedList')" aria-label="Bullet list">
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="6" x2="15" y1="4" y2="4"></line><line class="re-stroke" x1="6" x2="15" y1="9" y2="9"></line><line class="re-stroke" x1="6" x2="15" y1="14" y2="14"></line><line class="re-stroke" x1="3" x2="3" y1="4" y2="4"></line><line class="re-stroke" x1="3" x2="3" y1="9" y2="9"></line><line class="re-stroke" x1="3" x2="3" y1="14" y2="14"></line></svg>
        </button>
        @if (aligns().length) {
          <span class="re-picker re-icon-picker" [class.re-expanded]="open() === 'align'">
            <span class="re-picker-label" role="button" tabindex="0" aria-label="Align" (click)="toggle('align')">
              <ng-container *ngTemplateOutlet="alignIcon; context: { $implicit: align() }" />
            </span>
            @if (open() === 'align') {
              <span class="re-picker-options">
                @for (al of aligns(); track al) {
                  <span class="re-picker-item" [class.re-selected]="al === align()" (click)="setAlign(al)">
                    <ng-container *ngTemplateOutlet="alignIcon; context: { $implicit: al }" />
                  </span>
                }
              </span>
            }
          </span>
        }
      </span>

      <span class="re-formats">
        <button type="button" [class.re-active]="state().link" (click)="openLink()" aria-label="Link">
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="7" x2="11" y1="7" y2="11"></line><path class="re-even re-stroke" d="M8.9,4.577a3.476,3.476,0,0,1,.36,4.679A3.476,3.476,0,0,1,4.577,8.9C3.185,7.5,2.035,6.4,4.217,4.217S7.5,3.185,8.9,4.577Z"></path><path class="re-even re-stroke" d="M13.423,9.1a3.476,3.476,0,0,0-4.679-.36,3.476,3.476,0,0,0,.36,4.679c1.392,1.392,2.5,2.542,4.679.36S14.815,10.5,13.423,9.1Z"></path></svg>
        </button>
        <button type="button" (click)="pickImage()" aria-label="Image">
          <svg viewBox="0 0 18 18"><rect class="re-stroke" height="10" width="12" x="3" y="4"></rect><circle class="re-fill" cx="6" cy="7" r="1"></circle><polyline class="re-even re-fill" points="5 12 5 11 7 9 8 10 11 7 13 9 13 12 5 12"></polyline></svg>
        </button>
        <button type="button" [class.re-active]="block() === 'pre'" (click)="toggleCode()" aria-label="Code block">
          <svg viewBox="0 0 18 18"><polyline class="re-even re-stroke" points="5 7 3 9 5 11"></polyline><polyline class="re-even re-stroke" points="13 7 15 9 13 11"></polyline><line class="re-stroke" x1="10" x2="8" y1="5" y2="13"></line></svg>
        </button>
      </span>

      <span class="re-formats">
        <button type="button" (click)="clean()" aria-label="Clean">
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="5" x2="13" y1="3" y2="3"></line><line class="re-stroke" x1="6" x2="9.35" y1="12" y2="3"></line><line class="re-stroke" x1="11" x2="15" y1="11" y2="15"></line><line class="re-stroke" x1="15" x2="11" y1="11" y2="15"></line><rect class="re-fill" height="1" rx="0.5" ry="0.5" width="7" x="2" y="14"></rect></svg>
        </button>
      </span>
      <input #imageInput type="file" accept="image/*" class="re-hidden" (change)="insertImage($event)" />
    </div>

    <div class="re-content" [style.min-height]="'calc(' + minHeight() + ' + ' + toolbarHeight() + 'px)'">
      <div
        #editor
        class="re-editor"
        [class.re-blank]="blank()"
        [attr.data-placeholder]="placeholder()"
        contenteditable="true"
        (input)="onInput()"
        (keyup)="refreshState()"
        (mouseup)="refreshState()"
        (blur)="onTouched()"
      ></div>
      @if (linkOpen()) {
        <div class="re-tooltip" (mousedown)="$event.stopPropagation()">
          <span class="re-tooltip-label">Enter link:</span>
          <input #linkInput type="text" [value]="linkUrl()" placeholder="https://" (input)="linkUrl.set($any($event.target).value)" (keydown.enter)="saveLink()" (keydown.escape)="linkOpen.set(false)" />
          <a class="re-tooltip-action" (click)="saveLink()">Save</a>
        </div>
      }
    </div>

    <ng-template #arrows>
      <svg viewBox="0 0 18 18"><polygon class="re-stroke" points="7 11 9 13 11 11 7 11"></polygon><polygon class="re-stroke" points="7 7 9 5 11 7 7 7"></polygon></svg>
    </ng-template>

    <ng-template #alignIcon let-al>
      @switch (al) {
        @case ('center') {
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="15" x2="3" y1="9" y2="9"></line><line class="re-stroke" x1="14" x2="4" y1="14" y2="14"></line><line class="re-stroke" x1="12" x2="6" y1="4" y2="4"></line></svg>
        }
        @case ('right') {
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="15" x2="3" y1="9" y2="9"></line><line class="re-stroke" x1="15" x2="5" y1="14" y2="14"></line><line class="re-stroke" x1="15" x2="9" y1="4" y2="4"></line></svg>
        }
        @case ('justify') {
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="15" x2="3" y1="9" y2="9"></line><line class="re-stroke" x1="15" x2="3" y1="14" y2="14"></line><line class="re-stroke" x1="15" x2="3" y1="4" y2="4"></line></svg>
        }
        @default {
          <svg viewBox="0 0 18 18"><line class="re-stroke" x1="3" x2="15" y1="9" y2="9"></line><line class="re-stroke" x1="3" x2="13" y1="14" y2="14"></line><line class="re-stroke" x1="3" x2="9" y1="4" y2="4"></line></svg>
        }
      }
    </ng-template>
  `,
  imports: [NgTemplateOutlet],
})
export class RichEditorComponent implements AfterViewInit, ControlValueAccessor {
  /** HTML nội dung. Vùng nội dung cao tối thiểu = minHeight + chiều cao toolbar (giống p-editor của Diamond). */
  readonly value = model<string>('');
  readonly placeholder = input<string>('');
  readonly minHeight = input<string>('320px');
  /** Tuỳ chọn khối (thẻ: h1/h2/h3/p…) */
  readonly headers = input<RichEditorOption[]>([]);
  /** Tuỳ chọn font (giá trị = font-family) */
  readonly fonts = input<RichEditorOption[]>([]);
  /** Bảng màu (7 cột); ô 1 = màu chữ mặc định, ô 8 = nền mặc định */
  readonly colors = input<string[]>([]);
  readonly aligns = input<readonly RichEditorAlign[]>([]);

  private readonly editorRef = viewChild.required<ElementRef<HTMLDivElement>>('editor');
  private readonly toolbarRef = viewChild.required<ElementRef<HTMLDivElement>>('toolbar');
  readonly toolbarHeight = signal(0);
  private readonly imageInput = viewChild.required<ElementRef<HTMLInputElement>>('imageInput');
  private readonly linkInputRef = viewChild<ElementRef<HTMLInputElement>>('linkInput');

  readonly open = signal<Picker>(null);
  readonly blank = signal(true);
  readonly block = signal('p');
  readonly font = signal('');
  readonly color = signal('');
  readonly background = signal('');
  readonly align = signal<RichEditorAlign>('left');
  readonly state = signal({ bold: false, italic: false, underline: false, ordered: false, bullet: false, link: false });
  readonly linkOpen = signal(false);
  readonly linkUrl = signal('');

  private savedRange: Range | null = null;
  private lastHtml = '';
  private onChange: (v: string) => void = () => {};
  onTouched: () => void = () => {};

  private readonly destroyRef = inject(DestroyRef);

  constructor(private readonly host: ElementRef<HTMLElement>) {
    // Giá trị đổi từ ngoài → ghi lại vào vùng soạn thảo
    effect(() => {
      const v = this.value() ?? '';
      if (v !== this.lastHtml) this.write(v);
    });
    effect(() => {
      if (this.linkOpen()) setTimeout(() => this.linkInputRef()?.nativeElement.focus());
    });
  }

  ngAfterViewInit(): void {
    this.write(this.value() ?? '');
    const tb = this.toolbarRef().nativeElement;
    const ro = new ResizeObserver(() => this.toolbarHeight.set(tb.offsetHeight));
    ro.observe(tb);
    this.destroyRef.onDestroy(() => ro.disconnect());
  }

  headerLabel(): string {
    const h = this.headers();
    return (h.find((o) => o.value === this.block()) ?? h.find((o) => o.value === 'p') ?? h[h.length - 1])?.label ?? '';
  }

  fontLabel(): string {
    const f = this.fonts();
    return (f.find((o) => o.value === this.font()) ?? f[0])?.label ?? '';
  }

  /** Giữ vùng chọn trong editor khi bấm toolbar */
  keepSelection(e: MouseEvent): void {
    const t = e.target as HTMLElement;
    if (t.tagName !== 'INPUT') e.preventDefault();
  }

  toggle(p: Picker): void {
    this.open.update((o) => (o === p ? null : p));
  }

  exec(cmd: string, arg?: string): void {
    this.focus();
    document.execCommand('styleWithCSS', false, 'false');
    document.execCommand(cmd, false, arg);
    this.afterChange();
  }

  setBlock(tag: string): void {
    this.open.set(null);
    this.exec('formatBlock', `<${tag}>`);
  }

  setFont(f: string): void {
    this.open.set(null);
    this.focus();
    document.execCommand('styleWithCSS', false, 'true');
    document.execCommand('fontName', false, f);
    this.afterChange();
  }

  setColor(c: string): void {
    this.open.set(null);
    this.focus();
    document.execCommand('styleWithCSS', false, 'true');
    document.execCommand('foreColor', false, c || getComputedStyle(this.editorRef().nativeElement).color);
    this.afterChange();
  }

  setBackground(c: string): void {
    this.open.set(null);
    this.focus();
    document.execCommand('styleWithCSS', false, 'true');
    document.execCommand('hiliteColor', false, c || 'transparent');
    this.afterChange();
  }

  setAlign(a: RichEditorAlign): void {
    this.open.set(null);
    const cmd = { left: 'justifyLeft', center: 'justifyCenter', right: 'justifyRight', justify: 'justifyFull' }[a];
    this.exec(cmd);
  }

  toggleCode(): void {
    this.exec('formatBlock', this.block() === 'pre' ? '<p>' : '<pre>');
  }

  clean(): void {
    this.exec('removeFormat');
    if (this.block() !== 'p') this.exec('formatBlock', '<p>');
  }

  openLink(): void {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || !this.editorRef().nativeElement.contains(sel.anchorNode)) return;
    if (this.state().link) {
      this.exec('unlink');
      return;
    }
    if (sel.isCollapsed) return;
    this.savedRange = sel.getRangeAt(0).cloneRange();
    this.linkUrl.set('');
    this.linkOpen.set(true);
  }

  saveLink(): void {
    const url = this.linkUrl().trim();
    this.linkOpen.set(false);
    if (!url || !this.savedRange) return;
    this.restore(this.savedRange);
    this.exec('createLink', url);
    this.editorRef()
      .nativeElement.querySelectorAll<HTMLAnchorElement>(`a[href="${CSS.escape(url)}"]`)
      .forEach((a) => {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      });
    this.afterChange();
  }

  pickImage(): void {
    const sel = window.getSelection();
    this.savedRange = sel && sel.rangeCount && this.editorRef().nativeElement.contains(sel.anchorNode) ? sel.getRangeAt(0).cloneRange() : null;
    this.imageInput().nativeElement.click();
  }

  insertImage(e: Event): void {
    const el = e.target as HTMLInputElement;
    const file = el.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (this.savedRange) this.restore(this.savedRange);
      else this.focus(true);
      this.exec('insertImage', String(reader.result));
      el.value = '';
    };
    reader.readAsDataURL(file);
  }

  onInput(): void {
    this.afterChange();
  }

  /** Cập nhật trạng thái nút theo vị trí con trỏ */
  refreshState(): void {
    const ed = this.editorRef().nativeElement;
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || !ed.contains(sel.anchorNode)) return;
    const q = (c: string) => {
      try {
        return document.queryCommandState(c);
      } catch {
        return false;
      }
    };
    let node: Node | null = sel.anchorNode;
    let blockTag = 'p';
    let link = false;
    let alignVal: RichEditorAlign = 'left';
    let el = node?.nodeType === Node.ELEMENT_NODE ? (node as HTMLElement) : node?.parentElement ?? null;
    const cs = el ? getComputedStyle(el) : null;
    while (node && node !== ed) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = (node as HTMLElement).tagName.toLowerCase();
        if (tag === 'a') link = true;
        if (/^(h[1-6]|p|pre|blockquote|div|li)$/.test(tag) && blockTag === 'p') {
          blockTag = tag === 'div' || tag === 'li' ? 'p' : tag;
          const ta = getComputedStyle(node as HTMLElement).textAlign;
          alignVal = ta === 'center' || ta === 'right' || ta === 'justify' ? ta : 'left';
        }
      }
      node = node.parentNode;
    }
    this.block.set(blockTag);
    this.align.set(alignVal);
    this.state.set({
      bold: q('bold'),
      italic: q('italic'),
      underline: q('underline'),
      ordered: q('insertOrderedList'),
      bullet: q('insertUnorderedList'),
      link,
    });
    const family = (cs?.fontFamily ?? '').toLowerCase();
    this.font.set(this.fonts().find((f) => f.value !== this.fonts()[0]?.value && family.startsWith(f.value))?.value ?? '');
    el = el && ed.contains(el) ? el : null;
    this.color.set(this.inlineStyle(el, 'color'));
    this.background.set(this.inlineStyle(el, 'backgroundColor'));
  }

  @HostListener('document:mousedown', ['$event'])
  onDocMouseDown(e: MouseEvent): void {
    const inside = this.host.nativeElement.contains(e.target as Node);
    const t = e.target as HTMLElement;
    if (!inside || !t.closest('.re-picker')) this.open.set(null);
    if (!inside) this.linkOpen.set(false);
  }

  // ---- ControlValueAccessor ----
  writeValue(v: string | null): void {
    this.value.set(v ?? '');
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  // ---- nội bộ ----
  private write(html: string): void {
    const ed = this.editorRef?.();
    if (!ed) return;
    this.lastHtml = html;
    ed.nativeElement.innerHTML = html || '<p><br></p>';
    this.blank.set(this.isBlank());
  }

  private afterChange(): void {
    const ed = this.editorRef().nativeElement;
    if (!ed.innerHTML.trim()) ed.innerHTML = '<p><br></p>';
    const html = this.isBlank() ? '' : ed.innerHTML;
    this.blank.set(this.isBlank());
    this.lastHtml = html;
    this.value.set(html);
    this.onChange(html);
    this.refreshState();
  }

  private isBlank(): boolean {
    const ed = this.editorRef().nativeElement;
    return !ed.textContent?.trim() && !ed.querySelector('img');
  }

  private focus(toEnd = false): void {
    const ed = this.editorRef().nativeElement;
    const sel = window.getSelection();
    if (toEnd || !sel || !sel.rangeCount || !ed.contains(sel.anchorNode)) {
      ed.focus();
      const r = document.createRange();
      r.selectNodeContents(ed);
      r.collapse(false);
      this.restore(r);
    }
  }

  private restore(r: Range): void {
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(r);
  }

  private inlineStyle(el: HTMLElement | null, prop: 'color' | 'backgroundColor'): string {
    const ed = this.editorRef().nativeElement;
    while (el && el !== ed) {
      const v = el.style[prop];
      if (v) return this.toHex(v);
      el = el.parentElement;
    }
    return '';
  }

  private toHex(c: string): string {
    const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    return m ? '#' + [m[1], m[2], m[3]].map((n) => (+n).toString(16).padStart(2, '0')).join('') : c;
  }
}
