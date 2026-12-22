import { Component, EventEmitter, inject, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../i18n/i18n.service';

/**
 * Image Preview Component - Hiển thị ảnh thumbnail với hover overlay (xem/xóa)
 *
 * Usage:
 * <app-image-preview
 *     [src]="imageUrl"
 *     [size]="80"
 *     [rounded]="false"
 *     [showViewButton]="true"
 *     [showDeleteButton]="true"
 *     [isNew]="false"
 *     (view)="onViewImage($event)"
 *     (delete)="onDeleteImage()">
 * </app-image-preview>
 *
 * Ảnh click được, kích thước tùy ý (vd. UI Kit / Image):
 * <app-image-preview [src]="url" width="20rem" aspectRatio="3 / 2" radiusClass="rounded-lg"
 *     [bordered]="false" [clickable]="true" [showViewButton]="false" [showDeleteButton]="false"
 *     (view)="open($event)" />
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-image-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative group inline-block align-top">
      <!-- Image container -->
      <div
        class="flex items-center justify-center overflow-hidden"
        [ngClass]="[radiusClass || '', clickable ? 'cursor-pointer hover:opacity-75 transition-opacity' : '']"
        [class.rounded-full]="!radiusClass && rounded"
        [class.rounded]="!radiusClass && !rounded"
        [class.border-2]="bordered"
        [class.border-dashed]="bordered && isNew"
        [class.border-blue-300]="bordered && isNew"
        [class.bg-blue-50]="bordered && isNew"
        [class.border-gray-200]="bordered && !isNew"
        [class.bg-gray-50]="bordered && !isNew"
        [style.width]="width ?? size + 'px'"
        [style.height]="aspectRatio ? null : (height ?? size + 'px')"
        [style.aspect-ratio]="aspectRatio"
        [attr.role]="clickable ? 'button' : null"
        [attr.tabindex]="clickable ? 0 : null"
        [attr.aria-label]="clickable ? 'View image' : null"
        (click)="clickable ? onView($event) : null"
        (keydown.enter)="clickable ? onView($event) : null"
        (keydown.space)="clickable ? onViewKey($event) : null"
      >
        <img
          *ngIf="src"
          [src]="src"
          [alt]="alt"
          class="w-full h-full object-cover"
        />
        <i
          *ngIf="!src"
          class="pi pi-image text-2xl"
          [class.text-blue-400]="isNew"
          [class.text-gray-400]="!isNew"
        ></i>
      </div>

      <!-- Hover overlay with buttons -->
      <div
        *ngIf="src && (showViewButton || showDeleteButton)"
        class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1"
        [ngClass]="radiusClass || ''"
        [class.rounded-full]="!radiusClass && rounded"
        [class.rounded]="!radiusClass && !rounded"
      >
        <!-- View button -->
        <button
          *ngIf="showViewButton"
          type="button"
          class="bg-white/90 text-gray-700 rounded-full flex items-center justify-center hover:bg-white"
          [class.w-8]="size >= 80"
          [class.h-8]="size >= 80"
          [class.w-6]="size < 80"
          [class.h-6]="size < 80"
          (click)="onView($event)"
          [title]="t('common.preview')"
        >
          <i
            class="pi pi-eye"
            [class.text-sm]="size >= 80"
            [class.text-xs]="size < 80"
          ></i>
        </button>

        <!-- Delete button -->
        <button
          *ngIf="showDeleteButton"
          type="button"
          class="bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
          [class.w-8]="size >= 80"
          [class.h-8]="size >= 80"
          [class.w-6]="size < 80"
          [class.h-6]="size < 80"
          (click)="onDelete($event)"
          [title]="t('common.deleteTooltip')"
        >
          <i
            class="pi pi-times"
            [class.text-sm]="size >= 80"
            [class.text-xs]="size < 80"
          ></i>
        </button>
      </div>
    </div>
  `,
})
export class ImagePreviewComponent {
  private readonly i18n = inject(I18nService);

  @Input() src: string | null = null;
  @Input() size = 80;
  @Input() rounded = false;
  @Input() isNew = false;
  @Input() showViewButton = true;
  @Input() showDeleteButton = true;
  /** Chiều rộng CSS (vd. '20rem'); mặc định dùng `size` px */
  @Input() width: string | null = null;
  /** Chiều cao CSS; mặc định dùng `size` px (bỏ qua khi có aspectRatio) */
  @Input() height: string | null = null;
  /** Tỉ lệ khung (vd. '3 / 2') - khi có thì chiều cao tự tính theo width */
  @Input() aspectRatio: string | null = null;
  /** Hiển thị viền + nền placeholder */
  @Input() bordered = true;
  /** Click cả ảnh để phát sự kiện (view), kèm hiệu ứng hover mờ */
  @Input() clickable = false;
  /** Class bo góc tùy chỉnh (vd. 'rounded-lg'), ghi đè `rounded` */
  @Input() radiusClass: string | null = null;
  @Input() alt = 'Image';

  @Output() view = new EventEmitter<string>();
  @Output() delete = new EventEmitter<void>();

  t(key: string): string {
    return this.i18n.t(key);
  }

  /** Space trên ảnh: chặn cuộn trang rồi mở xem. */
  onViewKey(event: Event): void {
    event.preventDefault();
    this.onView(event);
  }

  onView(event: Event): void {
    event.stopPropagation();
    if (this.src) {
      this.view.emit(this.src);
    }
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit();
  }
}
