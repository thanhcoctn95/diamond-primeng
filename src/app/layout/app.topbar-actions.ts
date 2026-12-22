import { Component, Injectable, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { KeyClickDirective } from '../shared/directives/key-click.directive';
import { Router } from '@angular/router';
import { BadgeModule } from 'primeng/badge';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { PopoverModule } from 'primeng/popover';
import { RippleModule } from 'primeng/ripple';
import { LayoutService } from './layout.service';
import {
  MOCK_NOTIFICATIONS,
  MOCK_NOTIFICATION_TABS,
  MOCK_PROFILE_IMAGE,
  MOCK_PROFILE_MENU,
  type MockNotification,
  type NotificationTab,
} from '../mock/layout.mock';

/**
 * Trạng thái thông báo dùng chung: Horizontal tạo thêm một AppTopbarActions trong sidebar,
 * nên dữ liệu (đã đọc / tab đang chọn) phải sống ở service thay vì từng instance.
 */
@Injectable({ providedIn: 'root' })
export class NotificationStore {
  readonly tab = signal<NotificationTab>('inbox');
  readonly data = signal(structuredClone(MOCK_NOTIFICATIONS));
}

/** Cụm nút bên phải topbar: tìm kiếm, cấu hình, thông báo, tài khoản, panel phải. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-topbar-actions',
  standalone: true,
  imports: [BadgeModule, OverlayBadgeModule, PopoverModule, RippleModule, KeyClickDirective],
  template: `
    <ul class="topbar-menu">
      <li class="right-sidebar-item">
        <a class="right-sidebar-button" appKeyClick (click)="layout.patch({ searchVisible: true })" aria-label="Search">
          <i class="pi pi-search"></i>
        </a>
      </li>
      <li class="right-sidebar-item">
        <a class="right-sidebar-button" href="https://github.com/thanhcoctn95/diamond-primeng" target="_blank" rel="noopener noreferrer"
           aria-label="GitHub repository" title="GitHub">
          <i class="pi pi-github"></i>
        </a>
      </li>
      <li class="right-sidebar-item">
        <button type="button" class="app-config-button" aria-label="Configurator" (click)="layout.patch({ configSidebarVisible: true })">
          <i class="pi pi-cog"></i>
        </button>
      </li>
      <li class="right-sidebar-item static sm:relative">
        <a class="right-sidebar-button relative z-50" appKeyClick (click)="notifOp.toggle($event)" aria-label="Notifications">
          @if (hasUnread()) {
            <span class="w-2 h-2 rounded-full bg-red-500 absolute top-2 right-2.5"></span>
          }
          <i class="pi pi-bell"></i>
        </a>
        <p-popover #notifOp appendTo="body" styleClass="topbar-popover">
          <div class="w-72 sm:w-88">
            <div class="p-4 flex items-center justify-between border-b border-surface">
              <span class="label-small text-surface-950 dark:text-surface-0">Notifications</span>
              <button type="button" pRipple (click)="markAllRead()"
                      class="py-1 px-2 text-surface-950 dark:text-surface-0 label-xsmall hover:bg-emphasis border border-surface rounded-lg shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)] transition-all cursor-pointer">
                Mark all as read
              </button>
            </div>
            <div class="flex items-center border-b border-surface">
              @for (t of tabs; track t.key) {
                <button type="button" (click)="tab.set(t.key)"
                        class="px-3.5 py-2 inline-flex items-center border-b gap-2 cursor-pointer"
                        [class]="tab() === t.key ? 'border-surface-950 dark:border-surface-0' : 'border-transparent'">
                  <span class="label-small" [class]="tab() === t.key ? 'text-surface-950 dark:text-surface-0' : ''">{{ t.label }}</span>
                  @if (unreadCount(t.key) > 0 && t.key === 'inbox') {
                    <p-badge [value]="unreadCount(t.key)" severity="success" size="small" styleClass="!rounded-md" />
                  }
                </button>
              }
            </div>
            <ul class="flex flex-col divide-y divide-(--p-content-border-color) max-h-80 overflow-auto">
              @for (n of visible(); track n.id) {
                <li>
                  <div class="flex items-center gap-3 px-6 py-3.5 cursor-pointer hover:bg-emphasis transition-all" appKeyClick (click)="read(n)">
                    <p-overlaybadge severity="danger" value="" styleClass="inline-flex">
                      <img [src]="n.image" alt="" class="w-12 h-12 rounded-lg object-cover" />
                    </p-overlaybadge>
                    <div class="flex items-center gap-3 min-w-0">
                      <div class="flex flex-col min-w-0">
                        <span class="label-small text-left text-surface-950 dark:text-surface-0">{{ n.name }}</span>
                        <span class="label-xsmall text-left line-clamp-1">{{ n.text }}</span>
                        <span class="label-xsmall text-left">{{ n.time }}</span>
                      </div>
                      @if (n.unread) {
                        <p-badge severity="success" />
                      }
                    </div>
                  </div>
                </li>
              } @empty {
                <li class="px-6 py-8 text-center label-xsmall">No notifications</li>
              }
            </ul>
          </div>
        </p-popover>
      </li>
      <li class="profile-item static sm:relative">
        <a class="right-sidebar-button" appKeyClick (click)="profileOp.toggle($event)" aria-label="Profile">
          <img [src]="profileImage" alt="Profile" class="w-10 h-10 rounded-lg object-cover" />
        </a>
        <p-popover #profileOp appendTo="body" styleClass="topbar-popover">
          <ul class="flex flex-col gap-1 w-52 p-2">
            @for (m of profileMenu; track m.label) {
              <li>
                <a class="label-small dark:text-surface-400 flex gap-2 py-2 px-2.5 rounded-lg items-center hover:bg-emphasis transition-colors duration-150 cursor-pointer"
                   appKeyClick
                   (click)="profileOp.hide(); onProfile(m)">
                  <i [class]="m.icon"></i><span>{{ m.label }}</span>
                </a>
              </li>
            }
          </ul>
        </p-popover>
      </li>
      <li class="right-sidebar-item">
        <a class="right-sidebar-button" appKeyClick (click)="layout.patch({ rightMenuVisible: true })" aria-label="Right menu">
          <i class="pi pi-align-right"></i>
        </a>
      </li>
    </ul>
  `,
})
export class AppTopbarActions {
  readonly layout = inject(LayoutService);
  private readonly router = inject(Router);

  readonly profileImage = MOCK_PROFILE_IMAGE;
  readonly profileMenu = MOCK_PROFILE_MENU;
  readonly tabs = MOCK_NOTIFICATION_TABS;
  private readonly store = inject(NotificationStore);
  readonly tab = this.store.tab;
  readonly data = this.store.data;

  readonly visible = computed(() => this.data()[this.tab()]);
  readonly hasUnread = computed(() => Object.values(this.data()).some((l) => l.some((n) => n.unread)));

  unreadCount(tab: NotificationTab): number {
    return this.data()[tab].filter((n) => n.unread).length;
  }

  read(n: MockNotification): void {
    this.data.update((d) => ({ ...d, [this.tab()]: d[this.tab()].map((x) => (x.id === n.id ? { ...x, unread: false } : x)) }));
  }

  markAllRead(): void {
    this.data.update((d) => ({ ...d, [this.tab()]: d[this.tab()].map((x) => ({ ...x, unread: false })) }));
  }

  onProfile(m: (typeof MOCK_PROFILE_MENU)[number]): void {
    if (m.logout) this.router.navigate(['/auth/login']);
  }
}
