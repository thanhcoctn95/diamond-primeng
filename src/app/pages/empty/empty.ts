import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

/** Trang trống dùng tạm cho các mục menu chưa làm. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-empty',
  standalone: true,
  template: `
    <div class="card">
      <div class="text-xl font-medium text-surface-950 dark:text-surface-0 mb-2">{{ title }}</div>
      <p class="text-muted-color m-0">Màn hình này chưa được xây dựng. Dùng trang này làm điểm bắt đầu.</p>
    </div>
  `,
})
export class Empty {
  readonly title = inject(ActivatedRoute).snapshot.data['breadcrumb'] ?? 'Empty Page';
}
