import { Component, DestroyRef, ElementRef, OnDestroy, OnInit, effect, inject, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { AppLogo } from './app.logo';
import { AppMenu } from './app.menu';
import { AppTopbar } from './app.topbar';
import { LayoutService } from './layout.service';

const DESKTOP_MIN = 992;

/**
 * Sidebar (cùng hành vi Diamond):
 * - Reveal/Drawer: rê chuột vào → mở rộng (layout-sidebar-expanded), rời ra 300ms → thu lại; nút ghim giữ mở.
 * - Slim/Compact/Horizontal: popup menu con đóng khi bấm ra ngoài, cuộn menu, cuộn trang (horizontal)
 *   hoặc khi nhóm đang mở bị cuộn khuất khỏi vùng menu.
 * - Horizontal: topbar nằm trong sidebar (thanh ngang).
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: '[app-sidebar]',
  standalone: true,
  imports: [RouterLink, AppLogo, AppMenu, AppTopbar],
  template: `
    <div
      #sidebarRef
      class="layout-sidebar"
      [attr.inert]="layout.sidebarHidden() ? '' : null"
      (mouseenter)="onMouseEnter()"
      (mouseleave)="onMouseLeave()"
      (focusin)="onMouseEnter()"
      (focusout)="onFocusOut($event)"
    >
      <div class="sidebar-header">
        <a class="logo" [routerLink]="['/dashboard/e-commerce']" aria-label="Diamond PrimeNG">
          <app-logo class="logo-image" [showName]="false" />
          <span class="app-name title-h7">Diamond PrimeNG</span>
        </a>
        <button type="button" aria-label="Anchor sidebar" class="layout-sidebar-anchor z-2" (click)="onAnchorToggle()"></button>
      </div>
      <div #menuContainer class="layout-menu-container" (scroll)="onMenuScroll()">
        <div app-menu></div>
      </div>
      @if (layout.isHorizontal()) {
        <div app-topbar></div>
      }
    </div>
  `,
})
export class AppSidebar implements OnInit, OnDestroy {
  readonly layout = inject(LayoutService);
  private readonly router = inject(Router);
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly sidebarRef = viewChild.required<ElementRef<HTMLElement>>('sidebarRef');
  private readonly menuContainer = viewChild.required<ElementRef<HTMLElement>>('menuContainer');

  private timeout: ReturnType<typeof setTimeout> | null = null;
  private observer: IntersectionObserver | null = null;
  private outsideClickListener: ((e: MouseEvent) => void) | null = null;
  private readonly mediaQuery = window.matchMedia(`(min-width: ${DESKTOP_MIN}px)`);

  constructor() {
    // Có overlay/popup đang mở (desktop) hoặc menu mobile đang mở → nghe click ra ngoài để đóng.
    effect(() => {
      const hasOpenOverlay = this.layout.hasOpenOverlay();
      const mobileActive = this.layout.state().mobileMenuActive;
      const open = this.layout.isDesktop() ? hasOpenOverlay : mobileActive;
      if (open) this.bindOutsideClickListener();
      else this.unbindOutsideClickListener();
    });

    // Popup đang mở → theo dõi nhóm cấp 1 đang mở, khuất khỏi vùng menu thì đóng.
    effect(() => {
      const open = this.layout.hasOpenOverlaySubmenu();
      if (!this.layout.isDesktop()) return;
      if (open) setTimeout(() => this.setupIntersectionObserver());
      else this.unbindObserver();
    });

    // Horizontal: cuộn trang khi popup đang mở → đóng popup.
    effect((onCleanup) => {
      if (this.layout.isHorizontal() && this.layout.hasOpenOverlaySubmenu()) {
        document.addEventListener('scroll', this.onPageScroll, true);
        onCleanup(() => document.removeEventListener('scroll', this.onPageScroll, true));
      }
    });
  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((e) => this.onRouteChange(e.urlAfterRedirects));
    this.onRouteChange(this.router.url);
    this.mediaQuery.addEventListener('change', this.screenChangeListener);
  }

  ngOnDestroy(): void {
    if (this.timeout) clearTimeout(this.timeout);
    this.unbindOutsideClickListener();
    this.unbindObserver();
    this.mediaQuery.removeEventListener('change', this.screenChangeListener);
  }

  private onRouteChange(url: string): void {
    const activePath = this.layout.hasOverlaySubmenu() && this.layout.isDesktop() ? null : url;
    this.layout.patch({ activePath, overlayMenuActive: false, mobileMenuActive: false, menuHoverActive: false });
  }

  private readonly onPageScroll = (e: Event): void => {
    if (this.layout.isDesktop() && !this.el.nativeElement.contains(e.target as Node)) {
      this.layout.patch({ activePath: null, menuHoverActive: false });
    }
  };

  private readonly screenChangeListener = (): void => {
    this.layout.viewportWidth.set(window.innerWidth);
    // Sang mobile: dừng ngay animation trượt của sidebar để không thấy nó chạy qua màn hình.
    if (!this.layout.isDesktop()) this.sidebarRef().nativeElement.getAnimations().forEach((a) => a.finish());
    this.layout.patch({ overlayMenuActive: false, mobileMenuActive: false });
    if (this.layout.hasOverlaySubmenu()) {
      this.layout.patch({ activePath: this.layout.isDesktop() ? null : this.router.url, menuHoverActive: false });
      this.unbindOutsideClickListener();
      this.unbindObserver();
    }
  };

  private bindOutsideClickListener(): void {
    if (this.outsideClickListener) return;
    this.outsideClickListener = (e: MouseEvent) => {
      if (!this.isOutsideClicked(e)) return;
      if (this.layout.isDesktop()) {
        this.layout.patch({ overlayMenuActive: false });
        if (this.layout.hasOverlaySubmenu()) this.layout.patch({ activePath: null, menuHoverActive: false });
      } else {
        this.layout.patch({ mobileMenuActive: false });
      }
    };
    document.addEventListener('click', this.outsideClickListener);
  }

  private unbindOutsideClickListener(): void {
    if (!this.outsideClickListener) return;
    document.removeEventListener('click', this.outsideClickListener);
    this.outsideClickListener = null;
  }

  /** Ngoài sidebar và ngoài nút menu ở topbar; riêng cụm nút bên phải topbar (horizontal nằm trong sidebar) tính là ngoài. */
  private isOutsideClicked(e: MouseEvent): boolean {
    const menuButton = document.querySelector('.topbar-left > .menu-button');
    const topbarRight = document.querySelector('.topbar-right');
    const sidebar = this.el.nativeElement as HTMLElement;
    const target = e.target as Node;
    return (
      !!topbarRight?.contains(target) ||
      !(sidebar.contains(target) || !!menuButton?.contains(target))
    );
  }

  onMouseEnter(): void {
    if (this.layout.state().anchored) return;
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = null;
    }
    if (!this.layout.state().sidebarExpanded) this.layout.patch({ sidebarExpanded: true });
  }

  onMouseLeave(): void {
    if (this.layout.state().anchored || this.timeout) return;
    this.timeout = setTimeout(() => {
      this.timeout = null;
      this.layout.patch({ sidebarExpanded: false });
    }, 300);
  }

  /** Bàn phím rời sidebar: chỉ thu lại khi chuột cũng không còn ở trên sidebar. */
  onFocusOut(e: FocusEvent): void {
    const el = e.currentTarget as HTMLElement;
    if (el.matches(':hover') || el.contains(e.relatedTarget as Node | null)) return;
    this.onMouseLeave();
  }

  onAnchorToggle(): void {
    this.layout.toggleAnchor();
  }

  onMenuScroll(): void {
    const container = this.menuContainer().nativeElement;
    if (this.layout.isHorizontal()) container.style.setProperty('--menu-scroll-x', `-${container.scrollLeft}px`);
    else container.style.setProperty('--menu-scroll-y', `-${container.scrollTop}px`);
    if (this.layout.hasOverlaySubmenu() && this.layout.isDesktop()) this.layout.patch({ activePath: null, menuHoverActive: false });
  }

  private setupIntersectionObserver(): void {
    const container = this.menuContainer().nativeElement;
    this.observer?.disconnect();
    const activeRoot = container.querySelector('.layout-root-menuitem.active-menuitem');
    if (!activeRoot) return;
    this.observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (this.layout.isDesktop() && !entry.isIntersecting && this.layout.hasOverlaySubmenu() && this.layout.state().activePath) {
            this.layout.patch({ activePath: null });
          }
        }),
      { root: container, threshold: 0 },
    );
    this.observer.observe(activeRoot);
  }

  private unbindObserver(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}
