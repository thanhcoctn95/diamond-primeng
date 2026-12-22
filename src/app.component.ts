import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from './app/layout/layout.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class AppComponent {
  /** Khởi tạo sớm để áp theme (preset, màu, dark mode) đã lưu cho mọi trang. */
  private readonly layout = inject(LayoutService);
}
