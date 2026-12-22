import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppLogo } from './app.logo';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: '[app-footer]',
  standalone: true,
  imports: [AppLogo],
  template: `
    <div class="layout-footer">
      <div class="footer-logo-container">
        <app-logo class="footer-logo-image" [showName]="false" />
        <span class="footer-app-name">Diamond PrimeNG</span>
      </div>
      <span class="footer-copyright">© Diamond PrimeNG - {{ year }}</span>
    </div>
  `,
})
export class AppFooter {
  readonly year = new Date().getFullYear();
}
