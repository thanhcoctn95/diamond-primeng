import { Component, ChangeDetectionStrategy } from '@angular/core';
import { EMPTY_PAGE } from '../../mock/pages/pages.mock';

/** Pages / Empty (1:1 với Diamond). Khác với pages/empty/empty.ts (trang giữ chỗ cho menu chưa làm). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-empty-page',
  standalone: true,
  template: `
    <div class="card">
      <div class="font-semibold text-xl mb-4">{{ page.title }}</div>
      <p>{{ page.description }}</p>
    </div>
  `,
})
export class EmptyPage {
  readonly page = EMPTY_PAGE;
}
