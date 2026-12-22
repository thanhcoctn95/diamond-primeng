import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import {
  NotificationToastComponent,
  normalToast,
} from '../../shared/components/notification-toast/notification-toast.component';
import {
  ACTION_TOAST,
  BASIC_TOAST,
  CUSTOM_TOAST,
  INLINE_MESSAGES,
  MESSAGES,
  SEVERITY_TOASTS,
  SeverityToastDemo,
} from '../../mock/uikit/message.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-message',
  standalone: true,
  imports: [NgTemplateOutlet, ButtonModule, InputMaskModule, InputTextModule, MessageModule, CustomButtonComponent, NotificationToastComponent],
  providers: [MessageService],
  template: `
    <!-- Toast hosts (mỗi demo 1 key) -->
    <app-notification-toast key="basic" />
    <app-notification-toast key="custom" [messageTemplate]="customTpl" />
    <app-notification-toast key="expanded" mode="expanded" />
    <app-notification-toast key="action" [messageTemplate]="actionTpl" />

    <ng-template #customTpl let-message>
      <div class="space-y-2 w-full">
        <div>
          <h1 class="text-sm! m-0! font-medium! text-surface-900 dark:text-surface-0 leading-6">
            {{ custom.title }} <a class="cursor-pointer underline! hover:opacity-75">{{ custom.titleLink }}</a>
          </h1>
          <p class="text-surface-500 mt-1 text-sm">
            {{ custom.text }} <a class="cursor-pointer underline! hover:opacity-75">{{ custom.textLink }}</a>
          </p>
        </div>
        <div class="flex items-center mt-3 gap-2">
          <button
            type="button"
            class="font-medium px-2 py-1.5 text-xs rounded-md border border-surface-200 dark:border-surface-700 hover:bg-surface-50 active:bg-surface-100 dark:hover:bg-surface-800 dark:active:bg-surface-700 text-surface-500 dark:text-surface-400"
            (click)="messageService.clear('custom')"
          >
            {{ custom.dismiss }}
          </button>
          <button
            type="button"
            class="font-medium px-2 py-1.5 text-xs rounded-md border border-indigo-500/25 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/75 dark:hover:bg-indigo-950 text-indigo-500 dark:text-indigo-400"
            (click)="messageService.clear('custom')"
          >
            {{ custom.action }}
          </button>
        </div>
      </div>
    </ng-template>

    <ng-template #actionTpl let-message let-close="close">
      <div class="app-toast-message-text">
        <div class="app-toast-summary">{{ message.summary }}</div>
        <div class="app-toast-detail">{{ message.detail }}</div>
        <button pButton type="button" size="small" class="mt-3 self-start" (click)="close()">{{ action.action }}</button>
      </div>
    </ng-template>

    <div class="flex flex-col md:flex-row gap-8">
      <div class="md:w-1/2">
        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Toast</div>
          <div class="flex flex-wrap gap-2">
            <app-custom-button label="Create toast" [outlined]="true" (clicked)="showBasic('basic')" />
          </div>
        </div>

        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Severity</div>
          <div class="flex flex-wrap gap-2">
            @for (s of severities; track s.label) {
              <app-custom-button [label]="s.label" [severity]="s.buttonSeverity" [outlined]="true" (clicked)="showSeverity(s)" />
            }
          </div>
        </div>

        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Custom</div>
          <div class="flex flex-wrap gap-2">
            <app-custom-button label="Custom toast" [outlined]="true" (clicked)="showCustom()" />
          </div>
        </div>

        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Expanded Mode</div>
          <div class="flex flex-wrap gap-2">
            <app-custom-button label="Create toast" [outlined]="true" (clicked)="showBasic('expanded')" />
          </div>
        </div>

        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Action</div>
          <div class="flex flex-wrap gap-2">
            <app-custom-button label="Create toast with action" [outlined]="true" (clicked)="showAction()" />
          </div>
        </div>

        <div class="card">
          <div class="font-semibold text-xl mb-4">Inline</div>
          <div class="flex">
            <div class="flex flex-col gap-4">
              <p-message severity="error" icon="pi pi-times-circle" styleClass="mb-2">{{ inline.banner }}</p-message>
              <div class="flex flex-col gap-1">
                <input pInputText [placeholder]="inline.usernamePlaceholder" [invalid]="true" />
                <p-message severity="error" variant="simple" size="small">{{ inline.usernameError }}</p-message>
              </div>
              <div class="flex flex-col gap-1">
                <p-inputmask [mask]="inline.phoneMask" [placeholder]="inline.phonePlaceholder" [invalid]="true" />
                <p-message severity="error" variant="simple" size="small">{{ inline.phoneError }}</p-message>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="md:w-1/2">
        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Message</div>
          <div class="max-w-md space-y-4">
            @for (m of messages; track m.severity) {
              <p-message [severity]="m.severity" [icon]="m.icon" [closable]="true">{{ m.text }}</p-message>
            }
          </div>
        </div>

        <div class="card mb-8!">
          <div class="font-semibold text-xl mb-4">Outlined</div>
          <div class="max-w-sm space-y-4">
            @for (m of messages; track m.severity) {
              <p-message [severity]="m.severity" [icon]="m.icon" variant="outlined" [closable]="true">
                <ng-container *ngTemplateOutlet="linked; context: { $implicit: m }" />
              </p-message>
            }
          </div>
        </div>

        <div class="card">
          <div class="font-semibold text-xl mb-4">Simple</div>
          <div class="max-w-sm space-y-4">
            @for (m of messages; track m.severity) {
              <p-message [severity]="m.severity" [icon]="m.icon" variant="simple" [closable]="true">
                <ng-container *ngTemplateOutlet="linked; context: { $implicit: m }" />
              </p-message>
            }
          </div>
        </div>
      </div>
    </div>

    <ng-template #linked let-m>{{ m.pre }}@if (m.link) {<a href="" class="decoration-1! underline!" (click)="$event.preventDefault()">{{ m.link }}</a>}{{ m.post }}</ng-template>
  `,
  styles: `
    /* Diamond dùng icon SVG 14px trong p-message */
    :host ::ng-deep .p-message .p-message-icon {
      font-size: 1rem;
      width: 1rem;
      height: 1rem;
    }
  `,
})
export class MessagesDemo {
  readonly messageService = inject(MessageService);

  readonly severities = SEVERITY_TOASTS;
  readonly custom = CUSTOM_TOAST;
  readonly action = ACTION_TOAST;
  readonly inline = INLINE_MESSAGES;
  readonly messages = MESSAGES;

  showBasic(key: 'basic' | 'expanded'): void {
    this.messageService.add(normalToast({ key, ...BASIC_TOAST }));
  }

  showSeverity(s: SeverityToastDemo): void {
    this.messageService.add({ key: 'basic', severity: s.severity, summary: s.summary, detail: s.detail });
  }

  showCustom(): void {
    this.messageService.add(
      normalToast({ key: 'custom', closable: false, styleClass: 'bg-surface-0! border-surface! dark:bg-surface-900!' }),
    );
  }

  showAction(): void {
    this.messageService.add(normalToast({ key: 'action', summary: ACTION_TOAST.summary, detail: ACTION_TOAST.detail }));
  }
}
