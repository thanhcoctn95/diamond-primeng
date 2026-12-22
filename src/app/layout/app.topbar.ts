import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { AppLogo } from './app.logo';
import { AppBreadcrumb } from './app.breadcrumb';
import { AppTopbarActions } from './app.topbar-actions';
import { LayoutService } from './layout.service';

/**
 * Topbar (cấu trúc như Diamond). Icon nút menu đổi bằng CSS:
 * chevron-left (static) → chevron-right (static đã thu / overlay) → bars (mobile).
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: '[app-topbar]',
  standalone: true,
  imports: [AppLogo, AppBreadcrumb, AppTopbarActions],
  template: `
    <div class="layout-topbar">
      <div class="topbar-left">
        <a tabindex="0" role="button" class="menu-button" aria-label="Toggle menu" (click)="layout.toggleMenu()"
           (keydown.enter)="layout.toggleMenu()" (keydown.space)="$event.preventDefault(); layout.toggleMenu()">
          <i class="pi pi-chevron-left"></i>
        </a>
        <app-logo class="horizontal-logo" [showName]="false" />
        <span class="topbar-separator"></span>
        <div app-breadcrumb></div>
        <app-logo class="mobile-logo" [showName]="false" />
      </div>
      <div class="topbar-right">
        <app-topbar-actions />
      </div>
    </div>
  `,
})
export class AppTopbar {
  readonly layout = inject(LayoutService);
}
