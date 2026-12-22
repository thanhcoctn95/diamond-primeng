import {
  AfterViewInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  NgZone,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';

export type ScrollAreaVariant = 'auto' | 'hover' | 'scroll' | 'always' | 'hidden';
type Axis = 'x' | 'y';

interface AxisState {
  /** Có nội dung tràn theo trục này không */
  overflow: boolean;
  /** Kích thước thumb (px) */
  size: number;
  /** Vị trí thumb (px) */
  offset: number;
  before: boolean;
  after: boolean;
}

const EMPTY: AxisState = { overflow: false, size: 0, offset: 0, before: false, after: false };
const MIN_HANDLE = 16;
const SCROLLING_DELAY = 500;

/**
 * ScrollArea — vùng cuộn với thanh cuộn tuỳ biến (thumb mảnh, hiện/ẩn mờ dần 0.2s),
 * kéo thumb, bấm vào rãnh để nhảy, hỗ trợ dọc + ngang, cuộn bằng bàn phím (viewport focus được).
 *
 * Usage:
 * <app-scroll-area class="h-72" [mask]="true" contentClass="space-y-2">...</app-scroll-area>
 *
 * `variant`: auto (hiện khi hover hoặc đang cuộn) | hover | scroll | always | hidden.
 * `mask`: làm mờ mép theo hướng còn nội dung để cuộn.
 * Phần tử `p-scrolltop` hoặc có thuộc tính `scrollAreaViewport` được chiếu thẳng vào viewport
 * (để `p-scrolltop target="parent"` lắng nghe đúng phần tử cuộn).
 */
@Component({
  selector: 'app-scroll-area',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'p-scrollarea',
    '[class.p-scrollarea-mask]': 'mask()',
    '[attr.data-variant]': 'variant()',
    '[style.--sa-corner-width.px]': 'x().overflow && y().overflow ? cornerSize() : 0',
    '[style.--sa-corner-height.px]': 'x().overflow && y().overflow ? cornerSize() : 0',
    '(pointerenter)': 'hovering.set(true)',
    '(pointerleave)': 'hovering.set(false)',
  },
  template: `
    <div
      #viewport
      class="p-scrollarea-viewport"
      tabindex="0"
      [attr.aria-label]="ariaLabel()"
      [attr.role]="ariaLabel() ? 'region' : null"
      [attr.data-scroll-y-before]="y().before ? '' : null"
      [attr.data-scroll-y-after]="y().after ? '' : null"
      [attr.data-scroll-x-before]="x().before ? '' : null"
      [attr.data-scroll-x-after]="x().after ? '' : null"
    >
      <div #content class="p-scrollarea-content {{ contentClass() }}">
        <ng-content />
      </div>
      <ng-content select="p-scrolltop, p-scrollTop, p-scroll-top, [scrollAreaViewport]" />
    </div>

    @if (y().overflow) {
      <div
        class="p-scrollarea-scrollbar"
        data-orientation="vertical"
        aria-hidden="true"
        [attr.data-hovering]="hovering() ? '' : null"
        [attr.data-scrolling]="scrolling() ? '' : null"
        (pointerdown)="onTrackDown($event, 'y')"
      >
        <div
          class="p-scrollarea-handle"
          data-orientation="vertical"
          [style.height.px]="y().size"
          [style.transform]="'translate3d(0,' + y().offset + 'px,0)'"
          (pointerdown)="onHandleDown($event, 'y')"
        ></div>
      </div>
    }
    @if (x().overflow) {
      <div
        class="p-scrollarea-scrollbar"
        data-orientation="horizontal"
        aria-hidden="true"
        [attr.data-hovering]="hovering() ? '' : null"
        [attr.data-scrolling]="scrolling() ? '' : null"
        (pointerdown)="onTrackDown($event, 'x')"
      >
        <div
          class="p-scrollarea-handle"
          data-orientation="horizontal"
          [style.width.px]="x().size"
          [style.transform]="'translate3d(' + x().offset + 'px,0,0)'"
          (pointerdown)="onHandleDown($event, 'x')"
        ></div>
      </div>
    }
    @if (x().overflow && y().overflow) {
      <div class="p-scrollarea-corner"></div>
    }
  `,
  styles: `
    .p-scrollarea {
      --sa-fade: 40px;
      --sa-bar-size: 0.25rem;
      --sa-bar-margin: 0.25rem;
      --sa-duration: var(--p-transition-duration, 0.2s);
      position: relative;
      display: block;
      overflow: hidden;
      background: var(--p-content-background);
      border: 1px solid var(--p-content-border-color);
      border-radius: var(--p-content-border-radius);
    }
    .p-scrollarea:has(> .p-scrollarea-viewport:focus-visible) {
      box-shadow: var(--p-focus-ring-shadow);
      outline: var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);
      outline-offset: var(--p-focus-ring-offset);
    }
    .p-scrollarea-viewport {
      display: block;
      width: 100%;
      height: 100%;
      max-height: inherit;
      overflow: scroll;
      scrollbar-width: none;
      outline: none;
      padding: 1.125rem;
    }
    .p-scrollarea-viewport::-webkit-scrollbar {
      display: none;
    }
    .p-scrollarea-content {
      display: block;
      min-height: fit-content;
    }
    .p-scrollarea-mask .p-scrollarea-viewport[data-scroll-y-after] {
      mask-image: linear-gradient(to bottom, black, black calc(100% - var(--sa-fade)), transparent);
    }
    .p-scrollarea-mask .p-scrollarea-viewport[data-scroll-y-before] {
      mask-image: linear-gradient(to bottom, transparent, black var(--sa-fade), black);
    }
    .p-scrollarea-mask .p-scrollarea-viewport[data-scroll-y-before][data-scroll-y-after] {
      mask-image: linear-gradient(to bottom, transparent, black var(--sa-fade), black calc(100% - var(--sa-fade)), transparent);
    }
    .p-scrollarea-mask .p-scrollarea-viewport[data-scroll-x-after] {
      mask-image: linear-gradient(to right, black, black calc(100% - var(--sa-fade)), transparent);
    }
    .p-scrollarea-mask .p-scrollarea-viewport[data-scroll-x-before] {
      mask-image: linear-gradient(to right, transparent, black var(--sa-fade), black);
    }
    .p-scrollarea-mask .p-scrollarea-viewport[data-scroll-x-before][data-scroll-x-after] {
      mask-image: linear-gradient(to right, transparent, black var(--sa-fade), black calc(100% - var(--sa-fade)), transparent);
    }
    .p-scrollarea-scrollbar {
      position: absolute;
      display: block;
      margin: var(--sa-bar-margin);
      background: transparent;
      border-radius: var(--p-content-border-radius);
      z-index: 50;
      user-select: none;
      touch-action: none;
      transition: opacity var(--sa-duration) ease;
    }
    /* Vùng bắt chuột rộng hơn thumb */
    .p-scrollarea-scrollbar::before {
      content: '';
      position: absolute;
      inset: 0;
    }
    .p-scrollarea-scrollbar[data-orientation='vertical'] {
      top: 0;
      bottom: var(--sa-corner-height, 0px);
      inset-inline-end: 0;
      width: var(--sa-bar-size);
    }
    .p-scrollarea-scrollbar[data-orientation='vertical']::before {
      width: 1.25rem;
      left: 50%;
      transform: translateX(-50%);
    }
    .p-scrollarea-scrollbar[data-orientation='horizontal'] {
      left: 0;
      right: var(--sa-corner-width, 0px);
      bottom: 0;
      height: var(--sa-bar-size);
    }
    .p-scrollarea-scrollbar[data-orientation='horizontal']::before {
      height: 1.25rem;
      top: 50%;
      transform: translateY(-50%);
    }
    .p-scrollarea[data-variant='auto'] .p-scrollarea-scrollbar,
    .p-scrollarea[data-variant='hover'] .p-scrollarea-scrollbar,
    .p-scrollarea[data-variant='scroll'] .p-scrollarea-scrollbar {
      opacity: 0;
    }
    .p-scrollarea[data-variant='auto'] .p-scrollarea-scrollbar:is([data-hovering], [data-scrolling]),
    .p-scrollarea[data-variant='hover'] .p-scrollarea-scrollbar[data-hovering],
    .p-scrollarea[data-variant='scroll'] .p-scrollarea-scrollbar[data-scrolling] {
      opacity: 1;
    }
    .p-scrollarea[data-variant='hidden'] .p-scrollarea-scrollbar {
      opacity: 0;
      pointer-events: none;
    }
    .p-scrollarea-handle {
      position: relative;
      display: block;
      background: var(--p-content-border-color);
      border-radius: var(--p-content-border-radius);
    }
    .p-scrollarea-handle[data-orientation='vertical'] {
      width: 100%;
    }
    .p-scrollarea-handle[data-orientation='horizontal'] {
      height: 100%;
    }
    .p-scrollarea-corner {
      position: absolute;
      right: 0;
      bottom: 0;
      width: var(--sa-corner-width);
      height: var(--sa-corner-height);
    }
    .p-scrollarea[data-variant='hidden'] .p-scrollarea-corner {
      display: none;
    }
  `,
})
export class ScrollAreaComponent implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  readonly variant = input<ScrollAreaVariant>('auto');
  readonly mask = input(false, { transform: booleanAttribute });
  readonly contentClass = input('');
  readonly ariaLabel = input<string | undefined>(undefined);

  private readonly viewportRef = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly contentRef = viewChild.required<ElementRef<HTMLElement>>('content');

  readonly y = signal<AxisState>(EMPTY);
  readonly x = signal<AxisState>(EMPTY);
  readonly hovering = signal(false);
  readonly scrolling = signal(false);
  /** Kích thước góc khi có cả 2 thanh cuộn (thanh + margin 2 bên) */
  readonly cornerSize = signal(0);

  private scrollTimer?: ReturnType<typeof setTimeout>;
  private drag?: { axis: Axis; start: number; startScroll: number; ratio: number; pointerId: number };

  get viewport(): HTMLElement {
    return this.viewportRef().nativeElement;
  }

  ngAfterViewInit(): void {
    const vp = this.viewport;
    const ro = new ResizeObserver(() => this.zone.run(() => this.measure()));
    ro.observe(vp);
    ro.observe(this.contentRef().nativeElement);
    const onScroll = () =>
      this.zone.run(() => {
        this.measure();
        this.scrolling.set(true);
        clearTimeout(this.scrollTimer);
        this.scrollTimer = setTimeout(() => this.scrolling.set(false), SCROLLING_DELAY);
      });
    vp.addEventListener('scroll', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => {
      ro.disconnect();
      vp.removeEventListener('scroll', onScroll);
      clearTimeout(this.scrollTimer);
    });
    this.measure();
  }

  /** Tính lại kích thước / vị trí thumb theo trạng thái cuộn hiện tại. */
  measure(): void {
    const vp = this.viewport;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const margin = 0.25 * rem;
    const barSize = 0.25 * rem;
    const hasY = vp.scrollHeight - vp.clientHeight > 1;
    const hasX = vp.scrollWidth - vp.clientWidth > 1;
    const corner = hasX && hasY ? barSize + margin * 2 : 0;
    this.cornerSize.set(corner);
    this.y.set(this.axis(hasY, vp.clientHeight, vp.scrollHeight, vp.scrollTop, this.host.nativeElement.clientHeight - corner - margin * 2));
    this.x.set(this.axis(hasX, vp.clientWidth, vp.scrollWidth, Math.abs(vp.scrollLeft), this.host.nativeElement.clientWidth - corner - margin * 2));
  }

  private axis(overflow: boolean, client: number, total: number, pos: number, track: number): AxisState {
    if (!overflow) return EMPTY;
    const size = Math.max(MIN_HANDLE, (track * client) / total);
    const max = total - client;
    const offset = max > 0 ? (pos / max) * (track - size) : 0;
    return { overflow, size, offset, before: pos > 0.5, after: pos < max - 0.5 };
  }

  private trackLength(axis: Axis): number {
    const bar = this.host.nativeElement.querySelector<HTMLElement>(
      `.p-scrollarea-scrollbar[data-orientation='${axis === 'y' ? 'vertical' : 'horizontal'}']`,
    );
    if (!bar) return 0;
    return axis === 'y' ? bar.clientHeight : bar.clientWidth;
  }

  /** Bấm vào rãnh: nhảy để tâm thumb nằm tại điểm bấm. */
  onTrackDown(event: PointerEvent, axis: Axis): void {
    if (event.button !== 0) return;
    const bar = event.currentTarget as HTMLElement;
    const rect = bar.getBoundingClientRect();
    const state = axis === 'y' ? this.y() : this.x();
    const track = this.trackLength(axis);
    const point = axis === 'y' ? event.clientY - rect.top : event.clientX - rect.left;
    const vp = this.viewport;
    const max = axis === 'y' ? vp.scrollHeight - vp.clientHeight : vp.scrollWidth - vp.clientWidth;
    const ratio = Math.min(1, Math.max(0, (point - state.size / 2) / Math.max(1, track - state.size)));
    if (axis === 'y') vp.scrollTop = ratio * max;
    else vp.scrollLeft = ratio * max;
    // Tiếp tục kéo như đang giữ thumb
    this.onHandleDown(event, axis);
  }

  /** Kéo thumb. */
  onHandleDown(event: PointerEvent, axis: Axis): void {
    if (event.button !== 0 || this.drag) return;
    event.preventDefault();
    event.stopPropagation();
    const vp = this.viewport;
    const state = axis === 'y' ? this.y() : this.x();
    const max = axis === 'y' ? vp.scrollHeight - vp.clientHeight : vp.scrollWidth - vp.clientWidth;
    const ratio = max / Math.max(1, this.trackLength(axis) - state.size);
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture?.(event.pointerId);
    this.drag = {
      axis,
      start: axis === 'y' ? event.clientY : event.clientX,
      startScroll: axis === 'y' ? vp.scrollTop : vp.scrollLeft,
      ratio,
      pointerId: event.pointerId,
    };
    const move = (e: PointerEvent) => {
      if (!this.drag || e.pointerId !== this.drag.pointerId) return;
      const delta = (this.drag.axis === 'y' ? e.clientY : e.clientX) - this.drag.start;
      const next = this.drag.startScroll + delta * this.drag.ratio;
      if (this.drag.axis === 'y') vp.scrollTop = next;
      else vp.scrollLeft = next;
    };
    const up = (e: PointerEvent) => {
      if (this.drag && e.pointerId !== this.drag.pointerId) return;
      this.drag = undefined;
      target.releasePointerCapture?.(e.pointerId);
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerup', up);
      target.removeEventListener('pointercancel', up);
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', up);
    target.addEventListener('pointercancel', up);
  }
}
