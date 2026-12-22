import { Component } from '@angular/core';
import { AppLogo } from './app.logo';

@Component({
  selector: '[app-footer]',
  standalone: true,
  imports: [AppLogo],
  template: `
    <div class="layout-footer">
      <div class="footer-logo-container">
        <app-logo class="footer-logo-image" [showName]="false" />
        <span class="footer-app-name">VAPG</span>
      </div>
      <span class="footer-copyright">© VAPG - {{ year }}</span>
    </div>
  `,
})
export class AppFooter {
  readonly year = new Date().getFullYear();
}
