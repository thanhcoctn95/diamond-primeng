import { AfterViewInit, Component, computed, effect, inject, input, signal, ChangeDetectionStrategy } from '@angular/core';
import { IsActiveMatchOptions, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { RippleModule } from 'primeng/ripple';
import { TooltipModule } from 'primeng/tooltip';
import { LayoutService } from './layout.service';
import type { AppMenuItem as MenuNode } from './menu.model';

const EXACT: IsActiveMatchOptions = { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' };

/**
 * Một mục menu (đệ quy) — cùng mô hình với Diamond:
 * - Nhóm (có `path`) mở/đóng theo `layout.state().activePath` (activePath bắt đầu bằng fullPath → mở).
 * - Static/Overlay/Reveal/Drawer & mobile: menu con xổ dạng accordion (CSS max-height).
 * - Slim/Compact/Horizontal (desktop): nhóm cấp 1 mở popup nổi (CSS position: fixed), rê sang nhóm khác thì chuyển.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: '[app-menuitem]',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RippleModule, TooltipModule],
  host: {
    '[class.active-menuitem]': 'isActive()',
    '[class.layout-root-menuitem]': 'root()',
  },
  template: `
    @if (root() && isVisible()) {
      <div class="layout-menuitem-root-text">{{ item().label }}</div>
    }
    @if ((!hasRouterLink() || hasChildren()) && isVisible()) {
      <a
        [attr.href]="item().url"
        (click)="itemClick($event)"
        (mouseenter)="onMouseEnter()"
        (keydown.enter)="onKey($event)"
        (keydown.space)="onKey($event)"
        [class]="item().styleClass"
        [attr.target]="item().target"
        [attr.role]="item().url ? null : 'button'"
        [attr.aria-expanded]="hasChildren() ? isActive() : null"
        tabindex="0"
        pRipple
        [pTooltip]="item().label"
        [tooltipDisabled]="!(layout.isCompact() && !isActive() && root())"
      >
        <i class="layout-menuitem-icon" [class]="item().icon"></i>
        <span class="layout-menuitem-text label-small text-inherit">{{ item().label }}</span>
        @if (hasChildren()) {
          <i class="pi pi-fw pi-angle-down layout-submenu-toggler"></i>
        }
      </a>
    }
    @if (hasRouterLink() && !hasChildren() && isVisible()) {
      <a
        (click)="itemClick($event)"
        (mouseenter)="onMouseEnter()"
        [class]="item().styleClass"
        [routerLink]="item().routerLink"
        routerLinkActive="active-route"
        [routerLinkActiveOptions]="item().routerLinkActiveOptions || exact"
        (isActiveChange)="isRouteActive.set($event)"
        [fragment]="item().fragment"
        [queryParamsHandling]="item().queryParamsHandling"
        [preserveFragment]="item().preserveFragment ?? false"
        [skipLocationChange]="item().skipLocationChange ?? false"
        [replaceUrl]="item().replaceUrl ?? false"
        [state]="item().state"
        [queryParams]="item().queryParams"
        [attr.target]="item().target"
        tabindex="0"
        [pTooltip]="item().label"
        [tooltipDisabled]="!(layout.isCompact() && !isActive() && root())"
      >
        <i class="layout-menuitem-icon" [class]="item().icon"></i>
        <span class="layout-menuitem-text label-small text-inherit">{{ item().label }}</span>
      </a>
    }
    @if (hasChildren() && isVisible()) {
      <ul [class.layout-root-submenulist]="root()">
        @for (child of item().items; track child.label) {
          <li app-menuitem [item]="child" [root]="false" [parentPath]="fullPath()" [class]="child.badgeStyleClass"></li>
        }
      </ul>
    }
  `,
})
export class AppMenuItem implements AfterViewInit {
  readonly item = input.required<MenuNode>();
  readonly root = input(true);
  readonly parentPath = input<string | null>(null);

  readonly layout = inject(LayoutService);
  private readonly router = inject(Router);
  readonly exact = EXACT;

  readonly isDisabled = computed(() => this.item().disabled ?? false);
  readonly isVisible = computed(() => this.item().visible !== false);
  readonly hasChildren = computed(() => !!this.item().items?.length);
  readonly hasRouterLink = computed(() => !!this.item().routerLink);

  /** path đầy đủ của nhóm: path con được nối sau path cha nếu chưa bắt đầu bằng path cha. */
  readonly fullPath = computed(() => {
    const path = this.item().path;
    const parent = this.parentPath();
    if (!path) return parent;
    return parent && !path.startsWith(parent) ? parent + path : path;
  });

  readonly isRouteActive = signal(false);
  readonly isActive = computed(() => {
    const activePath = this.layout.state().activePath;
    if (this.item().path) return activePath?.startsWith(this.fullPath() ?? '') ?? false;
    return this.isRouteActive() && !(this.layout.hasOverlaySubmenu() && this.layout.isDesktop());
  });

  readonly initialized = signal(false);

  constructor() {
    // Mục lá trùng route hiện tại → mở nhóm cha (trừ kiểu popup trên desktop).
    effect(() => this.updateActivePath());
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initialized.set(true));
  }

  private updateActivePath(): void {
    if (this.layout.hasOverlaySubmenu() && this.layout.isDesktop()) return;
    const item = this.item();
    const parent = this.parentPath();
    const link = Array.isArray(item.routerLink) ? item.routerLink[0] : item.routerLink;
    if (link && !item.items && parent && this.router.isActive(link, EXACT)) {
      this.layout.patch({ activePath: parent });
    }
  }

  itemClick(event: Event): void {
    if (this.isDisabled()) {
      event.preventDefault();
      return;
    }
    this.item().command?.({ originalEvent: event, item: this.item() });

    if (this.hasChildren()) {
      if (this.isActive()) {
        const closePopup = this.root() && this.layout.hasOverlaySubmenu() && this.layout.isDesktop();
        this.layout.state.update((s) => ({ ...s, activePath: this.parentPath(), menuHoverActive: closePopup ? false : s.menuHoverActive }));
      } else {
        this.layout.patch({ activePath: this.fullPath(), menuHoverActive: true });
      }
    } else {
      this.layout.patch({ overlayMenuActive: false, mobileMenuActive: false, menuHoverActive: false });
      if (this.layout.hasOverlaySubmenu() && this.layout.isDesktop()) this.layout.patch({ activePath: null });
    }
  }

  /** Mục không có href: Enter/Space hoạt động như click (thẻ a có href đã tự xử lý Enter). */
  onKey(event: Event): void {
    if (this.item().url && (event as KeyboardEvent).key === 'Enter') return;
    event.preventDefault();
    this.itemClick(event);
  }

  onMouseEnter(): void {
    if (this.layout.isDesktop() && this.root() && this.hasChildren() && this.layout.state().menuHoverActive && !this.isActive()) {
      this.layout.patch({ activePath: this.fullPath(), menuHoverActive: true });
    }
  }
}
