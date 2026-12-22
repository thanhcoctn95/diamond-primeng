import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import type { MeterColumn } from '../../mock/dashboard.mock';

/**
 * Biểu đồ cột dạng "nến" (dựng bằng DOM như Diamond):
 * mỗi cột có vạch trên/dưới, rãnh mảnh, và thanh bo tròn cao theo %.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'meter-chart',
  standalone: true,
  host: { class: 'flex gap-5' },
  template: `
    @if (yLabels().length) {
      <div class="flex flex-col justify-between pb-8">
        @for (y of yLabels(); track y) {
          <div class="body-xsmall leading-none text-right">{{ y }}</div>
        }
      </div>
    }
    <div class="flex-1 flex flex-col">
      <div class="flex-1 relative flex justify-between w-full h-full">
        @for (c of columns(); track $index) {
          <div class="h-full flex items-center gap-3.5 transition-all" [class]="labelsTop() ? 'flex-col-reverse' : 'flex-col'">
            <div class="flex-1 h-full flex flex-col items-center gap-2 transition-all">
              <div class="w-px h-1.5 bg-surface-950 dark:bg-surface-0 rounded-full"></div>
              <div class="relative w-3 flex-1 flex flex-col justify-end cursor-pointer" [title]="c.height.toFixed(1) + '%'">
                <div class="bg-surface-200 dark:bg-surface-800 rounded-full w-[0.5px] h-full absolute top-0 left-1/2 -translate-x-1/2"></div>
                @if (c.segments) {
                  <div class="flex flex-col-reverse relative z-10 w-full rounded-full transition-all duration-300 overflow-hidden" [style.height.%]="c.height">
                    @for (s of c.segments; track $index) {
                      <div class="w-full min-h-4" [style.background]="s.color" [style.height.%]="s.height"></div>
                    }
                  </div>
                } @else {
                  <div class="relative z-10 w-full rounded-full transition-all duration-300 min-h-4" [style.background]="c.color" [style.height.%]="c.height"></div>
                }
              </div>
              <div class="w-px h-1.5 bg-surface-950 dark:bg-surface-0 rounded-full"></div>
            </div>
            @if (showLabels()) {
              <span class="body-xsmall">{{ c.label }}</span>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class MeterChart {
  readonly columns = input.required<MeterColumn[]>();
  readonly yLabels = input<string[]>([]);
  readonly labelsTop = input(false);
  readonly showLabels = input(true);
}
