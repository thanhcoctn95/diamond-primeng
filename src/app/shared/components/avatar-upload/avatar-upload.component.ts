import {
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  Output,
  ViewChild,
  OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImagePreviewComponent } from '../image-preview/image-preview.component';
import { I18nService } from '../../i18n/i18n.service';

/**
 * Avatar Upload Component - Upload avatar với preview circular
 *
 * Usage:
 * <app-avatar-upload
 *     [currentUrl]="avatarBlobUrl"
 *     [size]="96"
 *     [maxSize]="5242880"
 *     (fileChange)="onAvatarChange($event)"
 *     (removed)="onAvatarRemoved()"
 *     (view)="onViewAvatar($event)"
 *     (error)="onError($event)">
 * </app-avatar-upload>
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-avatar-upload',
  standalone: true,
  imports: [CommonModule, ImagePreviewComponent],
  template: `
    <div class="inline-block">
      <!-- Has image: show preview with hover actions -->
      <div *ngIf="previewUrl || currentUrl" class="relative group">
        <app-image-preview
          [src]="previewUrl || currentUrl"
          [size]="size"
          [rounded]="true"
          [showViewButton]="true"
          [showDeleteButton]="true"
          (view)="onView($event)"
          (delete)="onRemove()"
        >
        </app-image-preview>

        <!-- Click to change overlay -->
        <div
          class="absolute inset-0 rounded-full cursor-pointer"
          (click)="fileInput.click()"
          [title]="t('common.changeImage')"
        ></div>
      </div>

      <!-- No image: show upload placeholder -->
      <div
        *ngIf="!previewUrl && !currentUrl"
        class="rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden hover:border-blue-400 transition-colors bg-gray-50"
        [style.width.px]="size"
        [style.height.px]="size"
        (click)="fileInput.click()"
      >
        <div class="text-center text-gray-400">
          <i class="pi pi-user text-3xl"></i>
          <p class="text-xs mt-1">{{ t('common.uploadImage') }}</p>
        </div>
      </div>

      <!-- Hidden file input -->
      <input
        #fileInput
        type="file"
        accept="image/*"
        class="hidden"
        (change)="onFileSelected($event)"
      />
    </div>
  `,
})
export class AvatarUploadComponent implements OnDestroy {
  private readonly i18n = inject(I18nService);

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  @Input() currentUrl: string | null = null;
  @Input() size = 96;
  @Input() maxSize = 5 * 1024 * 1024; // 5MB default

  @Output() fileChange = new EventEmitter<File>();
  @Output() removed = new EventEmitter<void>();
  @Output() view = new EventEmitter<string>();
  @Output() error = new EventEmitter<string>();

  previewUrl: string | null = null;

  t(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }

  ngOnDestroy(): void {
    // Cleanup preview URL
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];

      // Validate size
      if (file.size > this.maxSize) {
        this.error.emit(
          this.t('common.fileTooLarge', {
            size: this.formatSize(this.maxSize),
          }),
        );
        input.value = '';
        return;
      }

      // Validate type
      if (!file.type.startsWith('image/')) {
        this.error.emit(this.t('common.imageOnly'));
        input.value = '';
        return;
      }

      // Cleanup old preview
      if (this.previewUrl) {
        URL.revokeObjectURL(this.previewUrl);
      }

      // Generate preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewUrl = e.target?.result as string;
      };
      reader.readAsDataURL(file);

      this.fileChange.emit(file);
      input.value = '';
    }
  }

  onView(url: string): void {
    this.view.emit(url);
  }

  onRemove(): void {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = null;
    }
    this.removed.emit();
  }

  reset(): void {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = null;
    }
  }

  private formatSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }
}
