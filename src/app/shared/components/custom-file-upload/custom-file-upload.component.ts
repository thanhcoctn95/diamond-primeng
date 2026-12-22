import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  ViewChild,
  ElementRef,
  forwardRef,
  OnChanges,
  SimpleChanges,
  OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { FileUpload, FileUploadHandlerEvent, FileUploadModule } from 'primeng/fileupload';
import { MessageModule } from 'primeng/message';
import { ProgressBarModule } from 'primeng/progressbar';
import { TooltipModule } from 'primeng/tooltip';
import axiosClient from '../../http/axios-client';
import { I18nService } from '../../i18n/i18n.service';
import { FileService } from '../../services/file.service';

/**
 * Biến thể giao diện:
 * - `default`  : drop zone tuỳ biến cũ (mặc định, giữ nguyên hành vi trước đây)
 * - `advanced` : p-fileupload chế độ advanced (Choose / Upload / Cancel)
 * - `basic`    : p-fileupload chế độ basic (nút Choose + tên file); gọi `upload()` từ ngoài
 * - `dropzone` : p-fileupload ẩn header, vùng thả file viền đứt + danh sách file
 * - `gallery`  : p-fileupload với nút "Add Images" và lưới ảnh xem trước
 * Các biến thể dựa trên p-fileupload luôn dùng customUpload: file được trả qua `(uploadFiles)`.
 */
export type CustomFileUploadVariant = 'default' | 'advanced' | 'basic' | 'dropzone' | 'gallery';

export interface CustomFileUploadLabels {
  empty: string;
  dropTitle: string;
  dropSubtitle: string;
  upload: string;
  clearAll: string;
  filesSelected: string;
  addImages: string;
  uploadAll: string;
  galleryEmpty: string;
}

export const DEFAULT_FILE_UPLOAD_LABELS: CustomFileUploadLabels = {
  empty: 'Drag and drop files to here to upload.',
  dropTitle: 'Drop files here',
  dropSubtitle: 'or click to browse',
  upload: 'Upload',
  clearAll: 'Clear all',
  filesSelected: 'file(s) selected',
  addImages: 'Add Images',
  uploadAll: 'Upload All',
  galleryEmpty: 'No images selected. Click "Add Images" to get started.',
};

