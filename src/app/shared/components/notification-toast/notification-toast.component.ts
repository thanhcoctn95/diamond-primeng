import {
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  Input,
  NgZone,
  TemplateRef,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  signal, ChangeDetectionStrategy } from '@angular/core';
import { NgStyle, NgTemplateOutlet } from '@angular/common';
import { MessageService, ToastMessageOptions } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

export type NotificationToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'center';

/** Chế độ hiển thị: 'stack' = xếp chồng thu gọn (hover để xòe), 'expanded' = luôn xòe */
export type NotificationToastMode = 'stack' | 'expanded';

interface ToastEntry {
  uid: number;
  message: ToastMessageOptions;
  height: number;
  mounted: boolean;
  removed: boolean;
  /** Giá trị đóng băng khi đang chạy hiệu ứng rời */
  frozenIndex?: number;
  frozenOffset?: number;
  remaining: number;
  startedAt: number;
  timer?: ReturnType<typeof setTimeout>;
}

const VISIBLE_TOASTS = 3;
const SEVERITY_ICON: Record<string, string> = {
  info: 'pi pi-info-circle',
  success: 'pi pi-check',
  warn: 'pi pi-exclamation-triangle',
  error: 'pi pi-times-circle',
  secondary: 'pi pi-info-circle',
  contrast: 'pi pi-info-circle',
};

let uidSeq = 0;

