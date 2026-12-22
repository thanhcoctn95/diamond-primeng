import {
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImagePreviewComponent } from '../image-preview/image-preview.component';
import { I18nService } from '../../i18n/i18n.service';

export interface ImageItem {
  id?: string;
  url: string;
  file?: File;
  isNew: boolean;
}

/**
 * Multi Image Upload Component - Upload nhiều ảnh với preview grid
 *
 * Usage:
 * <app-multi-image-upload
 *     [existingUrls]="existingImageBlobUrls"
 *     [maxImages]="20"
 *     [maxFileSize]="5242880"
 *     (imagesChange)="onImagesChange($event)"
 *     (existingRemoved)="onExistingImageRemoved($event)"
 *     (view)="onViewImage($event)"
 *     (error)="onError($event)">
 * </app-multi-image-upload>
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-multi-image-upload',
  standalone: true,
  imports: [CommonModule, ImagePreviewComponent],
  template: `
    <div>
      <label *ngIf="label" class="block text-sm font-medium mb-2">{{
        label
      }}</label>

      <!-- Images Grid + Add Button (same row) -->
      <div class="flex flex-wrap gap-3 items-start">
        <!-- Add Button (first position) -->
        <div
          *ngIf="totalCount < maxImages"
          class="border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-primary-500 hover:bg-gray-50 transition-colors"
          [style.width.px]="previewSize"
          [style.height.px]="previewSize"
          (click)="fileInput.click()"
        >
          <i class="pi pi-plus text-gray-400 text-xl"></i>
        </div>

        <!-- Hidden file input -->
        <input
          #fileInput
          type="file"
          accept="image/*"
          [multiple]="true"
          class="hidden"
          (change)="onInputChange($event)"
        />

        <!-- Existing Images -->
        <app-image-preview
          *ngFor="let url of existingUrls; let i = index"
          [src]="url"
          [size]="previewSize"
          [isNew]="false"
          (view)="onView($event)"
          (delete)="onRemoveExisting(i)"
        >
        </app-image-preview>

        <!-- New Images -->
        <app-image-preview
          *ngFor="let preview of newFilePreviews; let i = index"
          [src]="preview"
          [size]="previewSize"
          [isNew]="true"
          (view)="onView($event)"
          (delete)="onRemoveNew(i)"
        >
        </app-image-preview>
      </div>

      <!-- Counter -->
      <p class="text-xs text-gray-400 mt-2">
        {{ t('common.filesSelected', { count: totalCount, max: maxImages }) }}
      </p>
    </div>
  `,
})
export class MultiImageUploadComponent implements OnDestroy {
  private readonly i18n = inject(I18nService);

  @Input() label = '';
  @Input() existingUrls: string[] = [];
  @Input() maxImages = 20;
  @Input() maxFileSize = 5 * 1024 * 1024;
  @Input() previewSize = 80;

  @Output() newFilesChange = new EventEmitter<File[]>();
  @Output() existingRemoved = new EventEmitter<number>();
  @Output() view = new EventEmitter<string>();
  @Output() error = new EventEmitter<string>();

  newFiles: File[] = [];
  newFilePreviews: string[] = [];

  t(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }

  get totalCount(): number {
    return this.existingUrls.length + this.newFiles.length;
  }

  ngOnDestroy(): void {
    // Cleanup preview URLs
    for (const url of this.newFilePreviews) {
      if (url.startsWith('data:')) continue; // Skip data URLs
      URL.revokeObjectURL(url);
    }
  }

  onInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const files = Array.from(input.files);
    const remaining = this.maxImages - this.totalCount;
    let added = 0;
    let duplicates = 0;
    let oversized = 0;

    for (const file of files) {
      if (added >= remaining) break;

      // Check file size
      if (file.size > this.maxFileSize) {
        oversized++;
        continue;
      }

      // Check duplicate
      if (this.isDuplicate(file)) {
        duplicates++;
        continue;
      }

      this.addFile(file);
      added++;
    }

    // Reset input để có thể chọn lại cùng file
    input.value = '';

    // Emit errors
    if (oversized > 0) {
      this.error.emit(
        this.t('common.imagesTooLarge', {
          count: oversized,
          size: `${this.maxFileSize / 1024 / 1024}MB`,
        }),
      );
    }
    if (duplicates > 0) {
      this.error.emit(
        this.t('common.duplicateImagesSkipped', { count: duplicates }),
      );
    }
    if (added < files.length - duplicates - oversized) {
      this.error.emit(this.t('common.maxImages', { count: this.maxImages }));
    }
  }

  onRemoveExisting(index: number): void {
    this.existingRemoved.emit(index);
  }

  onRemoveNew(index: number): void {
    this.newFiles.splice(index, 1);
    this.newFilePreviews.splice(index, 1);
    this.newFilesChange.emit(this.newFiles);
  }

  onView(url: string): void {
    this.view.emit(url);
  }

  onError(message: string): void {
    this.error.emit(message);
  }

  reset(): void {
    this.newFiles = [];
    this.newFilePreviews = [];
  }

  private addFile(file: File): void {
    if (this.isDuplicate(file)) {
      this.error.emit(this.t('common.imageAlreadySelected'));
      return;
    }

    if (this.totalCount >= this.maxImages) {
      this.error.emit(this.t('common.maxImages', { count: this.maxImages }));
      return;
    }

    this.newFiles.push(file);
    this.generatePreview(file);
    this.newFilesChange.emit(this.newFiles);
  }

  private isDuplicate(file: File): boolean {
    return this.newFiles.some(
      (f) => f.name === file.name && f.size === file.size,
    );
  }

  private generatePreview(file: File): void {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.newFilePreviews.push(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }
}
