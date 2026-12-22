import { Component, input, ChangeDetectionStrategy } from '@angular/core';

let uid = 0;

/** Logo VAPG: ô vuông bo góc màu primary + chữ "V" vẽ bằng path (không phụ thuộc font). */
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
      <path class="logo-stroke logo-fg-soft" d="M9 10 L16 22.5" />
      <path class="logo-stroke" d="M16 22.5 L23 10" />
    </svg>
    @if (showName()) {
      <span class="app-name">VAPG</span>
    }
  `,
})
export class AppLogo {
  readonly small = input(false);
  readonly showName = input(true);
  readonly gid = `logo-grad-${++uid}`;
}