/**
 * Notification Toast - toast hệ thống (tự render, không dùng p-toast), nhận message từ MessageService.
 * Hành vi lấy theo Diamond / PrimeNG 22: mặc định xếp chồng (stack) 3 toast, toast phía sau nhỏ dần
 * và lệch 8px; hover vào để xòe ra; mode="expanded" luôn xòe. Vào: trượt xuống + hiện dần; ra: trượt lên + mờ.
 *
 * Usage (giữ nguyên như cũ):
 *   <app-notification-toast />
 *
 * Mở rộng:
 *   <app-notification-toast key="action" mode="expanded" position="top-right" [messageTemplate]="tpl" />
 *   <ng-template #tpl let-message> ... </ng-template>
 *
 * - `key`: chỉ nhận message có cùng key (MessageService.add({ key, ... })).
 * - `messageTemplate`: template nội dung tùy biến (context: $implicit = message, close = hàm đóng).
 * - Message không có severity hiển thị kiểu "normal" (nền surface, không icon) như Diamond.
 * - `width`: chiều rộng (mặc định 18.75rem như Diamond; null = token --p-toast-width).
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-notification-toast',
  standalone: true,
  imports: [NgTemplateOutlet, NgStyle, ToastModule],
  encapsulation: ViewEncapsulation.None,
  host: { '[style.--p-toast-width]': 'width' },
  template: `
    <!-- p-toast ẩn chỉ để PrimeNG nạp design token --p-toast-* (sáng/tối) cho toast tự render bên dưới -->
    <p-toast key="__app-toast-token-loader__" styleClass="hidden!" />
    @if (entries().length) {
      <div
        class="app-toast p-component"
        role="region"
        aria-label="Notifications"
        [attr.data-position]="position"
        [attr.data-mode]="mode"
        [class]="'app-toast app-toast-' + position + (styleClass ? ' ' + styleClass : '')"
        [ngStyle]="breakpointStyle()"
        [style.z-index]="baseZIndex || 1102"
        [style.--px-front-toast-height.px]="frontHeight()"
        (mouseenter)="setHovered(true)"
        (mouseleave)="setHovered(false)"
      >
        @for (e of entries(); track e.uid) {
          <div

            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            class="app-toast-message"
            [attr.data-uid]="e.uid"
            [class]="'app-toast-message app-toast-message-' + severityOf(e.message) + (e.message.styleClass ? ' ' + e.message.styleClass : '')"
            [attr.data-front]="indexOf(e) === 0 ? '' : null"
            [attr.data-mounted]="e.mounted ? '' : null"
            [attr.data-removed]="e.removed ? '' : null"
            [attr.data-visible]="indexOf(e) < visibleCount ? '' : null"
            [attr.data-expanded]="expanded() ? '' : null"
            [style.--px-initial-height.px]="e.height || null"
            [style.--px-toast-index]="indexOf(e)"
            [style.--px-toast-offset.px]="offsetOf(e)"
            [style.z-index]="entries().length - indexOf(e)"
          >
            <div class="app-toast-message-content" [class]="'app-toast-message-content ' + (e.message.contentStyleClass || '')">
              @if (messageTemplate) {
                <ng-container *ngTemplateOutlet="messageTemplate; context: { $implicit: e.message, close: closeFn(e) }" />
              } @else {
                @if (iconOf(e.message); as icon) {
                  <i class="app-toast-message-icon" [class]="'app-toast-message-icon ' + icon" aria-hidden="true"></i>
                }
                <div class="app-toast-message-text">
                  @if (e.message.summary) {
                    <div class="app-toast-summary">{{ e.message.summary }}</div>
                  }
                  @if (e.message.detail) {
                    <div class="app-toast-detail">{{ e.message.detail }}</div>
                  }
                </div>
              }
              <div>
                @if (e.message.closable !== false) {
                  <button type="button" class="app-toast-close-button" aria-label="Close" (click)="remove(e)">
                    <i class="pi pi-times app-toast-close-icon" [class]="'app-toast-close-icon ' + (e.message.closeIcon || 'pi pi-times')"></i>
                  </button>
                }
              </div>
            </div>
          </div>
        }
      </div>
    }
  `,
  styles: `
    .app-toast {
      position: fixed;
      width: var(--p-toast-width);
      --px-gap: 8px;
      --px-raise-factor: 1;
      white-space: pre-line;
      word-break: break-word;
    }
    .app-toast-top-right { top: 20px; right: 20px; }
    .app-toast-top-left { top: 20px; left: 20px; }
    .app-toast-top-center { top: 20px; left: 50%; transform: translateX(-50%); }
    .app-toast-bottom-right { bottom: 20px; right: 20px; --px-raise-factor: -1; }
    .app-toast-bottom-left { bottom: 20px; left: 20px; --px-raise-factor: -1; }
    .app-toast-bottom-center { bottom: 20px; left: 50%; transform: translateX(-50%); --px-raise-factor: -1; }
    .app-toast-center { top: 50%; left: 50%; transform: translate(-50%, -50%); }

    .app-toast-message {
      --px-offset-y: calc((var(--px-toast-offset) + var(--px-toast-index) * var(--px-gap)) * var(--px-raise-factor));
      position: absolute;
      left: 0;
      width: 100%;
      outline: none;
      opacity: 0;
      transform: translateY(calc(100% * var(--px-raise-factor) * -1));
      transition: transform var(--p-toast-transition-duration, .2s), opacity var(--p-toast-transition-duration, .2s),
        height var(--p-toast-transition-duration, .2s);
      border-width: var(--p-toast-border-width);
      border-style: solid;
      border-radius: var(--p-toast-border-radius);
      backdrop-filter: blur(10px);
      box-sizing: border-box;
    }
    .app-toast[data-position^='top'] .app-toast-message, .app-toast-center .app-toast-message { top: 0; }
    .app-toast[data-position^='bottom'] .app-toast-message { bottom: 0; }
    .app-toast-message[data-mounted] { opacity: 1; transform: translateY(0); }
    /* Thu gọn: toast phía sau có chiều cao bằng toast trước, lệch 8px và nhỏ đi 5% mỗi bậc */
    .app-toast-message[data-mounted]:not([data-expanded]):not([data-front]) {
      overflow: hidden;
      height: var(--px-front-toast-height);
      transform: translateY(calc(var(--px-raise-factor) * var(--px-toast-index) * var(--px-gap)))
        scale(calc(var(--px-toast-index) * -0.05 + 1));
    }
    .app-toast-message[data-mounted][data-expanded] {
      height: var(--px-initial-height);
      transform: translateY(var(--px-offset-y));
    }
    /* Lấp khoảng hở giữa các toast khi xòe để hover không bị ngắt */
    .app-toast-message[data-expanded]::after {
      content: '';
      position: absolute;
      left: 0;
      width: 100%;
      bottom: 100%;
      height: calc(var(--px-gap) + 1px);
    }
    .app-toast-message:not([data-visible]) { opacity: 0 !important; pointer-events: none; }
    .app-toast-message[data-removed][data-front] {
      opacity: 0;
      transform: translateY(calc(var(--px-raise-factor) * -100%));
    }
    .app-toast-message[data-removed]:not([data-front])[data-expanded] {
      opacity: 0;
      transform: translateY(calc(var(--px-offset-y) + var(--px-raise-factor) * -100%));
    }
    .app-toast-message[data-removed]:not([data-front]):not([data-expanded]) {
      opacity: 0;
      transform: translateY(calc(var(--px-raise-factor) * -40%));
      transition: transform 500ms, opacity 200ms;
    }

    .app-toast-message-content {
      display: flex;
      align-items: flex-start;
      padding: var(--p-toast-content-padding);
      gap: var(--p-toast-content-gap);
      min-height: 0;
      overflow: hidden;
    }
    .app-toast-message-icon {
      flex-shrink: 0;
      font-size: var(--p-toast-icon-size);
      width: var(--p-toast-icon-size);
      height: var(--p-toast-icon-size);
      margin-top: 1px;
    }
    .app-toast-message-text {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      gap: var(--p-toast-text-gap);
    }
    .app-toast-summary { font-weight: var(--p-toast-summary-font-weight); font-size: var(--p-toast-summary-font-size); }
    .app-toast-detail { font-weight: var(--p-toast-detail-font-weight); font-size: var(--p-toast-detail-font-size); }
    .app-toast-close-button {
      position: absolute;
      top: 0.25rem;
      right: 0.25rem;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: pointer;
      border: 0;
      padding: 0;
      background: transparent;
      color: inherit;
      width: var(--p-toast-close-button-width);
      height: var(--p-toast-close-button-height);
      border-radius: var(--p-toast-close-button-border-radius);
      outline-color: transparent;
      transition: background var(--p-toast-transition-duration), color var(--p-toast-transition-duration),
        outline-color var(--p-toast-transition-duration);
    }
    .app-toast-close-button:focus-visible {
      outline: var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);
      outline-offset: var(--p-focus-ring-offset);
    }
    .app-toast-close-icon { font-size: var(--p-toast-close-icon-size); }

    .app-toast-message-normal {
      background: var(--p-content-background);
      border-color: var(--p-content-border-color);
      color: var(--p-text-color);
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    }
    .app-toast-message-normal .app-toast-detail { color: var(--p-text-muted-color); }
    .app-toast-message-normal .app-toast-close-button:hover { background: var(--p-content-hover-background); }
    .app-toast-message-info { background: var(--p-toast-info-background); border-color: var(--p-toast-info-border-color); color: var(--p-toast-info-color); box-shadow: var(--p-toast-info-shadow); }
    .app-toast-message-info .app-toast-detail { color: var(--p-toast-info-detail-color); }
    .app-toast-message-info .app-toast-close-button:hover { background: var(--p-toast-info-close-button-hover-background); }
    .app-toast-message-success { background: var(--p-toast-success-background); border-color: var(--p-toast-success-border-color); color: var(--p-toast-success-color); box-shadow: var(--p-toast-success-shadow); }
    .app-toast-message-success .app-toast-detail { color: var(--p-toast-success-detail-color); }
    .app-toast-message-success .app-toast-close-button:hover { background: var(--p-toast-success-close-button-hover-background); }
    .app-toast-message-warn { background: var(--p-toast-warn-background); border-color: var(--p-toast-warn-border-color); color: var(--p-toast-warn-color); box-shadow: var(--p-toast-warn-shadow); }
    .app-toast-message-warn .app-toast-detail { color: var(--p-toast-warn-detail-color); }
    .app-toast-message-warn .app-toast-close-button:hover { background: var(--p-toast-warn-close-button-hover-background); }
    .app-toast-message-error { background: var(--p-toast-error-background); border-color: var(--p-toast-error-border-color); color: var(--p-toast-error-color); box-shadow: var(--p-toast-error-shadow); }
    .app-toast-message-error .app-toast-detail { color: var(--p-toast-error-detail-color); }
    .app-toast-message-error .app-toast-close-button:hover { background: var(--p-toast-error-close-button-hover-background); }
    .app-toast-message-secondary { background: var(--p-toast-secondary-background); border-color: var(--p-toast-secondary-border-color); color: var(--p-toast-secondary-color); box-shadow: var(--p-toast-secondary-shadow); }
    .app-toast-message-secondary .app-toast-detail { color: var(--p-toast-secondary-detail-color); }
    .app-toast-message-secondary .app-toast-close-button:hover { background: var(--p-toast-secondary-close-button-hover-background); }
    .app-toast-message-contrast { background: var(--p-toast-contrast-background); border-color: var(--p-toast-contrast-border-color); color: var(--p-toast-contrast-color); box-shadow: var(--p-toast-contrast-shadow); }
    .app-toast-message-contrast .app-toast-detail { color: var(--p-toast-contrast-detail-color); }
    .app-toast-message-contrast .app-toast-close-button:hover { background: var(--p-toast-contrast-close-button-hover-background); }
  `,
})
export class NotificationToastComponent {
  private readonly messageService = inject(MessageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly zone = inject(NgZone);

  @Input() key: string | undefined;
  @Input() position: NotificationToastPosition = 'top-right';
  @Input() mode: NotificationToastMode = 'stack';
  @Input() life = 3000;
  @Input() styleClass: string | undefined;
  @Input() baseZIndex = 0;
  @Input() preventOpenDuplicates = false;
  /** Style theo breakpoint, vd. { '920px': { width: '100%', right: '0', left: '0' } } */
  @Input() set breakpoints(v: { [key: string]: any } | undefined) {
    this._breakpoints.set(v);
  }
  /** Chiều rộng toast (CSS). Mặc định 18.75rem giống Diamond; null = token PrimeNG (25rem) */
  @Input() width: string | null = '18.75rem';
  /** Template nội dung message, context: { $implicit: message, close: () => void } */
  @Input() messageTemplate: TemplateRef<{ $implicit: ToastMessageOptions; close: () => void }> | null = null;

  readonly visibleCount = VISIBLE_TOASTS;
  readonly entries = signal<ToastEntry[]>([]);
  private readonly hovered = signal(false);
  private readonly _breakpoints = signal<{ [key: string]: any } | undefined>(undefined);
  private readonly viewportWidth = signal(typeof window !== 'undefined' ? window.innerWidth : 0);

  /** Toast còn sống (chưa rời), mới nhất trước */
  private readonly alive = computed(() =>
    this.entries()
      .filter((e) => !e.removed)
      .sort((a, b) => b.uid - a.uid),
  );

  readonly expanded = computed(() => this.mode === 'expanded' || this.hovered());
  readonly frontHeight = computed(() => this.alive()[0]?.height ?? 0);
  readonly breakpointStyle = computed(() => {
    const bps = this._breakpoints();
    if (!bps) return null;
    const w = this.viewportWidth();
    const match = Object.keys(bps)
      .map((k) => ({ k, px: parseFloat(k) }))
      .filter((b) => w <= b.px)
      .sort((a, b) => a.px - b.px)[0];
    return match ? bps[match.k] : null;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    const sub = this.messageService.messageObserver.subscribe((m) => {
      const list = Array.isArray(m) ? m : [m];
      list.filter((msg) => msg && msg.key === this.key).forEach((msg) => this.add(msg));
    });
    const clearSub = this.messageService.clearObserver.subscribe((key) => {
      if (key == null || key === this.key) this.entries().forEach((e) => this.remove(e));
    });
    const onResize = () => this.viewportWidth.set(window.innerWidth);
    window.addEventListener('resize', onResize);
    destroyRef.onDestroy(() => {
      sub.unsubscribe();
      clearSub.unsubscribe();
      window.removeEventListener('resize', onResize);
      this.entries().forEach((e) => clearTimeout(e.timer));
    });
  }

  severityOf(m: ToastMessageOptions): string {
    return m.severity && SEVERITY_ICON[m.severity] ? m.severity : 'normal';
  }

  iconOf(m: ToastMessageOptions): string | null {
    if (m.icon) return m.icon;
    return SEVERITY_ICON[this.severityOf(m)] ?? null;
  }

  indexOf(e: ToastEntry): number {
    if (e.removed) return e.frozenIndex ?? 0;
    return this.alive().indexOf(e);
  }

  offsetOf(e: ToastEntry): number {
    if (e.removed) return e.frozenOffset ?? 0;
    const alive = this.alive();
    let sum = 0;
    for (const a of alive) {
      if (a === e) break;
      sum += a.height;
    }
    return sum;
  }

  closeFn(e: ToastEntry): () => void {
    return () => this.remove(e);
  }

  setHovered(v: boolean): void {
    if (this.mode === 'stack') this.hovered.set(v);
    // Tạm dừng đếm giờ khi rê chuột vào (giống Diamond / sonner)
    this.entries().forEach((e) => (v ? this.pause(e) : this.resume(e)));
  }

  private add(message: ToastMessageOptions): void {
    if (this.preventOpenDuplicates && this.alive().some((e) => this.same(e.message, message))) return;
    const entry: ToastEntry = {
      uid: ++uidSeq,
      message,
      height: 0,
      mounted: false,
      removed: false,
      remaining: message.sticky ? Infinity : (message.life ?? this.life),
      startedAt: 0,
    };
    this.entries.update((l) => [...l, entry]);
    afterNextRender(
      () => {
        const el = this.host.nativeElement.querySelector<HTMLElement>(`[data-uid="${entry.uid}"]`);
        entry.height = el?.offsetHeight ?? 0;
        // khung hình kế tiếp mới gắn data-mounted để chạy transition vào
        requestAnimationFrame(() => {
          entry.mounted = true;
          this.touch();
        });
        this.touch();
        if (!this.hovered()) this.resume(entry);
      },
      { injector: this.injector },
    );
  }

  remove(e: ToastEntry): void {
    if (e.removed) return;
    clearTimeout(e.timer);
    e.frozenIndex = this.indexOf(e);
    e.frozenOffset = this.offsetOf(e);
    e.removed = true;
    const collapsedBack = !this.expanded() && e.frozenIndex > 0;
    this.touch();
    setTimeout(
      () => this.zone.run(() => this.entries.update((l) => l.filter((x) => x !== e))),
      collapsedBack ? 500 : 200,
    );
  }

  private pause(e: ToastEntry): void {
    if (!e.timer) return;
    clearTimeout(e.timer);
    e.timer = undefined;
    e.remaining -= Date.now() - e.startedAt;
  }

  private resume(e: ToastEntry): void {
    if (e.removed || e.timer || !isFinite(e.remaining)) return;
    e.startedAt = Date.now();
    e.timer = setTimeout(() => this.zone.run(() => this.remove(e)), Math.max(0, e.remaining));
  }

  private same(a: ToastMessageOptions, b: ToastMessageOptions): boolean {
    return a.summary === b.summary && a.detail === b.detail && a.severity === b.severity;
  }

  /** Báo signal thay đổi sau khi mutate entry */
  private touch(): void {
    this.entries.update((l) => [...l]);
  }
}

/** Helper: tạo message kiểu "normal" (không severity) */
export function normalToast(message: ToastMessageOptions): ToastMessageOptions {
  return { ...message, severity: undefined };
}