export interface FileUploadResult {
  file: File;
  preview?: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-file-upload',
  standalone: true,
  imports: [CommonModule, ButtonModule, FileUploadModule, MessageModule, ProgressBarModule, TooltipModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomFileUploadComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-file-upload.component.html',
  styleUrls: ['./custom-file-upload.component.scss'],
})
export class CustomFileUploadComponent
  implements ControlValueAccessor, OnChanges, OnDestroy
{
  private readonly i18n = inject(I18nService);
  private readonly fileService = inject(FileService);
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  // Inputs
  @Input() label = '';
  @Input() accept = '*/*';
  @Input() maxSize = 10 * 1024 * 1024; // 10MB default
  @Input() disabled = false;
  @Input() showPreview = false;
  @Input() previewWidth = 150;
  @Input() previewHeight = 150;
  @Input() circular = false; // Avatar mode
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() required = false;
  @Input() currentUrl?: string; // URL ảnh hiện tại (cho edit mode)
  @Input() autoReset = false; // Reset sau khi chọn file (cho multi-upload)
  @Input() multiple = false; // Cho phép chọn nhiều file
  /** Biến thể giao diện (xem CustomFileUploadVariant). Mặc định giữ giao diện cũ. */
  @Input() variant: CustomFileUploadVariant = 'default';
  /** Tên field form khi upload (biến thể p-fileupload). */
  @Input() name = 'files[]';
  /** Ghi đè nhãn hiển thị cho các biến thể p-fileupload. */
  @Input() labels: Partial<CustomFileUploadLabels> = {};
  /** Nhãn nút chọn file của p-fileupload (bỏ trống = nhãn mặc định của PrimeNG). */
  @Input() chooseLabel?: string;

  // Outputs
  @Output() fileSelected = new EventEmitter<FileUploadResult>();
  @Output() filesSelected = new EventEmitter<FileUploadResult[]>(); // Emit nhiều files
  @Output() fileRemoved = new EventEmitter<void>();
  @Output() error = new EventEmitter<string>();
  /** Biến thể p-fileupload: danh sách file khi người dùng bấm Upload (customUpload). */
  @Output() uploadFiles = new EventEmitter<File[]>();

  @ViewChild('pfu') pfu?: FileUpload;

  // State
  dragOver = false;
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  uploadProgress = 0;
  uploading = false;

  // Blob URL cho authenticated image
  private blobUrl: string | null = null;
  loadedImageUrl: string | null = null;

  // ControlValueAccessor
  onChange: (value: File | null) => void = () => {};
  onTouched: () => void = () => {};

  t(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }

  get resolvedLabel(): string {
    return this.label || this.t('common.chooseValue');
  }

  get resolvedPlaceholder(): string {
    return this.placeholder || this.t('common.chooseValue');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentUrl']) {
      console.log('[CustomFileUpload] currentUrl changed:', this.currentUrl);
      if (this.currentUrl) {
        this.loadAuthenticatedImage(this.currentUrl);
      } else {
        // Clear loaded image when currentUrl is removed
        if (this.blobUrl) {
          URL.revokeObjectURL(this.blobUrl);
          this.blobUrl = null;
        }
        this.loadedImageUrl = null;
      }
    }
  }

  ngOnDestroy(): void {
    // Cleanup blob URL to prevent memory leak
    if (this.blobUrl) {
      URL.revokeObjectURL(this.blobUrl);
    }
  }

  /**
   * Load image with authentication header
   */
  private async loadAuthenticatedImage(url: string): Promise<void> {
    console.log('[CustomFileUpload] Loading authenticated image:', url);
    try {
      // Cleanup previous blob URL
      if (this.blobUrl) {
        URL.revokeObjectURL(this.blobUrl);
        this.blobUrl = null;
      }

      const response = await axiosClient.get(
        this.fileService.toDownloadPath(url),
        {
          responseType: 'blob',
        },
      );

      const blob = new Blob([response.data], {
        type: String(response.headers['content-type'] ?? ''),
      });
      this.blobUrl = URL.createObjectURL(blob);
      this.loadedImageUrl = this.blobUrl;
      console.log(
        '[CustomFileUpload] Loaded image successfully:',
        this.blobUrl,
      );
    } catch (err) {
      console.error(
        '[CustomFileUpload] Failed to load authenticated image:',
        err,
      );
      this.loadedImageUrl = null;
    }
  }

  writeValue(value: File | null): void {
    this.selectedFile = value;
    if (value) {
      this.generatePreview(value);
    } else {
      this.previewUrl = null;
    }
  }

  registerOnChange(fn: (value: File | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  // File handling
  triggerFileInput(): void {
    if (this.disabled) return;
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      if (this.multiple && input.files.length > 1) {
        this.handleMultipleFiles(Array.from(input.files));
      } else {
        this.handleFile(input.files[0]);
      }
    }
    input.value = '';
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.disabled) {
      this.dragOver = true;
    }
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;

    if (this.disabled) return;

    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      if (this.multiple && event.dataTransfer.files.length > 1) {
        this.handleMultipleFiles(Array.from(event.dataTransfer.files));
      } else {
        this.handleFile(event.dataTransfer.files[0]);
      }
    }
  }

  private handleMultipleFiles(files: File[]): void {
    const validFiles: FileUploadResult[] = [];
    const errors: string[] = [];

    for (const file of files) {
      // Validate size
      if (file.size > this.maxSize) {
        errors.push(
          `${file.name}: ${this.t('common.fileTooLarge', { size: this.formatFileSize(this.maxSize) })}`,
        );
        continue;
      }

      // Validate type
      if (this.accept !== '*/*') {
        const acceptedTypes = this.accept.split(',').map((t) => t.trim());
        const isValidType = acceptedTypes.some((type) => {
          if (type.startsWith('.')) {
            return file.name.toLowerCase().endsWith(type.toLowerCase());
          }
          if (type.endsWith('/*')) {
            return file.type.startsWith(type.replace('/*', '/'));
          }
          return file.type === type;
        });

        if (!isValidType) {
          errors.push(`${file.name}: ${this.t('common.fileTypeNotAllowed')}`);
          continue;
        }
      }

      validFiles.push({ file });
    }

    if (errors.length > 0) {
      this.error.emit(errors.join('; '));
    }

    if (validFiles.length > 0) {
      this.filesSelected.emit(validFiles);
    }

    // Reset for multi-upload
    if (this.autoReset) {
      this.selectedFile = null;
      this.previewUrl = null;
    }
  }

  private handleFile(file: File): void {
    // Validate size
    if (file.size > this.maxSize) {
      this.error.emit(
        this.t('common.fileTooLarge', {
          size: this.formatFileSize(this.maxSize),
        }),
      );
      return;
    }

    // Validate type
    if (this.accept !== '*/*') {
      const acceptedTypes = this.accept.split(',').map((t) => t.trim());
      const isValidType = acceptedTypes.some((type) => {
        if (type.startsWith('.')) {
          return file.name.toLowerCase().endsWith(type.toLowerCase());
        }
        if (type.endsWith('/*')) {
          return file.type.startsWith(type.replace('/*', '/'));
        }
        return file.type === type;
      });

      if (!isValidType) {
        this.error.emit(this.t('common.fileTypeNotAllowed'));
        return;
      }
    }

    this.selectedFile = file;
    this.onChange(file);
    this.onTouched();

    // For autoReset mode, emit immediately without storing preview
    if (this.autoReset) {
      // Generate preview for emit only
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.fileSelected.emit({ file, preview: e.target?.result as string });
        };
        reader.readAsDataURL(file);
      } else {
        this.fileSelected.emit({ file });
      }
      // Reset immediately
      this.selectedFile = null;
      this.previewUrl = null;
      this.onChange(null);
      return;
    }

    // Always generate preview for images (regardless of showPreview flag)
    if (file.type.startsWith('image/')) {
      this.generatePreview(file);
    } else if (this.showPreview) {
      this.generatePreview(file);
    }

    this.fileSelected.emit({ file, preview: this.previewUrl || undefined });
  }

  private generatePreview(file: File): void {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewUrl = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    } else {
      this.previewUrl = null;
    }
  }

  removeFile(): void {
    this.selectedFile = null;
    this.previewUrl = null;
    if (this.blobUrl) {
      URL.revokeObjectURL(this.blobUrl);
      this.blobUrl = null;
    }
    this.loadedImageUrl = null;
    this.onChange(null);
    this.fileRemoved.emit();
  }

  // p-fileupload variants
  get usesPrimeUpload(): boolean {
    return this.variant !== 'default';
  }

  get text(): CustomFileUploadLabels {
    return { ...DEFAULT_FILE_UPLOAD_LABELS, ...this.labels };
  }

  /** Kích hoạt upload các file đang chọn (dùng cho biến thể basic có nút Upload bên ngoài). */
  upload(): void {
    this.pfu?.upload();
  }

  /** Xoá toàn bộ file đang chọn. */
  clear(): void {
    this.pfu?.clear();
  }

  onPrimeUpload(event: FileUploadHandlerEvent, fu: FileUpload): void {
    this.uploadFiles.emit(event.files);
    fu.clear();
  }

  onPrimeRemove(fu: FileUpload): void {
    fu.msgs = [];
  }

  // Helpers
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  getFileIcon(file: File): string {
    if (file.type.startsWith('image/')) return 'pi pi-image';
    if (file.type === 'application/pdf') return 'pi pi-file-pdf';
    if (file.type.includes('word')) return 'pi pi-file-word';
    if (file.type.includes('excel') || file.type.includes('spreadsheet'))
      return 'pi pi-file-excel';
    return 'pi pi-file';
  }

  get displayPreview(): string | null {
    // Priority: newly selected file preview > loaded authenticated image > null
    return this.previewUrl || this.loadedImageUrl || null;
  }

  get hasFile(): boolean {
    return !!this.selectedFile || !!this.currentUrl;
  }
}
