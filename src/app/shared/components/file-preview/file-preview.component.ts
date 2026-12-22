import { CommonModule } from '@angular/common';
import {
  Component,
  type ElementRef,
  EventEmitter,
  Input,
  inject,
  type OnChanges,
  type OnDestroy,
  Output,
  type SimpleChanges,
  ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { I18nService } from '../../i18n/i18n.service';

/**
 * File Preview Component — Xem trước file Word, Excel, ảnh, PDF trong dialog.
 *
 * Usage:
 * <app-file-preview
 *   [(visible)]="showPreview"
 *   [fileBlob]="fileBlob"
 *   [fileName]="fileName"
 *   [contentType]="contentType"
 *   (download)="onDownload()"
 * />
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-file-preview',
  standalone: true,
  imports: [CommonModule, DialogModule, ProgressSpinnerModule],
  template: `
    <p-dialog
      [(visible)]="visible"
      [modal]="true"
      [dismissableMask]="true"
      [closable]="true"
      [header]="fileName || t('common.preview')"
      [style]="{ width: '90vw', height: '90vh' }"
      [contentStyle]="{
        overflow: 'auto',
        height: 'calc(90vh - 60px)',
        padding: 0,
      }"
      (onHide)="onClose()"
    >
      <!-- Header actions -->
      <ng-template pTemplate="header">
        <div class="flex items-center gap-3 w-full">
          <span class="font-semibold text-lg truncate flex-1">{{
            fileName || t('common.preview')
          }}</span>
          <button
            class="p-button p-button-sm p-button-outlined flex items-center gap-1"
            (click)="onDownloadClick()"
            [title]="t('common.download')"
          >
            <i class="pi pi-download"></i>
            <span class="hidden sm:inline">{{ t('common.download') }}</span>
          </button>
        </div>
      </ng-template>

      <!-- Loading -->
      <div *ngIf="loading" class="flex items-center justify-center h-full">
        <p-progressSpinner
          strokeWidth="3"
          [style]="{ width: '50px', height: '50px' }"
        />
      </div>

      <!-- Error -->
      <div
        *ngIf="error && !loading"
        class="flex flex-col items-center justify-center h-full gap-3 text-surface-500"
      >
        <i class="pi pi-exclamation-triangle text-4xl text-orange-400"></i>
        <span class="text-sm">{{ error }}</span>
        <button
          class="p-button p-button-sm p-button-outlined"
          (click)="onDownloadClick()"
        >
          <i class="pi pi-download mr-1"></i> {{ t('common.downloadFallback') }}
        </button>
      </div>

      <!-- Image preview -->
      <div
        *ngIf="!loading && !error && previewType === 'image'"
        class="flex items-center justify-center h-full p-4"
      >
        <img
          [src]="objectUrl"
          [alt]="fileName"
          class="max-w-full max-h-full object-contain"
        />
      </div>

      <!-- PDF preview -->
      <div *ngIf="!loading && !error && previewType === 'pdf'" class="h-full">
        <iframe
          [src]="objectUrl"
          class="w-full h-full border-0"
          [title]="fileName"
        ></iframe>
      </div>

      <!-- Word preview -->
      <div
        [hidden]="loading || !!error || previewType !== 'word'"
        class="h-full overflow-auto p-4"
      >
        <div #wordContainer class="docx-preview-container"></div>
      </div>

      <!-- Excel preview -->
      <div
        *ngIf="!loading && !error && previewType === 'excel'"
        class="h-full overflow-auto p-2"
      >
        <!-- Sheet tabs -->
        <div
          *ngIf="excelSheetNames.length > 1"
          class="flex gap-1 mb-2 flex-wrap"
        >
          <button
            *ngFor="let name of excelSheetNames; let i = index"
            class="px-3 py-1 text-xs rounded-md border cursor-pointer transition-colors"
            [class.bg-primary]="activeSheetIndex === i"
            [class.text-white]="activeSheetIndex === i"
            [class.bg-surface-100]="activeSheetIndex !== i"
            [class.dark:bg-surface-700]="activeSheetIndex !== i"
            (click)="switchSheet(i)"
          >
            {{ name }}
          </button>
        </div>
        <div class="overflow-auto" [innerHTML]="excelSafeHtml"></div>
      </div>

      <!-- Unsupported -->
      <div
        *ngIf="!loading && !error && previewType === 'unsupported'"
        class="flex flex-col items-center justify-center h-full gap-3 text-surface-500"
      >
        <i class="pi pi-file text-5xl text-surface-300"></i>
        <span class="text-sm">{{ t('common.previewUnsupported') }}</span>
        <button
          class="p-button p-button-sm p-button-primary"
          (click)="onDownloadClick()"
        >
          <i class="pi pi-download mr-1"></i> {{ t('common.download') }}
        </button>
      </div>
    </p-dialog>
  `,
  styles: [
    `
      :host ::ng-deep .docx-preview-container {
        background: white;
        padding: 1rem;
        min-height: 100%;
      }

      :host ::ng-deep .docx-preview-container .docx-wrapper {
        background: white;
        padding: 1rem;
      }

      :host ::ng-deep .docx-preview-container .docx-wrapper > section.docx {
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        margin-bottom: 1rem;
        padding: 2rem;
      }

      :host ::ng-deep table.excel-table {
        border-collapse: collapse;
        width: 100%;
        font-size: 13px;
      }

      :host ::ng-deep table.excel-table td,
      :host ::ng-deep table.excel-table th {
        border: 1px solid var(--p-surface-300);
        padding: 4px 8px;
        text-align: left;
        white-space: nowrap;
      }

      :host ::ng-deep table.excel-table th {
        background: var(--p-surface-100);
        font-weight: 600;
      }

      :host ::ng-deep table.excel-table tr:nth-child(even) {
        background: var(--p-surface-50);
      }
    `,
  ],
})
export class FilePreviewComponent implements OnChanges, OnDestroy {
  @Input() visible = false;
  @Input() fileBlob: Blob | null = null;
  @Input() fileName: string | null = null;
  @Input() contentType: string | null = null;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() download = new EventEmitter<void>();

  @ViewChild('wordContainer') wordContainer!: ElementRef<HTMLDivElement>;

  loading = false;
  error: string | null = null;
  previewType: 'image' | 'pdf' | 'word' | 'excel' | 'unsupported' | null = null;
  objectUrl: any = null;

  // Excel
  excelHtml = '';
  excelSafeHtml: SafeHtml = '';
  excelSheetNames: string[] = [];
  activeSheetIndex = 0;
  private excelWorkbook: any = null;

  private blobUrl: string | null = null;
  private sanitizer = inject(DomSanitizer);
  private readonly i18n = inject(I18nService);

  t(key: string): string {
    return this.i18n.t(key);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      (changes['visible'] || changes['fileBlob']) &&
      this.visible &&
      this.fileBlob
    ) {
      this.renderPreview();
    }
    if (changes['visible'] && !this.visible) {
      this.cleanup();
    }
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  onClose(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.cleanup();
  }

  onDownloadClick(): void {
    this.download.emit();
  }

  switchSheet(index: number): void {
    this.activeSheetIndex = index;
    this.renderExcelSheet();
  }

  private async renderPreview(): Promise<void> {
    this.loading = true;
    this.error = null;
    this.previewType = null;

    try {
      const type = this.detectType();
      this.previewType = type;

      switch (type) {
        case 'image':
          this.renderImage();
          break;
        case 'pdf':
          this.renderPdf();
          break;
        case 'word':
          await this.renderWord();
          break;
        case 'excel':
          await this.renderExcel();
          break;
        default:
          break;
      }
    } catch (err: any) {
      this.error = err?.message || this.t('common.previewError');
      console.error('File preview error:', err);
    } finally {
      this.loading = false;
    }
  }

  private detectType(): 'image' | 'pdf' | 'word' | 'excel' | 'unsupported' {
    const ct = (this.contentType || '').toLowerCase();
    const name = (this.fileName || '').toLowerCase();

    if (
      ct.startsWith('image/') ||
      /\.(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(name)
    ) {
      return 'image';
    }
    if (ct === 'application/pdf' || name.endsWith('.pdf')) {
      return 'pdf';
    }
    if (
      ct ===
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      ct === 'application/msword' ||
      name.endsWith('.docx') ||
      name.endsWith('.doc')
    ) {
      return 'word';
    }
    if (
      ct ===
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
      ct === 'application/vnd.ms-excel' ||
      name.endsWith('.xlsx') ||
      name.endsWith('.xls') ||
      name.endsWith('.csv')
    ) {
      return 'excel';
    }
    return 'unsupported';
  }

  private renderImage(): void {
    this.blobUrl = URL.createObjectURL(this.fileBlob!);
    this.objectUrl = this.blobUrl;
  }

  private renderPdf(): void {
    this.blobUrl = URL.createObjectURL(this.fileBlob!);
    this.objectUrl = this.blobUrl;
  }

  private async renderWord(): Promise<void> {
    const docxPreview = await import('docx-preview');

    // Wait for ViewChild to be available
    await new Promise<void>((resolve) => {
      const check = () => {
        if (this.wordContainer?.nativeElement) {
          resolve();
        } else {
          setTimeout(check, 50);
        }
      };
      check();
    });

    const arrayBuffer = await this.fileBlob!.arrayBuffer();
    await docxPreview.renderAsync(
      arrayBuffer,
      this.wordContainer.nativeElement,
      undefined,
      {
        className: 'docx',
        inWrapper: true,
        ignoreWidth: false,
        ignoreHeight: false,
        ignoreFonts: false,
        breakPages: true,
        ignoreLastRenderedPageBreak: true,
        experimental: false,
        trimXmlDeclaration: true,
        renderHeaders: true,
        renderFooters: true,
        renderFootnotes: true,
        renderEndnotes: true,
      },
    );
  }

  private async renderExcel(): Promise<void> {
    const XLSX = await import('xlsx');
    const arrayBuffer = await this.fileBlob!.arrayBuffer();
    this.excelWorkbook = XLSX.read(arrayBuffer, { type: 'array' });
    this.excelSheetNames = this.excelWorkbook.SheetNames;
    this.activeSheetIndex = 0;
    this.renderExcelSheet();
  }

  private renderExcelSheet(): void {
    if (!this.excelWorkbook) return;
    const XLSX = (window as any).XLSX || null;
    // Fallback: re-import if not on window
    const sheetName = this.excelSheetNames[this.activeSheetIndex];
    const sheet = this.excelWorkbook.Sheets[sheetName];

    // Use XLSX utils from the workbook instance
    // Since XLSX is loaded dynamically, we reference it from the import
    import('xlsx').then((mod) => {
      const rawHtml = mod.utils.sheet_to_html(sheet, {
        id: 'excel-table',
        editable: false,
      });
      // Strip scripts/event handlers defensively, then mark as trusted for innerHTML
      const safeTable = this.sanitizeExcelHtml(rawHtml).replace(
        '<table',
        '<table class="excel-table"',
      );
      this.excelHtml = safeTable;
      this.excelSafeHtml = this.sanitizer.bypassSecurityTrustHtml(safeTable);
    });
  }

  private sanitizeExcelHtml(html: string): string {
    // Remove <script> tags and inline event handlers (on*="...") as defense in depth.
    return html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
      .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
      .replace(/\son\w+\s*=\s*[^\s>]+/gi, '')
      .replace(/javascript:/gi, '');
  }

  private cleanup(): void {
    if (this.blobUrl) {
      URL.revokeObjectURL(this.blobUrl);
      this.blobUrl = null;
    }
    this.objectUrl = null;
    this.excelHtml = '';
    this.excelSafeHtml = '';
    this.excelSheetNames = [];
    this.excelWorkbook = null;
    this.activeSheetIndex = 0;
    this.error = null;
    this.previewType = null;
  }
}
