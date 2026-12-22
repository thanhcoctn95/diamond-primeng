import { Component, computed, inject, signal, TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Menu, MenuModule } from 'primeng/menu';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { MAIL_CATEGORY_ITEMS, MAIL_MENU_ITEMS, MailItem } from '../../../mock/apps-comm/mail.mock';
import { CustomTableComponent } from '../../../shared/components/custom-table/custom-table.component';
import { ComposeData, ComposeDialog } from './compose-dialog';
import { MailService, mailAvatarColor, mailInitials } from './mail.service';

type MailView = 'Inbox' | 'Starred' | 'Important' | 'Sent' | 'Archived' | 'Spam' | 'Trash';

const VIEW_FILTERS: Record<MailView, (e: MailItem) => boolean> = {
  Inbox: (e) => !e.sent && !e.deleted && !e.spam && !e.archived,
  Starred: (e) => e.starred && !e.deleted && !e.spam,
  Important: (e) => e.important && !e.deleted && !e.spam,
  Sent: (e) => !!e.sent && !e.deleted,
  Archived: (e) => e.archived && !e.deleted,
  Spam: (e) => e.spam && !e.deleted,
  Trash: (e) => e.deleted,
};

/** Apps / Mail / Inbox – 1:1 với Diamond (/apps/mail/inbox). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-mail-inbox',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    FormsModule,
    AvatarModule,
    ButtonModule,
    DrawerModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MenuModule,
    PaginatorModule,
    TagModule,
    TooltipModule,
    ComposeDialog,
    CustomTableComponent,
  ],
  template: `
    <div class="flex h-full relative card">
      <div class="hidden lg:flex w-[244px] bg-surface-0 dark:bg-surface-900 border-r border-surface-200 dark:border-surface-700 flex-col">
        <div class="px-4 py-5 border-b border-surface-200 dark:border-surface-700 h-[4.28rem]">
          <h2 class="text-lg font-medium text-surface-950 dark:text-surface-0">Mails</h2>
        </div>
        <div class="p-4 flex flex-col gap-6">
          <ng-container *ngTemplateOutlet="sideMenu; context: { $implicit: false }" />
        </div>
      </div>

      <div class="flex-1 flex flex-col h-full overflow-hidden">
        <div class="px-4 md:px-5 py-4 border-b border-surface-200 dark:border-surface-700 h-auto lg:h-[4.28rem]">
          <div class="flex items-center gap-3 md:gap-4">
            <button pButton severity="secondary" [outlined]="true" aria-label="Open mail menu" class="lg:hidden! shrink-0" (click)="showMenuDrawer = !showMenuDrawer">
              <i class="pi pi-bars" pButtonIcon></i>
            </button>
            @if (selectedEmails().length > 0) {
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-sm text-surface-600 dark:text-surface-300 font-medium">{{ selectedEmails().length }} selected</span>
                <button pButton severity="secondary" size="small" [outlined]="true" pTooltip="Bulk actions" aria-label="Bulk actions" (click)="bulkMenu.toggle($event)">
                  <i class="pi pi-ellipsis-v" pButtonIcon></i>
                </button>
              </div>
            }
            <div class="flex-1 flex items-center justify-between gap-3" [class.opacity-50]="selectedEmails().length > 0">
              <p-iconfield iconPosition="left" class="flex-1 max-w-full sm:max-w-[296px]">
                <p-inputicon class="pi pi-search" />
                <input pInputText placeholder="Search mail" class="w-full" [ngModel]="searchQuery()" (ngModelChange)="searchQuery.set($event); first.set(0)" />
              </p-iconfield>
              <div class="flex items-center gap-2 md:gap-3 shrink-0">
                <button pButton severity="secondary" [outlined]="true" class="hidden! xl:flex!" (click)="showCompose.set(true)">
                  <i class="pi pi-plus" pButtonIcon></i><span pButtonLabel>Compose New</span>
                </button>
                <button pButton severity="secondary" [outlined]="true" aria-label="Compose New" class="xl:hidden!" (click)="showCompose.set(true)">
                  <i class="pi pi-plus" pButtonIcon></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-1 flex flex-col min-h-0">
          <!-- display: contents: p-table là con trực tiếp của khối flex (scrollHeight="flex") như Diamond -->
          <app-custom-table
            class="contents"
            [data]="paginatedEmails()"
            [columns]="columns()"
            [config]="tableConfig"
            [showToolbar]="false"
            [showColumnSelector]="false"
            [selectedItems]="selectedEmails()"
            (selectedItemsChange)="selectedEmails.set($event)"
            (rowClick)="openEmail($event)"
          >
            <ng-template #actionsTemplate let-mail>
              <button pButton severity="secondary" size="small" [text]="true" aria-label="Star" [class.text-yellow-500]="mail.starred" (click)="mailService.toggleStar(mail.id)">
                <i [class]="mail.starred ? 'pi pi-star-fill' : 'pi pi-star'" pButtonIcon></i>
              </button>
              <button
                pButton
                severity="secondary"
                size="small"
                [text]="true"
                aria-label="Mark as important"
                [class.text-orange-500]="mail.important"
                (click)="mailService.toggleImportant(mail.id)"
              >
                <i [class]="mail.important ? 'pi pi-bookmark-fill' : 'pi pi-bookmark'" pButtonIcon></i>
              </button>
              <button pButton severity="secondary" size="small" [text]="true" aria-label="More actions" (click)="toggleActionMenu($event, mail)">
                <i class="pi pi-ellipsis-v" pButtonIcon></i>
              </button>
            </ng-template>
          </app-custom-table>
          <ng-template #fromCell let-mail>
            <div class="flex items-center gap-4">
              <div class="relative" [class.opacity-60]="mail.read">
                @if (mail.avatar && mail.avatar.startsWith('/')) {
                  <p-avatar [image]="mail.avatar" shape="square" class="w-8 h-8" styleClass="mail-avatar-img" />
                } @else {
                  <p-avatar [label]="mail.avatar || initials(mail.sender)" shape="square" [class]="avatarColor(mail.sender)" />
                }
                @if (!mail.read) {
                  <div class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-surface-0 dark:border-surface-800"></div>
                }
              </div>
              <span class="font-medium text-surface-900 dark:text-surface-0">{{ mail.sent ? 'To: ' + mail.to : mail.sender }}</span>
            </div>
          </ng-template>
          <ng-template #timeCell let-mail>
            <span class="text-sm text-surface-500 dark:text-surface-400" [class.opacity-60]="mail.read">{{ mail.time }}</span>
          </ng-template>
          <ng-template #messageCell let-mail>
            <div
              class="flex items-end gap-2 w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-[400px] xl:max-w-[500px] 2xl:max-w-[600px]"
              [class.opacity-60]="mail.read"
            >
              <span class="font-normal text-surface-900 dark:text-surface-0 text-sm whitespace-nowrap">{{ mail.subject }}</span>
              <span class="flex-1 text-surface-500 dark:text-surface-400 text-sm truncate">{{ mail.preview }}</span>
            </div>
          </ng-template>
          <ng-template #tagCell let-mail>
            @if (mail.tag) {
              <p-tag severity="secondary" class="text-xs" [class.opacity-60]="mail.read" [value]="mail.tag" />
            }
          </ng-template>
          <div class="p-4 border-t border-surface-200 dark:border-surface-700 flex justify-between items-center">
            <span class="text-sm text-surface-500 dark:text-surface-400">Shows {{ shownCount() }} results of {{ filteredEmails().length }}</span>
            <p-paginator
              [rows]="rows"
              [totalRecords]="filteredEmails().length"
              [first]="first()"
              [showFirstLastIcon]="true"
              styleClass="bg-transparent border-0"
              (onPageChange)="onPageChange($event)"
            />
          </div>
        </div>
      </div>

      <p-menu #actionMenu [model]="actionMenuItems()" [popup]="true" appendTo="body" />
      <p-menu #bulkMenu [model]="bulkMenuItems()" [popup]="true" appendTo="body" />

      <p-drawer header="Mails" position="left" [(visible)]="showMenuDrawer" ariaCloseLabel="Close" styleClass="w-[280px]">
        <div class="flex flex-col gap-6">
          <ng-container *ngTemplateOutlet="sideMenu; context: { $implicit: true }" />
        </div>
      </p-drawer>

      <app-compose-dialog [(visible)]="showCompose" (send)="sendEmail($event)" />
    </div>

    <ng-template #sideMenu let-inDrawer>
      <div class="flex flex-col gap-4">
        <div class="text-sm font-medium text-surface-500 dark:text-surface-400 uppercase">Menu</div>
        <div class="flex flex-col gap-1">
          @for (item of menuItems(); track item.label) {
            <ng-container *ngTemplateOutlet="navItem; context: { $implicit: item, active: selectedMenu() === item.label, inDrawer: inDrawer, category: false }" />
          }
        </div>
      </div>
      <div class="h-px bg-surface-200 dark:bg-surface-700"></div>
      <div class="flex flex-col gap-4">
        <div class="text-sm font-medium text-surface-500 dark:text-surface-400 uppercase">Categories</div>
        <div class="flex flex-col gap-1">
          @for (item of categoryItems(); track item.label) {
            <ng-container *ngTemplateOutlet="navItem; context: { $implicit: item, active: selectedCategory() === item.label, inDrawer: inDrawer, category: true }" />
          }
        </div>
      </div>
    </ng-template>

    <ng-template #navItem let-item let-active="active" let-inDrawer="inDrawer" let-category="category">
      <div
        class="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors"
        [class]="active ? 'bg-primary text-surface-0 dark:text-surface-900 shadow-sm' : 'text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700'"
        (click)="category ? selectCategory(item.label) : selectMenu(item.label); inDrawer ? (showMenuDrawer = false) : null"
      >
        <i class="text-xs" [class]="item.icon"></i>
        <span class="flex-1 text-base font-medium">{{ item.label }}</span>
        @if (item.count > 0) {
          <div
            class="px-2 py-1 rounded-sm text-sm font-semibold text-xs"
            [class]="active ? 'bg-white text-primary-600' : 'bg-surface-200 dark:bg-surface-600 text-surface-900 dark:text-surface-100'"
          >
            {{ item.count }}
          </div>
        }
      </div>
    </ng-template>
  `,
  styles: `
    :host ::ng-deep .mail-avatar-img img {
      border-radius: var(--p-border-radius-lg, 0.5rem);
    }
  `,
})
export class MailInbox {
  readonly mailService = inject(MailService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly actionMenu = viewChild.required<Menu>('actionMenu');
  private readonly fromCell = viewChild.required<TemplateRef<unknown>>('fromCell');
  private readonly timeCell = viewChild.required<TemplateRef<unknown>>('timeCell');
  private readonly messageCell = viewChild.required<TemplateRef<unknown>>('messageCell');
  private readonly tagCell = viewChild.required<TemplateRef<unknown>>('tagCell');

  /** Bảng thư: app-custom-table (variant 'plain'), phân trang ngoài bảng bằng p-paginator như Diamond. */
  readonly tableConfig = {
    variant: 'plain',
    dataKey: 'id',
    paginator: false,
    scrollable: true,
    scrollHeight: 'flex',
    styleClass: 'mail-table',
    rowClass: 'cursor-pointer',
    showTooltip: false,
    emptyMessage: false,
    actionsHeader: '',
    actionsStyle: { width: '120px' },
    actionsClass: 'flex gap-1',
  };

  readonly columns = computed(() => [
    { field: 'sender', header: 'From', sortable: false, style: { width: '220px' }, type: 'custom', customTemplate: this.fromCell() },
    { field: 'time', header: 'Time', sortable: false, style: { width: '120px' }, type: 'custom', customTemplate: this.timeCell() },
    { field: 'subject', header: 'Message', sortable: false, type: 'custom', customTemplate: this.messageCell() },
    { field: 'tag', header: '', sortable: false, type: 'custom', customTemplate: this.tagCell() },
  ]);

  readonly rows = 15;
  readonly first = signal(0);
  readonly searchQuery = signal('');
  readonly selectedMenu = signal<MailView | null>('Inbox');
  readonly selectedCategory = signal<string | null>(null);
  readonly showCompose = signal(false);
  readonly actionTarget = signal<MailItem | null>(null);
  readonly selectedEmails = signal<MailItem[]>([]);
  showMenuDrawer = false;

  readonly emails = this.mailService.emails;

  readonly baseEmails = computed(() => {
    const menu = this.selectedMenu();
    const cat = this.selectedCategory();
    const all = this.emails();
    if (menu) return all.filter(VIEW_FILTERS[menu]);
    if (cat) return all.filter((e) => e.category === cat && VIEW_FILTERS.Inbox(e));
    return all.filter(VIEW_FILTERS.Inbox);
  });
  readonly filteredEmails = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    return q ? this.baseEmails().filter((e) => e.sender.toLowerCase().includes(q)) : this.baseEmails();
  });
  readonly paginatedEmails = computed(() => this.filteredEmails().slice(this.first(), this.first() + this.rows));
  readonly shownCount = computed(() => Math.min(this.first() + this.rows, this.filteredEmails().length));

  /** Số thư chưa đọc theo từng mục (như Diamond; Sent luôn 0). */
  readonly menuItems = computed(() =>
    MAIL_MENU_ITEMS.map((m) => ({
      ...m,
      count: m.label === 'Sent' ? 0 : this.emails().filter((e) => VIEW_FILTERS[m.label as MailView](e) && !e.read).length,
    })),
  );
  readonly categoryItems = computed(() =>
    MAIL_CATEGORY_ITEMS.map((c) => ({
      ...c,
      count: this.emails().filter((e) => e.category === c.label && VIEW_FILTERS.Inbox(e) && !e.read).length,
    })),
  );

  readonly actionMenuItems = computed<MenuItem[]>(() => {
    const t = this.actionTarget();
    const id = t?.id ?? -1;
    if (t?.deleted) return [{ label: 'Recover', icon: 'pi pi-replay', command: () => this.mailService.recover(id) }];
    return [
      { label: 'Forward', icon: 'pi pi-reply', command: () => {} },
      {
        label: t?.archived ? 'Unarchive' : 'Archive',
        icon: t?.archived ? 'pi pi-replay' : 'pi pi-inbox',
        command: () => (t?.archived ? this.mailService.unarchive(id) : this.mailService.archive(id)),
      },
      { label: 'Spam', icon: 'pi pi-ban', command: () => this.mailService.markAsSpam(id) },
      { label: 'Delete', icon: 'pi pi-trash', command: () => this.mailService.delete(id) },
    ];
  });

  constructor() {
    const view = this.route.snapshot.queryParams['view'];
    if (view) {
      if (MAIL_MENU_ITEMS.some((m) => m.label === view)) this.selectMenu(view);
      else if (MAIL_CATEGORY_ITEMS.some((c) => c.label === view)) this.selectCategory(view);
    }
  }

  initials = mailInitials;
  avatarColor = mailAvatarColor;

  selectMenu(label: MailView): void {
    this.selectedMenu.set(label);
    this.selectedCategory.set(null);
    this.first.set(0);
  }

  selectCategory(label: string): void {
    this.selectedCategory.set(label);
    this.selectedMenu.set(null);
    this.first.set(0);
  }

  onPageChange(e: PaginatorState): void {
    this.first.set(e.first ?? 0);
  }

  toggleActionMenu(event: Event, mail: MailItem): void {
    this.actionTarget.set(mail);
    this.actionMenu().toggle(event);
  }

  openEmail(mail: MailItem): void {
    if (!mail.read) this.mailService.markAsRead(mail.id);
    const from = this.selectedMenu() || this.selectedCategory() || 'Inbox';
    this.router.navigate(['/apps/mail/detail', mail.id], { queryParams: { from } });
  }

  sendEmail(data: ComposeData): void {
    this.mailService.send(data);
  }

  /** Menu thao tác hàng loạt theo các thư đang chọn (như Diamond). */
  readonly bulkMenuItems = computed<MenuItem[]>(() => {
    const sel = this.selectedEmails();
    const run = (fn: (id: number) => void) => () => {
      this.selectedEmails().forEach((e) => fn(e.id));
      this.selectedEmails.set([]);
    };
    const s = this.mailService;
    if (this.selectedMenu() === 'Trash' || sel.some((e) => e.deleted)) {
      return [{ label: 'Recover', icon: 'pi pi-replay', command: run((id) => s.recover(id)) }];
    }
    const items: MenuItem[] = [
      { label: 'Mark as Read', icon: 'pi pi-eye', command: run((id) => s.markAsRead(id)) },
      { label: 'Mark as Unread', icon: 'pi pi-eye-slash', command: run((id) => s.markAsUnread(id)) },
      { separator: true },
      { label: 'Star', icon: 'pi pi-star', command: run((id) => s.update(id, { starred: true })) },
      { label: 'Unstar', icon: 'pi pi-star-fill', command: run((id) => s.update(id, { starred: false })) },
      { separator: true },
      { label: 'Mark as Important', icon: 'pi pi-bookmark', command: run((id) => s.update(id, { important: true })) },
      { label: 'Mark as Not Important', icon: 'pi pi-bookmark-fill', command: run((id) => s.update(id, { important: false })) },
      { separator: true },
    ];
    if (sel.some((e) => !e.archived)) items.push({ label: 'Archive', icon: 'pi pi-inbox', command: run((id) => s.archive(id)) });
    if (sel.some((e) => e.archived)) items.push({ label: 'Unarchive', icon: 'pi pi-replay', command: run((id) => s.unarchive(id)) });
    items.push({ label: 'Mark as Spam', icon: 'pi pi-ban', command: run((id) => s.markAsSpam(id)) });
    items.push({ label: 'Delete', icon: 'pi pi-trash', command: run((id) => s.delete(id)) });
    return items;
  });
}
