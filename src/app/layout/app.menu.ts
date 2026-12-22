import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppMenuItem } from './app.menuitem';
import { APP_MENU } from './menu.model';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: '[app-menu]',
  standalone: true,
  imports: [AppMenuItem],
  template: `
    <ul class="layout-menu">
      @for (item of model; track $index) {
        @if (!item.separator) {
          <li app-menuitem [item]="item" [root]="true"></li>
        } @else {
          <li class="menu-separator"></li>
        }
      }
    </ul>
  `,
})
export class AppMenu {
  readonly model = APP_MENU;
}
