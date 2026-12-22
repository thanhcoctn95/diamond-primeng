import { Component, computed, inject, signal, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { Menu, MenuModule } from 'primeng/menu';
import { Popover, PopoverModule } from 'primeng/popover';
import { TextareaModule } from 'primeng/textarea';
import { TooltipModule } from 'primeng/tooltip';
import { MAIL_CURRENT_USER, MailThreadItem } from '../../../mock/apps-comm/mail.mock';
import { MailService, mailInitials } from './mail.service';

/** Apps / Mail / Detail – 1:1 với Diamond (/apps/mail/detail/:id). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-mail-detail',
  standalone: true,
  imports: [FormsModule, AvatarModule, ButtonModule, MenuModule, PopoverModule, TextareaModule, TooltipModule],
  template: `
    <div class="w-full h-full flex flex-col bg-surface-0 dark:bg-surface-900 card">
      <div class="px-4 md:px-6 py-4 border-b border-surface-200 dark:border-surface-700 flex justify-between items-center bg-surface-0 dark:bg-surface-900">
        <div class="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
          <button pButton severity="secondary" [text]="true" aria-label="Back" (click)="goBack()"><i class="pi pi-arrow-left" pButtonIcon></i></button>
          <div class="flex flex-col min-w-0">
            <h1 class="text-surface-900 dark:text-surface-0 text-lg font-medium truncate">{{ email()?.subject }}</h1>
            <span class="text-surface-500 dark:text-surface-400 text-sm">{{ threadCount() }} {{ threadCount() === 1 ? 'message' : 'messages' }}</span>
          </div>
        </div>
        <div class="flex items-center gap-2 md:gap-3 shrink-0">
          <button pButton severity="secondary" [text]="true" pTooltip="Star" aria-label="Star" [class.text-yellow-500]="email()?.starred" (click)="toggleStar()">
            <i [class]="email()?.starred ? 'pi pi-star-fill' : 'pi pi-star'" pButtonIcon></i>
          </button>
          <button pButton severity="secondary" [text]="true" pTooltip="Mark as important" aria-label="Mark as important" [class.text-orange-500]="email()?.important" (click)="toggleImportant()">
            <i [class]="email()?.important ? 'pi pi-bookmark-fill' : 'pi pi-bookmark'" pButtonIcon></i>
          </button>
          <button pButton severity="secondary" [text]="true" pTooltip="More actions" aria-label="More actions" (click)="actionMenu.toggle($event)">
            <i class="pi pi-ellipsis-v" pButtonIcon></i>
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto">
        <div class="px-4 md:px-6">
          @for (msg of email()?.thread || []; track msg.id; let i = $index; let last = $last) {
            <div class="message-card flow-root">
              <div class="my-4 bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-lg overflow-hidden">
                <div class="p-3 md:p-6 border-b border-surface-200 dark:border-surface-700">
                  <!-- Mobile -->
                  <div class="block md:hidden">
                    <div class="flex items-start gap-3 mb-3">
                      @if (msg.avatar && msg.avatar.startsWith('/')) {
                        <p-avatar [image]="msg.avatar" size="normal" class="w-8 h-8 shrink-0 mail-avatar-img" />
                      } @else {
                        <p-avatar [label]="msg.avatar || initials(msg.sender)" size="normal" class="w-8 h-8 shrink-0 bg-primary-100 text-primary-600!" />
                      }
                      <div class="flex-1 min-w-0">
                        <div class="flex items-center justify-between">
                          <span class="text-surface-900 dark:text-surface-0 font-medium truncate">{{ msg.sender }}</span>
                          <span class="text-xs text-surface-500 dark:text-surface-400 shrink-0 ml-2">{{ msg.time }}</span>
                        </div>
                        <div class="text-sm text-surface-500 dark:text-surface-400 truncate">&lt;{{ msg.email }}&gt;</div>
                        <div class="flex items-center justify-between mt-1">
                          <div class="flex items-center gap-1 text-sm text-surface-500 dark:text-surface-400">
                            <span>to {{ recipientOf(msg) }}</span>
                            <button pButton size="small" severity="secondary" [text]="true" aria-label="Recipient details" class="p-1 w-4 h-4" (click)="recipient.toggle($event)">
                              <i class="pi pi-chevron-down" pButtonIcon></i>
                            </button>
                          </div>
                          <div class="flex items-center gap-1">
                            <button pButton size="small" severity="secondary" [text]="true" pTooltip="Reply" aria-label="Reply" class="w-6 h-6" (click)="showReply = !showReply">
                              <i class="pi pi-reply flip-icon-horizontal" pButtonIcon></i>
                            </button>
                            <button pButton size="small" severity="secondary" [text]="true" pTooltip="More actions" aria-label="More actions" class="w-6 h-6" (click)="actionMenu.toggle($event)">
                              <i class="pi pi-ellipsis-v" pButtonIcon></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <!-- Desktop -->
                  <div class="hidden md:block">
                    <div class="flex items-start justify-between gap-4">
                      <div class="flex items-start gap-3">
                        @if (msg.avatar && msg.avatar.startsWith('/')) {
                          <p-avatar [image]="msg.avatar" size="normal" class="w-10 h-10 shrink-0 mail-avatar-img" />
                        } @else {
                          <p-avatar [label]="msg.avatar || initials(msg.sender)" size="normal" class="w-10 h-10 shrink-0 bg-primary-100 text-primary-600!" />
                        }
                        <div class="flex flex-col gap-1">
                          <div class="flex items-center gap-2">
                            <span class="text-surface-900 dark:text-surface-0 font-medium">{{ msg.sender }}</span>
                            <span class="text-surface-500 dark:text-surface-400 text-sm">&lt;{{ msg.email }}&gt;</span>
                          </div>
                          <div class="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
                            <span>to {{ recipientOf(msg) }}</span>
                            <button pButton size="small" severity="secondary" [text]="true" aria-label="Recipient details" class="p-1 w-5 h-5" (click)="recipient.toggle($event)">
                              <i class="pi pi-chevron-down" pButtonIcon></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div class="flex items-center gap-2">
                        <span class="text-sm text-surface-500 dark:text-surface-400">{{ msg.time }}</span>
                        <div class="flex items-center gap-1">
                          <button pButton size="small" severity="secondary" [text]="true" pTooltip="Reply" aria-label="Reply" (click)="showReply = !showReply">
                            <i class="pi pi-reply flip-icon-horizontal" pButtonIcon></i>
                          </button>
                          <button pButton size="small" severity="secondary" [text]="true" pTooltip="More actions" aria-label="More actions" (click)="actionMenu.toggle($event)">
                            <i class="pi pi-ellipsis-v" pButtonIcon></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="p-3 md:p-6">
                  <div
                    class="text-sm md:text-base text-surface-700 dark:text-surface-300 leading-relaxed wrap-break-word overflow-hidden"
                    [innerHTML]="msg.content || email()?.fullContent"
                  ></div>
                </div>
                @if (last) {
                  <div class="px-3 md:px-6 pb-3 md:pb-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <button pButton severity="secondary" size="small" [outlined]="true" class="w-full sm:w-auto" (click)="showReply = !showReply">
                      <i class="pi pi-reply flip-icon-horizontal" pButtonIcon></i><span pButtonLabel>Reply</span>
                    </button>
                    <button pButton severity="secondary" size="small" [outlined]="true" class="w-full sm:w-auto">
                      <i class="pi pi-reply" pButtonIcon></i><span pButtonLabel>Forward</span>
                    </button>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>

      @if (showReply) {
        <div class="px-3 md:px-6 mb-4 md:mb-6">
          <div class="bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-lg shadow-sm">
            <div class="p-3 md:p-4 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between">
              <div class="flex items-center gap-2 md:gap-3 min-w-0">
                <p-avatar [image]="user.avatar" size="normal" class="w-6 h-6 md:w-8 md:h-8 shrink-0 mail-avatar-img" />
                <div class="min-w-0">
                  <div class="text-surface-900 dark:text-surface-0 font-medium text-sm md:text-base">{{ user.name }}</div>
                  <div class="text-xs md:text-sm text-surface-500 dark:text-surface-400 truncate">to {{ email()?.sender }}</div>
                </div>
              </div>
              <button pButton severity="secondary" size="small" [text]="true" aria-label="Close" class="shrink-0" (click)="showReply = false"><i class="pi pi-times" pButtonIcon></i></button>
            </div>
            <div class="p-3 md:p-4">
              <textarea pTextarea placeholder="Type your reply..." class="w-full border-0 resize-none text-sm md:text-base shadow-none!" [rows]="6" [(ngModel)]="replyMessage"></textarea>
            </div>
            <div class="p-3 md:p-4 border-t border-surface-200 dark:border-surface-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0">
              <div class="flex items-center gap-1 justify-center sm:justify-start">
                <button pButton size="small" severity="secondary" [text]="true" pTooltip="Attach files" aria-label="Attach files"><i class="pi pi-paperclip" pButtonIcon></i></button>
                <button pButton size="small" severity="secondary" [text]="true" pTooltip="Insert photo" aria-label="Insert photo"><i class="pi pi-image" pButtonIcon></i></button>
                <button pButton size="small" severity="secondary" [text]="true" pTooltip="Insert link" aria-label="Insert link" class="hidden sm:inline-flex"><i class="pi pi-link" pButtonIcon></i></button>
                <button pButton size="small" severity="secondary" [text]="true" pTooltip="Insert emoji" aria-label="Insert emoji" class="hidden sm:inline-flex"><i class="pi pi-face-smile" pButtonIcon></i></button>
              </div>
              <div class="flex items-center gap-2">
                <button pButton class="w-full sm:w-auto" (click)="sendReply()"><i class="pi pi-send" pButtonIcon></i><span pButtonLabel>Send</span></button>
              </div>
            </div>
          </div>
        </div>
      }

      <div class="p-3 md:p-6 border-t border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900">
        <button pButton severity="secondary" [outlined]="true" class="w-full sm:w-auto" (click)="showReply = true">
          <i class="pi pi-reply flip-icon-horizontal" pButtonIcon></i><span pButtonLabel>Reply</span>
        </button>
      </div>
    </div>

    <p-menu #actionMenu [model]="actionMenuItems()" [popup]="true" appendTo="body" />
    <p-popover #recipient styleClass="w-80">
      <div class="p-4">
        <div class="flex items-center gap-3 mb-4">
          <p-avatar [label]="initials(email()?.sender || '')" size="normal" class="w-10 h-10 bg-primary-100 text-primary-600" />
          <div>
            <div class="font-medium text-surface-900 dark:text-surface-0">{{ email()?.sender }}</div>
            <div class="text-sm text-surface-500 dark:text-surface-400">&lt;{{ email()?.email }}&gt;</div>
          </div>
        </div>
        <div class="space-y-2 text-sm">
          <div><strong>From:</strong> {{ email()?.sender }} &lt;{{ email()?.email }}&gt;</div>
          <div><strong>To:</strong> {{ email()?.sent ? email()?.to : 'Robert Fox' }}</div>
          <div><strong>Date:</strong> {{ email()?.thread?.[0]?.time }}</div>
          <div><strong>Subject:</strong> {{ email()?.subject }}</div>
        </div>
      </div>
    </p-popover>
  `,
  styles: `
    .flip-icon-horizontal {
      transform: scaleX(-1);
    }
    :host ::ng-deep .mail-avatar-img img {
      border-radius: var(--p-border-radius-lg, 0.5rem);
    }
  `,
})
export class MailDetail {
  private readonly mailService = inject(MailService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly recipient = viewChild.required<Popover>('recipient');
  readonly menu = viewChild.required<Menu>('actionMenu');

  readonly user = MAIL_CURRENT_USER;
  readonly emailId = signal<number>(Number(this.route.snapshot.params['id']));
  readonly fromView = this.route.snapshot.queryParams['from'] || 'Inbox';
  showReply = false;
  replyMessage = '';

  readonly email = computed(() => {
    this.mailService.emails();
    return this.mailService.getById(this.emailId());
  });
  readonly threadCount = computed(() => this.email()?.thread?.length || 1);

  readonly actionMenuItems = computed<MenuItem[]>(() => {
    const e = this.email();
    if (e?.deleted) return [{ label: 'Recover', icon: 'pi pi-replay', command: () => this.act((id) => this.mailService.recover(id), true) }];
    return [
      { label: 'Forward', icon: 'pi pi-reply', command: () => {} },
      {
        label: e?.archived ? 'Unarchive' : 'Archive',
        icon: e?.archived ? 'pi pi-replay' : 'pi pi-inbox',
        command: () => (e?.archived ? this.act((id) => this.mailService.unarchive(id), false) : this.act((id) => this.mailService.archive(id), true)),
      },
      { label: 'Mark as Spam', icon: 'pi pi-ban', command: () => this.act((id) => this.mailService.markAsSpam(id), true) },
      { label: 'Delete', icon: 'pi pi-trash', command: () => this.act((id) => this.mailService.delete(id), true) },
    ];
  });

  initials = mailInitials;

  recipientOf(msg: MailThreadItem): string {
    const e = this.email();
    if (e?.sent) return e.to || '';
    return msg.sender === this.user.name ? e?.sender || '' : this.user.name;
  }

  private act(fn: (id: number) => void, back: boolean): void {
    const e = this.email();
    if (!e) return;
    fn(e.id);
    if (back) this.goBack();
  }

  goBack(): void {
    this.router.navigate(['/apps/mail/inbox'], { queryParams: { view: this.fromView } });
  }

  toggleStar(): void {
    const e = this.email();
    if (e) this.mailService.toggleStar(e.id);
  }

  toggleImportant(): void {
    const e = this.email();
    if (e) this.mailService.toggleImportant(e.id);
  }

  sendReply(): void {
    const e = this.email();
    const text = this.replyMessage.trim();
    if (e && text) {
      const now = new Date();
      const reply: MailThreadItem = {
        id: Math.max(0, ...e.thread.map((t) => t.id)) + 1,
        sender: this.user.name,
        email: this.user.email,
        avatar: this.user.avatar,
        time: now.toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).replace(',', ''),
        subject: 'Re: ' + e.subject,
        content: text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!).replace(/\n/g, '<br>'),
        isReply: true,
      };
      this.mailService.update(e.id, { thread: [...e.thread, reply] });
    }
    this.showReply = false;
    this.replyMessage = '';
  }
}
