import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  Output,
  computed,
  signal,
  viewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';

export interface ImageViewerItem {
  src: string;
  alt?: string;
}

/**
 * Image Viewer Component
 *
 * 1) Dialog xem ảnh đơn giản (API cũ, giữ nguyên):
 *    <app-image-viewer [(visible)]="showViewer" [imageUrl]="selectedImageUrl"></app-image-viewer>
 *
 * 2) Gallery (kiểu Diamond / PrimeNG Gallery): thanh công cụ xoay / phóng to / lật / tải về / toàn màn hình,
 *    nút trước/sau và dải thumbnail.
 *    - Nhúng trong trang:
 *      <app-image-viewer [inline]="true" [images]="photos" height="45rem" />
 *    - Overlay toàn màn hình (bật khi `toolbar` = true hoặc có `images`):
 *      <app-image-viewer [(visible)]="open" [imageUrl]="url" [toolbar]="true" />
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-image-viewer',
  standalone: true,
  imports: [CommonModule, DialogModule],
  template: `
    @if (!galleryMode) {
      <p-dialog
        [(visible)]="visible"
        [modal]="true"
        [dismissableMask]="true"
        [closable]="true"
        [showHeader]="false"
        [style]="{ 'max-width': '90vw', 'max-height': '90vh' }"
        (onHide)="onClose()"
      >
        <div class="flex items-center justify-center p-2">
          <img *ngIf="imageUrl" [src]="imageUrl" alt="Preview" class="max-w-full max-h-[80vh] object-contain" />
        </div>
      </p-dialog>
    } @else if (inline) {
      <ng-container *ngTemplateOutlet="gallery" />
    } @else if (visible) {
      <div class="iv-overlay" role="dialog" aria-modal="true" aria-label="Image gallery">
        <ng-container *ngTemplateOutlet="gallery" />
      </div>
    }

    <ng-template #gallery>
      <div
        #root
        class="iv-gallery"
        tabindex="0"
        [class.iv-gallery-inline]="inline && !fullscreen()"
        [class.iv-zoomed]="scale() > 1"
        [style.height]="inline && !fullscreen() ? height : null"
      >
        <div class="iv-backdrop"></div>

        <!-- Header: thanh công cụ -->
        @if (showToolbar) {
          <div class="iv-header">
            <button type="button" class="iv-action" aria-label="Rotate left" (click)="rotate(-90)"><i class="pi pi-replay"></i></button>
            <button type="button" class="iv-action" aria-label="Rotate right" (click)="rotate(90)"><i class="pi pi-refresh"></i></button>
            <button type="button" class="iv-action" aria-label="Zoom in" [disabled]="scale() >= maxScale" (click)="zoomIn()"><i class="pi pi-search-plus"></i></button>
            <button type="button" class="iv-action" aria-label="Zoom out" [disabled]="scale() <= 1" (click)="zoomOut()"><i class="pi pi-search-minus"></i></button>
            <button type="button" class="iv-action" aria-label="Flip horizontally" (click)="flipX.set(flipX() * -1)"><i class="pi pi-arrows-h"></i></button>
            <button type="button" class="iv-action" aria-label="Flip vertically" (click)="flipY.set(flipY() * -1)"><i class="pi pi-arrows-v"></i></button>
            <button type="button" class="iv-action" aria-label="Download" (click)="download()"><i class="pi pi-download"></i></button>
            <button type="button" class="iv-action" aria-label="Toggle full screen" (click)="toggleFullscreen()">
              <i class="pi" [class.pi-window-maximize]="!fullscreen()" [class.pi-window-minimize]="fullscreen()"></i>
            </button>
            @if (!inline) {
              <button type="button" class="iv-action" aria-label="Close" (click)="onClose()"><i class="pi pi-times"></i></button>
            }
          </div>
        }

        <!-- Nội dung ảnh -->
        <div class="iv-content" (click)="onContentClick($event)">
          @if (current(); as item) {
            <img
              class="iv-image"
              [src]="item.src"
              [alt]="item.alt || 'Image'"
              draggable="false"
              [style.transform]="transform()"
              [class.iv-dragging]="dragging()"
              (click)="onImageClick()"
              (pointerdown)="onPointerDown($event)"
              (pointermove)="onPointerMove($event)"
              (pointerup)="onPointerUp($event)"
              (pointercancel)="onPointerUp($event)"
            />
          }
          @if (items().length > 1) {
            <button type="button" class="iv-nav iv-prev" aria-label="Previous image" [attr.inert]="scale() > 1 ? '' : null" (click)="prev()"><i class="pi pi-chevron-left"></i></button>
            <button type="button" class="iv-nav iv-next" aria-label="Next image" [attr.inert]="scale() > 1 ? '' : null" (click)="next()"><i class="pi pi-chevron-right"></i></button>
          }
        </div>

        <!-- Thumbnails -->
        @if (showThumbnails && items().length > 1) {
          <div class="iv-footer" [attr.inert]="scale() > 1 ? '' : null">
            <div #thumbs class="iv-thumbs">
              @for (item of items(); track $index; let i = $index) {
                <button type="button" class="iv-thumb" [class.iv-thumb-active]="i === index()" (click)="select(i)">
                  <img [src]="item.src" [alt]="item.alt || 'Thumbnail'" draggable="false" />
                </button>
              }
            </div>
          </div>
        }
      </div>
    </ng-template>
  `,
  styles: `
    :host { display: block; }
    .iv-overlay { position: fixed; inset: 0; z-index: 1100; display: flex; }
    .iv-overlay .iv-gallery { flex: 1; }
    .iv-gallery {
      position: relative; display: flex; flex-direction: column; overflow: hidden; outline: none;
      color: var(--p-surface-400); user-select: none;
    }
    .iv-gallery:fullscreen { height: 100vh; }
    .iv-backdrop { position: absolute; inset: 0; background: var(--p-surface-950); }
    .iv-header {
      position: relative; z-index: 1; display: flex; justify-content: flex-end; gap: 0.125rem;
      padding: 0.875rem 1.125rem; background: var(--p-surface-950);
    }
    /* Giá trị lấy theo token PrimeNG 22 Gallery của Diamond */
    .iv-action {
      width: 2.625rem; height: 2.625rem; border-radius: 50%; display: flex; align-items: center; justify-content: center;
      border: 0; background: transparent; color: var(--p-surface-400); cursor: pointer;
      transition: background-color .2s ease, color .2s ease;
    }
    .iv-action:hover { background: var(--p-surface-800); color: #fff; }
    .iv-action:disabled { opacity: .6; cursor: default; pointer-events: none; }
    .iv-action .pi { font-size: 1.125rem; }
    .iv-content {
      position: relative; z-index: 1; flex: 1; min-height: 0; overflow: hidden;
      display: flex; align-items: center; justify-content: center;
    }
    .iv-image {
      max-width: 99%; max-height: 99%; object-fit: contain; cursor: zoom-in;
      transition: transform .3s ease, opacity .3s ease;
    }
    .iv-zoomed .iv-image { cursor: zoom-out; touch-action: none; }
    .iv-image.iv-dragging { transition: none; cursor: grabbing; }
    .iv-nav {
      position: absolute; top: 50%; transform: translateY(-50%); z-index: 3; width: 2.625rem; height: 2.625rem; border-radius: 50%;
      display: flex; align-items: center; justify-content: center; border: 0; cursor: pointer;
      background: color-mix(in srgb, var(--p-surface-800), transparent 40%); color: var(--p-surface-400);
      transition: background-color .2s, color .2s, opacity .2s;
    }
    .iv-nav .pi { font-size: 1.125rem; }
    .iv-nav:hover { background: var(--p-surface-800); color: #fff; }
    .iv-prev { left: 0.625rem; }
    .iv-next { right: 0.625rem; }
    .iv-footer {
      position: relative; z-index: 2; background: var(--p-surface-950); padding: 0.25rem 0;
      border-top: 1px solid var(--p-surface-800); transition: transform .2s, opacity .2s;
    }
    /* Đang zoom: ẩn thumbnail + nút điều hướng (giống Diamond data-zoomed) */
    .iv-zoomed .iv-footer { transform: translateY(100%); opacity: 0; pointer-events: none; }
    .iv-zoomed .iv-nav { opacity: 0; pointer-events: none; }
    .iv-thumbs {
      position: relative; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 0.25rem 0;
      scroll-behavior: smooth;
    }
    .iv-thumbs::-webkit-scrollbar { display: none; }
    .iv-thumb {
      flex: 0 0 auto; width: 5.75rem; height: 5.75rem; padding: 0.25rem; border-radius: 0.25rem; border: 0; cursor: pointer;
      background: var(--p-surface-800); transition: scale .2s ease;
    }
    .iv-thumb img { width: 100%; height: 100%; object-fit: cover; border-radius: 0.25rem; }
    .iv-thumb:hover { outline: 3px solid var(--p-surface-700); }
    .iv-thumb-active, .iv-thumb-active:hover { outline: 3px solid var(--p-primary-color); scale: 0.85; }
  `,
})
export class ImageViewerComponent implements OnDestroy {
  /** Dialog/overlay đang mở (không dùng ở chế độ inline) */
  @Input() set visible(v: boolean) {
    const opening = !!v && !this._visible;
    this._visible = !!v;
    // Overlay: ghi nhớ phần tử đang focus để trả lại khi đóng, rồi đưa focus vào gallery
    if (opening && !this.inline) {
      this.returnFocus = document.activeElement as HTMLElement | null;
      setTimeout(() => this.root()?.nativeElement.focus());
    }
  }
  get visible(): boolean {
    return this._visible;
  }
  private _visible = false;
  private returnFocus: HTMLElement | null = null;
  /** Ảnh đơn (API cũ) */
  @Input() set imageUrl(v: string | null) {
    this._single.set(v);
  }
  get imageUrl(): string | null {
    return this._single();
  }

  /** Danh sách ảnh cho gallery (string url hoặc { src, alt }) */
  @Input() set images(value: (string | ImageViewerItem)[] | null | undefined) {
    this._images.set((value ?? []).map((v) => (typeof v === 'string' ? { src: v } : v)));
    // Giữ index hợp lệ khi danh sách đổi; áp activeIndex được gán trước khi có ảnh
    const n = this.items().length;
    if (this.pendingIndex !== null && this.pendingIndex < n) {
      this.select(this.pendingIndex, false);
      this.pendingIndex = null;
    } else if (this.index() >= n) {
      this.resetTransform();
      this.index.set(Math.max(0, n - 1));
    }
  }
  /** Nhúng gallery trực tiếp trong trang thay vì mở overlay */
  @Input() inline = false;
  /** Bật thanh công cụ (xoay / zoom / lật / tải về / toàn màn hình) cho chế độ overlay */
  @Input() toolbar = false;
  @Input() showThumbnails = true;
  /** Chiều cao gallery ở chế độ inline */
  @Input() height = '45rem';
  @Input() set activeIndex(v: number) {
    const i = v ?? 0;
    this.pendingIndex = this.items().length > i ? null : i;
    this.select(i, false);
  }
  /** activeIndex vượt quá số ảnh hiện có: chờ images để áp dụng */
  private pendingIndex: number | null = null;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() activeIndexChange = new EventEmitter<number>();

  readonly maxScale = 3;

  private readonly _images = signal<ImageViewerItem[]>([]);
  private readonly _single = signal<string | null>(null);
  readonly index = signal(0);
  readonly scale = signal(1);
  readonly rotation = signal(0);
  readonly flipX = signal(1);
  readonly flipY = signal(1);
  readonly fullscreen = signal(false);

  private readonly root = viewChild<ElementRef<HTMLElement>>('root');
  private readonly thumbs = viewChild<ElementRef<HTMLElement>>('thumbs');

  readonly items = computed<ImageViewerItem[]>(() => {
    const list = this._images();
    if (list.length) return list;
    const single = this._single();
    return single ? [{ src: single }] : [];
  });
  readonly current = computed<ImageViewerItem | null>(() => this.items()[this.index()] ?? null);
  /** Vị trí kéo (pan) khi đang zoom, đơn vị px màn hình */
  readonly posX = signal(0);
  readonly posY = signal(0);
  readonly dragging = signal(false);
  private drag: { id: number; x: number; y: number; px: number; py: number; moved: boolean } | null = null;
  private suppressClick = false;

  readonly transform = computed(
    () =>
      `translate(${this.posX()}px, ${this.posY()}px) rotate(${this.rotation()}deg) ` +
      `scale(${this.scale() * this.flipX()}, ${this.scale() * this.flipY()})`,
  );

  get galleryMode(): boolean {
    return this.inline || this.toolbar || this._images().length > 0;
  }

  get showToolbar(): boolean {
    return this.inline || this.toolbar || this._images().length > 0;
  }

  private readonly onFsChange = () => {
    this.fullscreen.set(!!document.fullscreenElement && document.fullscreenElement === this.root()?.nativeElement);
  };

  constructor() {
    document.addEventListener('fullscreenchange', this.onFsChange);
  }

  ngOnDestroy(): void {
    document.removeEventListener('fullscreenchange', this.onFsChange);
  }

  select(i: number, emit = true): void {
    const n = this.items().length;
    const next = n ? ((i % n) + n) % n : 0;
    if (next !== this.index()) this.resetTransform();
    this.index.set(next);
    if (emit) this.activeIndexChange.emit(next);
    queueMicrotask(() => this.scrollThumbIntoView());
  }

  prev(): void {
    this.select(this.index() - 1);
  }

  next(): void {
    this.select(this.index() + 1);
  }

  rotate(deg: number): void {
    this.rotation.update((r) => r + deg);
  }

  /** Giống Diamond: zoom in nhảy thẳng lên mức tối đa, zoom out về 1 và căn giữa lại */
  zoomIn(): void {
    this.scale.set(this.maxScale);
  }

  zoomOut(): void {
    this.scale.set(1);
    this.posX.set(0);
    this.posY.set(0);
  }

  /** Click ảnh: phóng tối đa / thu về (bỏ qua click ngay sau khi kéo) */
  onImageClick(): void {
    if (this.suppressClick) {
      this.suppressClick = false;
      return;
    }
    this.scale() > 1 ? this.zoomOut() : this.zoomIn();
  }

  onPointerDown(e: PointerEvent): void {
    if (this.scale() <= 1 || e.button !== 0) return;
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: this.posX(), py: this.posY(), moved: false };
    this.dragging.set(true);
  }

  onPointerMove(e: PointerEvent): void {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
    const img = e.target as HTMLElement;
    const box = img.parentElement!.getBoundingClientRect();
    const quarter = Math.abs(this.rotation() % 180) === 90;
    const w = (quarter ? img.offsetHeight : img.offsetWidth) * this.scale();
    const h = (quarter ? img.offsetWidth : img.offsetHeight) * this.scale();
    // Giới hạn để mép ảnh không lọt vào trong khung (giống Diamond)
    const maxX = Math.max(0, (w - box.width) / 2);
    const maxY = Math.max(0, (h - box.height) / 2);
    this.posX.set(Math.min(maxX, Math.max(-maxX, d.px + dx)));
    this.posY.set(Math.min(maxY, Math.max(-maxY, d.py + dy)));
  }

  onPointerUp(e: PointerEvent): void {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    this.suppressClick = d.moved;
    this.drag = null;
    this.dragging.set(false);
  }

  resetTransform(): void {
    this.posX.set(0);
    this.posY.set(0);
    this.scale.set(1);
    this.rotation.set(0);
    this.flipX.set(1);
    this.flipY.set(1);
  }

  /**
   * Tải ảnh về: ảnh khác origin thì thuộc tính download bị bỏ qua (trình duyệt mở tab mới),
   * nên tải qua Blob khi server cho phép CORS; không được thì mới mở tab.
   */
  async download(): Promise<void> {
    const item = this.current();
    if (!item) return;
    const name = item.alt || item.src.split('/').pop()?.split('?')[0] || 'image';
    const save = (href: string, newTab = false) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = name;
      if (newTab) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      a.click();
    };
    try {
      const res = await fetch(item.src, { mode: 'cors' });
      if (!res.ok) throw new Error(String(res.status));
      const url = URL.createObjectURL(await res.blob());
      save(url);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      save(item.src, true);
    }
  }

  toggleFullscreen(): void {
    const el = this.root()?.nativeElement;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else el.requestFullscreen?.();
  }

  onContentClick(event: MouseEvent): void {
    // Click vào nền (không phải ảnh / nút) ở chế độ overlay thì đóng
    if (!this.inline && event.target === event.currentTarget) this.onClose();
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.galleryMode) return;
    const active = this.inline ? this.root()?.nativeElement.contains(document.activeElement) : this.visible;
    if (!active) return;
    if (event.key === 'ArrowLeft') this.prev();
    else if (event.key === 'ArrowRight') this.next();
    else if (event.key === 'Escape' && !this.inline && !document.fullscreenElement) this.onClose();
    else if (event.key === 'Tab' && !this.inline) this.trapTab(event);
  }

  /** Giữ Tab trong overlay (focus trap). */
  private trapTab(event: KeyboardEvent): void {
    const root = this.root()?.nativeElement;
    if (!root) return;
    const items = [...root.querySelectorAll<HTMLElement>('button, [href], input, [tabindex]:not([tabindex="-1"])')].filter(
      (el) => !el.closest('[inert]') && !(el as HTMLButtonElement).disabled && el.offsetParent !== null,
    );
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === root || !root.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !root.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }

  onClose(): void {
    if (document.fullscreenElement) document.exitFullscreen?.();
    this.resetTransform();
    this.visible = false;
    this.visibleChange.emit(false);
    this.returnFocus?.focus?.();
    this.returnFocus = null;
  }

  private scrollThumbIntoView(): void {
    const strip = this.thumbs()?.nativeElement;
    const el = strip?.children[this.index()] as HTMLElement | undefined;
    if (!strip || !el) return;
    strip.scrollLeft = el.offsetLeft - strip.clientWidth / 2 + el.offsetWidth / 2;
  }
}
