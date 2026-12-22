import { Component, booleanAttribute, input, signal, ChangeDetectionStrategy } from '@angular/core';

type BlockView = 'preview' | 'code';

/**
 * Khung hiển thị một block (trang Free Blocks): thanh tiêu đề + nhãn "Free", chuyển Preview / Code,
 * nút sao chép mã (spinner → dấu tích 2s → biểu tượng copy), phần thân là nội dung chiếu (ng-content) hoặc mã.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'block-viewer',
  standalone: true,
  styles: [
    `
      pre.block-code {
        background-color: var(--p-content-background);
        margin: 0;
        padding: 0;
        border-radius: 0;
        overflow: auto;
      }
      pre.block-code code {
        color: var(--p-text-color);
        padding: 1rem;
        line-height: 1.5;
        display: block;
        font-family: monaco, Consolas, monospace;
      }
    `,
  ],
  template: `
    <div class="mb-16 overflow-hidden">
      <div
        class="flex flex-col lg:flex-row justify-between py-4 gap-4 lg:gap-2 px-4 bg-surface-0 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl rounded-b-none! border-b-0"
      >
        <div class="flex items-center gap-2">
          <span class="font-medium text-xl">{{ header() }}</span>
          @if (free()) {
            <span
              class="flex items-center justify-center px-1.5 py-1 w-fit bg-emerald-500 text-emerald-100 dark:bg-emerald-400 dark:text-emerald-800 rounded-md leading-none! text-xs md:text-sm"
              >Free</span
            >
          }
        </div>
        <div class="flex items-center gap-2">
          <div class="inline-flex border border-surface-200 dark:border-surface-700 rounded-2xl overflow-hidden min-h-10">
            <button type="button" [class]="tabClass('code')" (click)="activate($event, 'code')"><span>Code</span></button>
            <button type="button" [class]="tabClass('preview')" (click)="activate($event, 'preview')"><span>Preview</span></button>
          </div>
          <div class="h-6 w-px bg-surface-200 dark:bg-surface-700 hidden lg:block"></div>
          <div class="flex items-center gap-2 grow lg:grow-0 justify-end lg:justify-start">
            <button
              type="button"
              aria-label="Copy code"
              class="relative w-10 h-10 border border-surface-200 dark:border-surface-700 rounded-full hover:bg-surface-100 dark:hover:bg-surface-800 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-0 dark:focus-visible:ring-offset-surface-900 cursor-pointer disabled:cursor-wait"
              [disabled]="copying()"
              (click)="copyCode($event)"
            >
              <span [class]="iconClass(copying())">
                <i class="pi pi-spinner animate-spin text-surface-700 dark:text-surface-300" style="font-size: 1.25rem"></i>
              </span>
              <span [class]="iconClass(copied() && !copying())">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-5 h-5 fill-green-600 dark:fill-green-400">
                  <g><path d="M9,18.25A.74.74,0,0,1,8.47,18l-5-5A.75.75,0,1,1,4.53,12L9,16.44,19.47,6A.75.75,0,0,1,20.53,7l-11,11A.74.74,0,0,1,9,18.25Z" /></g>
                </svg>
              </span>
              <span [class]="iconClass(!copied() && !copying())">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-5 h-5 fill-surface-700 dark:fill-surface-300">
                  <g>
                    <path
                      d="M14,16.75H6A2.75,2.75,0,0,1,3.25,14V6A2.75,2.75,0,0,1,6,3.25h8A2.75,2.75,0,0,1,16.75,6v8A2.75,2.75,0,0,1,14,16.75Zm-8-12A1.25,1.25,0,0,0,4.75,6v8A1.25,1.25,0,0,0,6,15.25h8A1.25,1.25,0,0,0,15.25,14V6A1.25,1.25,0,0,0,14,4.75Z"
                    />
                    <path
                      d="M18,20.75H10A2.75,2.75,0,0,1,7.25,18V16h1.5v2A1.25,1.25,0,0,0,10,19.25h8A1.25,1.25,0,0,0,19.25,18V10A1.25,1.25,0,0,0,18,8.75H16V7.25h2A2.75,2.75,0,0,1,20.75,10v8A2.75,2.75,0,0,1,18,20.75Z"
                    />
                  </g>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
      <div class="p-0 border border-surface-200 dark:border-surface-700 rounded-xl rounded-t-none! overflow-hidden">
        @if (view() === 'preview') {
          <div [class]="containerClass() ?? ''" [style]="previewStyle() ?? null"><ng-content /></div>
        }
        @if (view() === 'code') {
          <div>
            <pre class="block-code"><code>{{ code() }}</code></pre>
          </div>
        }
      </div>
    </div>
  `,
})
export class BlockViewer {
  readonly header = input.required<string>();
  readonly code = input.required<string>();
  readonly containerClass = input<string>();
  readonly previewStyle = input<Record<string, string>>();
  readonly free = input(true, { transform: booleanAttribute });

  readonly view = signal<BlockView>('preview');
  readonly copying = signal(false);
  readonly copied = signal(false);

  tabClass(v: BlockView): string {
    const base = 'min-w-28 flex items-center gap-1 justify-center px-4 py-2 rounded-2xl transition-all duration-200 font-medium cursor-pointer ';
    return (
      base +
      (this.view() === v
        ? 'bg-primary text-primary-contrast'
        : 'text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-0')
    );
  }

  iconClass(visible: boolean): string {
    return (
      'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 leading-none ' +
      (visible ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-50 -z-2')
    );
  }

  activate(event: Event, v: BlockView): void {
    event.preventDefault();
    this.view.set(v);
  }

  async copyCode(event: Event): Promise<void> {
    event.preventDefault();
    this.copying.set(true);
    try {
      await navigator.clipboard.writeText(this.code());
    } finally {
      this.copying.set(false);
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
