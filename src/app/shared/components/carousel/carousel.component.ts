import {
  Component,
  ContentChild,
  DestroyRef,
  ElementRef,
  Input,
  NgZone,
  TemplateRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * Carousel - dải trượt dùng scroll-snap gốc của trình duyệt (kiểu PrimeNG 22 / Diamond).
 *
 * Usage:
 * <app-carousel #car [items]="tracks" [slidesPerPage]="2.45" [gap]="20" class="max-w-sm mx-auto">
 *   <div carouselHeader class="flex justify-between mb-4">
 *     <button pButton icon="pi pi-chevron-left" [disabled]="!car.canPrev()" (click)="car.prev()"></button>
 *     <button pButton icon="pi pi-chevron-right" [disabled]="!car.canNext()" (click)="car.next()"></button>
 *   </div>
 *   <ng-template #item let-track let-i="index"> ... </ng-template>
 * </app-carousel>
 *
 * - Nút trước/sau cuộn 1 item (mượt); tự khóa ở đầu/cuối (canPrev/canNext).
 * - `autoplayInterval` (ms) > 0: tự chạy, dừng khi hover/focus; `circular` cho phép quay về đầu.
 * - `showIndicators`: hiện chấm trang bên dưới.
 * - Bàn phím: khi focus vào dải, ← / → chuyển item, Home / End về đầu / cuối.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-carousel',
  standalone: true,
  imports: [NgTemplateOutlet],
  host: {
    class: 'app-carousel',
    role: 'region',
    'aria-roledescription': 'carousel',
    '[attr.aria-label]': 'ariaLabel',
    '[attr.data-page]': 'page()',
    '(mouseenter)': 'paused.set(true)',
    '(mouseleave)': 'paused.set(false)',
    '(focusin)': 'paused.set(true)',
    '(focusout)': 'paused.set(false)',
  },
  template: `
    <ng-content select="[carouselHeader]" />
    <div
      #content
      class="app-carousel-content"
      tabindex="0"
      aria-live="polite"
      [style.--app-carousel-slides]="slidesPerPage"
      [style.--app-carousel-gap.px]="gap"
      (scroll)="sync()"
      (keydown)="onKeydown($event)"
    >
      @for (item of items; track $index; let i = $index) {
        <div
          class="app-carousel-item"
          role="group"
          aria-roledescription="slide"
          [attr.aria-label]="i + 1 + ' / ' + items.length"
          [attr.data-inview]="inView()[i] ? '' : null"
        >
          @if (itemTemplate) {
            <ng-container *ngTemplateOutlet="itemTemplate; context: { $implicit: item, index: i }" />
          }
        </div>
      }
    </div>
    @if (showIndicators && pageCount() > 1) {
      <ul class="app-carousel-indicators">
        @for (p of pages(); track p) {
          <li>
            <button
              type="button"
              class="app-carousel-indicator"
              [class.app-carousel-indicator-active]="p === page()"
              [attr.aria-label]="'Page ' + (p + 1)"
              [attr.aria-current]="p === page() ? 'true' : null"
              (click)="goTo(p)"
            ></button>
          </li>
        }
      </ul>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; }
    .app-carousel-content {
      display: flex;
      flex-direction: row;
      gap: var(--app-carousel-gap);
      overflow-x: scroll;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      position: relative;
      outline: none;
    }
    .app-carousel-content::-webkit-scrollbar { display: none; }
    .app-carousel-content:focus-visible {
      outline: var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);
      outline-offset: var(--p-focus-ring-offset);
    }
    .app-carousel-item {
      flex: 0 0 calc(100% / var(--app-carousel-slides) - var(--app-carousel-gap) * (var(--app-carousel-slides) - 1) / var(--app-carousel-slides));
      min-width: 0;
      position: relative;
      scroll-snap-align: start;
    }
    .app-carousel-indicators {
      display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; padding: 1rem; margin: 0; list-style: none;
    }
    .app-carousel-indicator {
      width: 2rem; height: 0.5rem; border: 0; border-radius: var(--p-content-border-radius); cursor: pointer;
      background: var(--p-surface-200); transition: background-color var(--p-transition-duration, .2s);
    }
    .app-carousel-indicator:hover { background: var(--p-surface-300); }
    .app-carousel-indicator-active, .app-carousel-indicator-active:hover { background: var(--p-primary-color); }
    :host-context(.app-dark) .app-carousel-indicator { background: var(--p-surface-700); }
    :host-context(.app-dark) .app-carousel-indicator-active { background: var(--p-primary-color); }
  `,
})
export class CarouselComponent<T = unknown> {
  @Input() items: T[] = [];
  /** Số item hiển thị trên một khung (có thể lẻ, vd. 2.45) */
  @Input() slidesPerPage = 1;
  /** Khoảng cách giữa các item (px) */
  @Input() gap = 0;
  @Input() autoplayInterval = 0;
  @Input() circular = false;
  @Input() showIndicators = false;
  @Input() ariaLabel: string | undefined;

  @ContentChild('item') itemTemplate: TemplateRef<{ $implicit: T; index: number }> | null = null;

  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');
  private readonly zone = inject(NgZone);

  readonly page = signal(0);
  readonly canPrev = signal(false);
  readonly canNext = signal(false);
  readonly inView = signal<boolean[]>([]);
  readonly paused = signal(false);
  readonly pageCount = computed(() => Math.max(1, this.items.length - Math.floor(this.slidesPerPage) + 1));
  readonly pages = computed(() => Array.from({ length: this.pageCount() }, (_, i) => i));

  constructor() {
    const destroyRef = inject(DestroyRef);
    let timer: ReturnType<typeof setInterval> | undefined;
    afterNextRender(() => {
      this.sync();
      if (this.autoplayInterval > 0) {
        // chạy ngoài Angular zone để không kích hoạt change detection liên tục
        timer = this.zone.runOutsideAngular(() =>
          setInterval(() => {
            if (this.paused()) return;
            this.zone.run(() => (this.canNext() ? this.next() : this.circular && this.goTo(0)));
          }, this.autoplayInterval),
        );
      }
    });
    destroyRef.onDestroy(() => clearInterval(timer));
  }

  /** Khoảng cuộn của 1 item (độ rộng item + gap) */
  private step(): number {
    const el = this.content().nativeElement;
    const first = el.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + this.gap : el.clientWidth;
  }

  prev(): void {
    this.goTo(this.page() - 1);
  }

  next(): void {
    this.goTo(this.page() + 1);
  }

  goTo(page: number): void {
    const el = this.content().nativeElement;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(0, Math.min(max, page * this.step()));
    el.scrollTo({ left: target, behavior: 'smooth' });
  }

  onKeydown(e: KeyboardEvent): void {
    const map: Record<string, () => void> = {
      ArrowLeft: () => this.prev(),
      ArrowRight: () => this.next(),
      Home: () => this.goTo(0),
      End: () => this.goTo(this.pageCount() - 1),
    };
    const fn = map[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  }

  /** Cập nhật trang hiện tại, trạng thái nút và item đang nằm trọn trong khung */
  sync(): void {
    const el = this.content().nativeElement;
    const max = el.scrollWidth - el.clientWidth;
    const left = el.scrollLeft;
    const step = this.step();
    this.page.set(left >= max - 2 ? this.pageCount() - 1 : Math.round(left / step));
    this.canPrev.set(left > 2);
    this.canNext.set(left < max - 2);
    const view = el.getBoundingClientRect();
    this.inView.set(
      Array.from(el.children).map((c) => {
        const r = c.getBoundingClientRect();
        return r.left >= view.left - 1 && r.right <= view.right + 1;
      }),
    );
  }
}
