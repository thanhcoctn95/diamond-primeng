import { Component, HostListener, computed, effect, inject, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { LayoutService } from './layout.service';
import { AppSidebar } from './app.sidebar';
import { AppTopbar } from './app.topbar';
import { AppBreadcrumb } from './app.breadcrumb';
import { AppFooter } from './app.footer';
import { AppRightMenu } from './app.rightmenu';
import { AppSearch } from './app.search';
import { AppConfigurator } from './app.configurator';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, AppSidebar, AppTopbar, AppBreadcrumb, AppFooter, AppRightMenu, AppSearch, AppConfigurator],
  template: `
    <div class="layout-wrapper" [class]="containerClass()">
      <div app-sidebar></div>
      <div class="layout-content-wrapper">
        <div class="layout-content-wrapper-inside">
          <div app-topbar></div>
          <div class="layout-content">
            <div app-breadcrumb></div>
            <router-outlet />
          </div>
          <div app-footer></div>
        </div>
      </div>
      <app-configurator />
      <app-search />
      <app-rightmenu />
      <div class="layout-mask" (click)="layout.hideMobileMenu()"></div>
    </div>
  `,
})
export class AppLayout {
  readonly layout = inject(LayoutService);

  readonly containerClass = computed(() => {
    const c = this.layout.config();
    const s = this.layout.state();
    return {
      'layout-overlay': c.menuMode === 'overlay',
      'layout-static': c.menuMode === 'static',
      'layout-slim': c.menuMode === 'slim',
      'layout-horizontal': c.menuMode === 'horizontal',
      'layout-compact': c.menuMode === 'compact',
      'layout-reveal': c.menuMode === 'reveal',
      'layout-drawer': c.menuMode === 'drawer',
      'layout-overlay-active': s.overlayMenuActive,
      'layout-mobile-active': s.mobileMenuActive,
      'layout-static-inactive': s.staticMenuInactive,
      'layout-sidebar-expanded': s.sidebarExpanded,
      'layout-sidebar-anchored': s.anchored,
      [`layout-card-${c.cardStyle}`]: true,
      [`layout-sidebar-${c.menuTheme}`]: true,
    };
  });

  constructor() {
    // Menu mobile đang mở → khóa cuộn trang (Diamond: body.blocked-scroll)
    effect(() => document.body.classList.toggle('blocked-scroll', this.layout.state().mobileMenuActive));

    // Desktop cuộn trong .layout-content-wrapper → tự đưa về đầu trang khi chuyển route.
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => document.querySelector('.layout-content-wrapper')?.scrollTo({ top: 0 }));
  }

  /** Escape: đóng sidebar trượt (mobile/overlay) và trả focus về nút menu; hoặc đóng popup menu. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    const s = this.layout.state();
    if (s.mobileMenuActive || s.overlayMenuActive) {
      this.layout.patch({ mobileMenuActive: false, overlayMenuActive: false });
      document.querySelector<HTMLElement>('.layout-content-wrapper .menu-button')?.focus();
    } else if (this.layout.hasOpenOverlaySubmenu() && this.layout.isDesktop()) {
      this.layout.patch({ activePath: null, menuHoverActive: false });
    }
  }
}
