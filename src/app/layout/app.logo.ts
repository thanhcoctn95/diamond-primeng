import { Component, input, ChangeDetectionStrategy } from '@angular/core';

let uid = 0;

/** Logo Diamond PrimeNG: ô vuông bo góc màu primary + chữ "D" vẽ bằng path (không phụ thuộc font). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-logo',
  standalone: true,
  host: { class: 'app-logo' },
  template: `
    <svg class="logo-mark" [class.small]="small()" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient [attr.id]="gid" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" class="logo-stop-1" />
          <stop offset="1" class="logo-stop-2" />
        </linearGradient>
      </defs>
      <rect class="logo-bg" width="32" height="32" rx="9" [attr.fill]="'url(#' + gid + ')'" />
      <path class="logo-stroke logo-fg-soft" d="M11 9.5 L11 22.5" />
      <path class="logo-stroke" d="M11 9.5 L15 9.5 A6.5 6.5 0 0 1 15 22.5 L11 22.5" />
    </svg>
    @if (showName()) {
      <span class="app-name">Diamond PrimeNG</span>
    }
  `,
})
export class AppLogo {
  readonly small = input(false);
  readonly showName = input(true);
  readonly gid = `logo-grad-${++uid}`;
}
