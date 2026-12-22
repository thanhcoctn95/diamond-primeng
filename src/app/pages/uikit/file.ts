import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { CustomFileUploadComponent } from '../../shared/components/custom-file-upload/custom-file-upload.component';
import { FILE_BASIC_UPLOAD_LABEL, FILE_UPLOAD_CONFIG, FILE_UPLOAD_TOAST } from '../../mock/uikit/file.mock';

/** UI Kit / File — upload giả lập (customUpload, không có backend), thành công thì báo toast. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-file',
  standalone: true,
  imports: [ButtonModule, ToastModule, CustomFileUploadComponent],
  providers: [MessageService],
  template: `
    <p-toast />
    <div class="grid grid-cols-12 gap-y-8 lg:gap-x-8">
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Advanced</div>
          <app-custom-file-upload variant="advanced" [name]="cfg.name" [accept]="cfg.accept" [maxSize]="cfg.maxFileSize"
            (uploadFiles)="onUpload()" />
        </div>
      </div>
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Basic</div>
          <div class="flex flex-col gap-6 items-center justify-center">
            <app-custom-file-upload #basic variant="basic" [name]="cfg.name" [accept]="cfg.accept" [maxSize]="cfg.maxFileSize"
              (uploadFiles)="onUpload()" />
            <button pButton severity="secondary" (click)="basic.upload()">{{ basicUploadLabel }}</button>
          </div>
        </div>
      </div>
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Dropzone</div>
          <app-custom-file-upload variant="dropzone" [name]="cfg.name" [accept]="cfg.accept" [maxSize]="cfg.maxFileSize"
            (uploadFiles)="onUpload()" />
        </div>
      </div>
      <div class="col-span-full lg:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Image Preview</div>
          <app-custom-file-upload variant="gallery" [name]="cfg.name" [accept]="cfg.accept" [maxSize]="cfg.maxFileSize"
            (uploadFiles)="onUpload()" />
        </div>
      </div>
    </div>
  `,
})
export class FileDemo {
  private readonly messageService = inject(MessageService);

  readonly cfg = FILE_UPLOAD_CONFIG;
  readonly basicUploadLabel = FILE_BASIC_UPLOAD_LABEL;

  /** Không có backend: giả lập upload thành công. */
  onUpload(): void {
    this.messageService.add({ ...FILE_UPLOAD_TOAST });
  }
}
