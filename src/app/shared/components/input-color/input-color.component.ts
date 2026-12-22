import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  booleanAttribute,
  computed,
  forwardRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Popover, PopoverModule } from 'primeng/popover';

interface Hsva {
  h: number; // 0..360
  s: number; // 0..100
  v: number; // 0..100
  a: number; // 0..1
}

type DragTarget = 'area' | 'hue' | 'alpha';

/**
 * app-input-color – chọn màu như InputColor của PrimeNG 22 / Diamond (tự viết, không dùng mã PrimeNG 22).
 * Ô màu (swatch) mở popover: vùng bão hoà/độ sáng, thanh hue, thanh alpha, ô hex + nút hút màu (EyeDropper).
 * Giá trị (CVA): chuỗi hex '#rrggbb' (hoặc '#rrggbbaa' khi alpha < 1).
 */
@Component({
  selector: 'app-input-color',
  standalone: true,
  imports: [PopoverModule, ButtonModule, InputTextModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => InputColorComponent), multi: true }],
  host: {
    class: 'p-inputcolor p-component',
    '[class.p-disabled]': 'isDisabled()',
  },
  template: `
    <button
      type="button"
      class="p-inputcolor-swatch"
      [attr.aria-label]="ariaLabel() || 'Color'"
      [attr.aria-haspopup]="'dialog'"
      [disabled]="isDisabled()"
      (click)="toggle($event)"
    >
      <span class="p-inputcolor-transparency-grid"></span>
      <span class="p-inputcolor-swatch-background" [style.--px-swatch-background]="rgbaCss()"></span>
    </button>

    <p-popover #op appendTo="body" (onShow)="syncHexText()" (onHide)="onTouched()">
      <ng-template #content>
        <div class="p-inputcolor-panel">
          <!-- Vùng bão hoà (ngang) / độ sáng (dọc) -->
          <div
            class="p-inputcolor-area"
            [style.--px-area-gradient]="areaGradient()"
            (pointerdown)="startDrag('area', $event)"
          >
            <span class="p-inputcolor-area-background"></span>
            <span
              class="p-inputcolor-area-handle"
              role="slider"
              tabindex="0"
              aria-label="Color"
              aria-roledescription="2d slider"
              aria-valuemin="0"
              aria-valuemax="100"
              [attr.aria-valuenow]="round(hsva().s)"
              [attr.aria-valuetext]="'saturation ' + round(hsva().s) + ', brightness ' + round(hsva().v)"
              [style.--px-handle-background]="rgbCss()"
              [style.left.%]="hsva().s"
              [style.top.%]="100 - hsva().v"
              (keydown)="areaKey($event)"
            ></span>
          </div>

          <!-- Hue -->
          <div class="p-inputcolor-slider" (pointerdown)="startDrag('hue', $event)">
            <span class="p-inputcolor-slider-track p-inputcolor-hue-track"></span>
            <span
              class="p-inputcolor-slider-handle"
              role="slider"
              tabindex="0"
              aria-label="hue"
              aria-valuemin="0"
              aria-valuemax="360"
              [attr.aria-valuenow]="round(hsva().h)"
              [style.--px-slider-handle-background]="hueCss()"
              [style.left.%]="(hsva().h / 360) * 100"
              (keydown)="sliderKey('hue', $event)"
            ></span>
          </div>

          <!-- Alpha -->
          @if (showAlpha()) {
            <div class="p-inputcolor-slider" (pointerdown)="startDrag('alpha', $event)">
              <span class="p-inputcolor-transparency-grid"></span>
              <span class="p-inputcolor-slider-track" [style.--px-slider-background]="alphaGradient()"></span>
              <span
                class="p-inputcolor-slider-handle"
                role="slider"
                tabindex="0"
                aria-label="alpha"
                aria-valuemin="0"
                aria-valuemax="1"
                [attr.aria-valuenow]="hsva().a"
                [style.--px-slider-handle-background]="rgbCss()"
                [style.left.%]="hsva().a * 100"
                (keydown)="sliderKey('alpha', $event)"
              ></span>
            </div>
          }

          <div class="flex items-center gap-2">
            <input
              pInputText
              type="text"
              aria-label="hex"
              class="flex-1 min-w-0"
              [value]="hexText()"
              (input)="hexText.set($any($event.target).value)"
              (change)="applyHex($any($event.target).value)"
              (keydown.enter)="applyHex($any($event.target).value)"
            />
            @if (showEyeDropper()) {
              <button
                pButton
                type="button"
                severity="secondary"
                [outlined]="true"
                aria-label="Pick a color"
                class="self-stretch p-button-icon-only"
                [disabled]="!eyeDropperSupported"
                (click)="pickFromScreen()"
              >
                <svg class="p-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M13.6 2.4a2 2 0 0 0-2.83 0L9.2 3.97 8.5 3.26 7.44 4.32l.7.7-5.3 5.3a1.5 1.5 0 0 0-.42.82L2.1 13.2l-.6.6 1.06 1.06.6-.6 2.06-.32a1.5 1.5 0 0 0 .82-.42l5.3-5.3.7.7 1.06-1.06-.7-.7 1.57-1.57a2 2 0 0 0 0-2.83ZM5.28 12.9l-1.66.26.26-1.66L9.2 6.18l1.4 1.4-5.32 5.32Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            }
          </div>
        </div>
      </ng-template>
    </p-popover>
  `,
  styleUrl: './input-color.component.scss',
})
export class InputColorComponent implements ControlValueAccessor {
  readonly ariaLabel = input<string>('');
  readonly showAlpha = input(true, { transform: booleanAttribute });
  readonly showEyeDropper = input(true, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Phát khi màu đổi (hex). */
  readonly colorChange = output<string>();

  readonly hsva = signal<Hsva>({ h: 0, s: 0, v: 0, a: 1 });
  readonly hexText = signal<string>('#000000');
  private readonly cvaDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  readonly rgb = computed(() => hsvToRgb(this.hsva()));
  readonly rgbCss = computed(() => {
    const { r, g, b } = this.rgb();
    return `rgb(${r}, ${g}, ${b})`;
  });
  readonly rgbaCss = computed(() => {
    const { r, g, b } = this.rgb();
    const a = this.hsva().a;
    return a < 1 ? `rgba(${r}, ${g}, ${b}, ${a})` : `rgb(${r}, ${g}, ${b})`;
  });
  readonly hueCss = computed(() => {
    const { r, g, b } = hsvToRgb({ h: this.hsva().h, s: 100, v: 100, a: 1 });
    return `rgb(${r}, ${g}, ${b})`;
  });
  readonly areaGradient = computed(
    () => `linear-gradient(to top, black, transparent), linear-gradient(to right, rgb(255, 255, 255), transparent), ${this.hueCss()}`,
  );
  readonly alphaGradient = computed(() => {
    const { r, g, b } = this.rgb();
    return `linear-gradient(to right, rgba(${r}, ${g}, ${b}, 0), rgb(${r}, ${g}, ${b}))`;
  });

  readonly eyeDropperSupported = typeof window !== 'undefined' && 'EyeDropper' in window;

  private readonly op = viewChild<Popover>('op');
  private onChange: (v: string | null) => void = () => {};
  onTouched: () => void = () => {};

  round(n: number): number {
    return Math.round(n);
  }

  toggle(event: Event): void {
    if (this.isDisabled()) return;
    this.op()?.toggle(event);
  }

  syncHexText(): void {
    this.hexText.set(this.toHex());
  }

  // ---- Kéo thả ----
  /** Gỡ listener kéo đang chạy (pointerup / pointercancel / destroy). */
  private stopDrag: (() => void) | null = null;
  private readonly dragCleanup = inject(DestroyRef).onDestroy(() => this.stopDrag?.());

  startDrag(target: DragTarget, event: PointerEvent): void {
    if (event.button !== 0) return;
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const pointerId = event.pointerId;
    const move = (e: PointerEvent) => {
      if (e.pointerId === pointerId) this.updateFromPointer(target, rect, e);
    };
    const end = (e: PointerEvent) => {
      if (e.pointerId === pointerId) this.stopDrag?.();
    };
    this.stopDrag?.();
    this.stopDrag = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      this.stopDrag = null;
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    this.updateFromPointer(target, rect, event);
    // giữ focus trên tay nắm để dùng bàn phím tiếp
    (el.querySelector('[role=slider]') as HTMLElement | null)?.focus();
    event.preventDefault();
  }

  private updateFromPointer(target: DragTarget, rect: DOMRect, e: PointerEvent): void {
    const x = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const y = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    const c = this.hsva();
    if (target === 'area') this.set({ ...c, s: x * 100, v: (1 - y) * 100 });
    else if (target === 'hue') this.set({ ...c, h: x * 360 });
    else this.set({ ...c, a: Math.round(x * 100) / 100 });
  }

  // ---- Bàn phím ----
  areaKey(e: KeyboardEvent): void {
    const step = e.shiftKey ? 10 : 1;
    const c = this.hsva();
    const map: Record<string, Partial<Hsva>> = {
      ArrowLeft: { s: clamp(c.s - step, 0, 100) },
      ArrowRight: { s: clamp(c.s + step, 0, 100) },
      ArrowUp: { v: clamp(c.v + step, 0, 100) },
      ArrowDown: { v: clamp(c.v - step, 0, 100) },
    };
    if (map[e.key]) {
      e.preventDefault();
      this.set({ ...c, ...map[e.key] });
    }
  }

  sliderKey(target: 'hue' | 'alpha', e: KeyboardEvent): void {
    const c = this.hsva();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
    if (!dir && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    if (target === 'hue') {
      const step = e.shiftKey ? 10 : 1;
      const h = e.key === 'Home' ? 0 : e.key === 'End' ? 360 : clamp(c.h + dir * step, 0, 360);
      this.set({ ...c, h });
    } else {
      const step = e.shiftKey ? 0.1 : 0.01;
      const a = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : clamp(Math.round((c.a + dir * step) * 100) / 100, 0, 1);
      this.set({ ...c, a });
    }
  }

  // ---- Hex / EyeDropper ----
  applyHex(text: string): void {
    const parsed = parseHex(text);
    if (!parsed) {
      this.hexText.set(this.toHex());
      return;
    }
    this.set(parsed);
  }

  async pickFromScreen(): Promise<void> {
    if (!this.eyeDropperSupported) return;
    try {
      const result = await new (window as any).EyeDropper().open();
      const parsed = parseHex(result?.sRGBHex ?? '');
      if (parsed) this.set({ ...parsed, a: this.hsva().a });
    } catch {
      /* người dùng huỷ */
    }
  }

  private set(next: Hsva): void {
    this.hsva.set(next);
    const hex = this.toHex();
    this.hexText.set(hex);
    this.onChange(hex);
    this.colorChange.emit(hex);
  }

  private toHex(): string {
    const { r, g, b } = this.rgb();
    const a = this.hsva().a;
    const hex = '#' + [r, g, b].map(toHex2).join('');
    return a < 1 ? hex + toHex2(Math.round(a * 255)) : hex;
  }

  // ---- ControlValueAccessor ----
  writeValue(value: string | null): void {
    const parsed = value ? parseHex(value) : null;
    this.hsva.set(parsed ?? { h: 0, s: 0, v: 0, a: 1 });
    this.hexText.set(this.toHex());
  }
  registerOnChange(fn: (v: string | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}

// ---------- Tiện ích màu ----------
function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function toHex2(n: number): string {
  return clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
}

function hsvToRgb({ h, s, v }: Hsva): { r: number; g: number; b: number } {
  const sat = s / 100;
  const val = v / 100;
  const k = (n: number) => (n + h / 60) % 6;
  const f = (n: number) => val - val * sat * Math.max(0, Math.min(k(n), 4 - k(n), 1));
  return { r: Math.round(f(5) * 255), g: Math.round(f(3) * 255), b: Math.round(f(1) * 255) };
}

function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max ? (d / max) * 100 : 0, v: max * 100 };
}

function parseHex(text: string): Hsva | null {
  let t = (text || '').trim().replace(/^#/, '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t)) return null;
  if (t.length <= 4) t = t.split('').map((c) => c + c).join('');
  const r = parseInt(t.slice(0, 2), 16);
  const g = parseInt(t.slice(2, 4), 16);
  const b = parseInt(t.slice(4, 6), 16);
  const a = t.length === 8 ? Math.round((parseInt(t.slice(6, 8), 16) / 255) * 100) / 100 : 1;
  return { ...rgbToHsv(r, g, b), a };
}
