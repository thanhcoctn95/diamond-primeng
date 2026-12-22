import { Component, effect, input, model, output, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { MAIL_CURRENT_USER } from '../../../mock/apps-comm/mail.mock';

export interface ComposeData {
  to: string;
  subject: string;
  message: string;
}

/** Hộp soạn thư nổi góc phải dưới (không modal) – như Diamond app-compose-dialog. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-compose-dialog',
  standalone: true,
  imports: [FormsModule, AvatarModule, ButtonModule, DialogModule, InputTextModule, TextareaModule],
  template: `
    <p-dialog
      [(visible)]="visible"
      position="bottomright"
      [modal]="false"
      [closable]="false"
      [draggable]="false"
      [resizable]="false"
      [showHeader]="false"
      styleClass="w-[360px] md:w-[640px] max-w-[calc(100%-2rem)] rounded-lg fixed! bottom-4! right-4! transform-none! m-0! shadow-lg"
      contentStyleClass="p-0!"
      (onHide)="close()"
    >
      <div>
        <div class="p-3 md:p-4 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between">
          <div class="flex items-center gap-2 md:gap-3 min-w-0">
            <p-avatar [image]="user.avatar" size="normal" class="w-6 h-6 md:w-8 md:h-8 shrink-0" />
            <div class="min-w-0">
              <div class="text-surface-900 dark:text-surface-0 font-medium text-sm md:text-base">{{ user.name }}</div>
              <div class="text-xs md:text-sm text-surface-500 dark:text-surface-400">Compose</div>
            </div>
          </div>
          <button pButton severity="secondary" size="small" [text]="true" aria-label="Close" class="shrink-0" (click)="close()"><i class="pi pi-times" pButtonIcon></i></button>
        </div>
        <div class="px-3 md:px-4 py-2 border-b border-surface-200 dark:border-surface-700 flex items-center gap-3">
          <label for="compose-to" class="text-sm text-surface-600 dark:text-surface-300 font-medium min-w-0 shrink-0">To:</label>
          <input pInputText id="compose-to" class="flex-1 text-sm border-0! shadow-none! focus:shadow-none bg-transparent p-0" [(ngModel)]="data.to" />
        </div>
        <div class="px-3 md:px-4 py-2 border-b border-surface-200 dark:border-surface-700 flex items-center gap-3">
          <label for="compose-subject" class="text-sm text-surface-600 dark:text-surface-300 font-medium min-w-0 shrink-0">Subject:</label>
          <input pInputText id="compose-subject" class="flex-1 text-sm border-0! shadow-none! focus:shadow-none bg-transparent p-0" [(ngModel)]="data.subject" />
        </div>
        <div class="p-3 md:p-4">
          <textarea
            pTextarea
            placeholder="Compose your message..."
            class="w-full border-0 resize-none text-sm md:text-base shadow-none focus:shadow-none"
            [rows]="8"
            [(ngModel)]="data.message"
          ></textarea>
        </div>
        <div class="p-3 md:p-4 border-t border-surface-200 dark:border-surface-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0">
          <div class="flex items-center gap-1 justify-center sm:justify-start">
            <button pButton size="small" severity="secondary" [text]="true" title="Attach files"><i class="pi pi-paperclip" pButtonIcon></i></button>
            <button pButton size="small" severity="secondary" [text]="true" title="Insert photo"><i class="pi pi-image" pButtonIcon></i></button>
            <button pButton size="small" severity="secondary" [text]="true" title="Insert link" class="hidden sm:inline-flex"><i class="pi pi-link" pButtonIcon></i></button>
            <button pButton size="small" severity="secondary" [text]="true" title="Insert emoji" class="hidden sm:inline-flex"><i class="pi pi-face-smile" pButtonIcon></i></button>
          </div>
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <button pButton severity="secondary" [outlined]="true" class="flex-1 sm:flex-none" (click)="close()"><span pButtonLabel>Discard</span></button>
            <button pButton class="flex-1 sm:flex-none" (click)="sendEmail()"><i class="pi pi-send" pButtonIcon></i><span pButtonLabel>Send</span></button>
          </div>
        </div>
      </div>
    </p-dialog>
  `,
})
export class ComposeDialog {
  readonly visible = model(false);
  readonly initialData = input<Partial<ComposeData>>({});
  readonly send = output<ComposeData>();
  readonly closed = output<void>();
  readonly user = MAIL_CURRENT_USER;

  data: ComposeData = { to: '', subject: '', message: '' };

  constructor() {
    // Mỗi lần mở: nạp dữ liệu ban đầu (trống hoặc thư trả lời/chuyển tiếp)
    effect(() => {
      if (this.visible()) {
        const d = this.initialData();
        this.data = { to: d.to ?? '', subject: d.subject ?? '', message: d.message ?? '' };
      }
    });
  }

  close(): void {
    this.visible.set(false);
    this.closed.emit();
  }

  sendEmail(): void {
    this.send.emit({ ...this.data });
    this.close();
  }
}
