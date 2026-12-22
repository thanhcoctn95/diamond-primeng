import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { AccordionModule } from 'primeng/accordion';
import { FAQ, FAQ_CATEGORIES } from '../../mock/pages/pages.mock';

/** Pages / FAQ (1:1 với Diamond): danh mục bên trái, accordion câu hỏi của danh mục đang chọn. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-faq',
  standalone: true,
  imports: [AccordionModule],
  template: `
    <div>
      <div>
        <h1 class="title-h4">
          {{ faq.titleLine1 }}<br />
          <span class="text-primary-600">{{ faq.titleHighlight }}</span>
        </h1>
        <p class="mt-3.5 max-w-md mx-auto body-small">{{ faq.subtitle }}</p>
      </div>
      <div class="max-w-6xl mx-auto mt-16 flex flex-col md:flex-row items-start gap-6">
        <div class="card p-5 flex flex-col gap-3 md:max-w-80 w-full">
          @for (item of categories; track item.label; let i = $index) {
            <button
              type="button"
              class="px-3.5 py-2 rounded-lg label-medium text-base! text-left transition-all"
              [class]="activeIndex() === i ? 'bg-primary-600 text-surface-0' : 'hover:bg-emphasis text-surface-500 dark:text-surface-400'"
              (click)="activeIndex.set(i)"
            >
              {{ item.label }}
            </button>
          }
        </div>
        <div class="card w-full">
          <p-accordion>
            @for (q of categories[activeIndex()].questions; track q; let i = $index) {
              <p-accordion-panel [value]="i">
                <p-accordion-header>{{ q }}</p-accordion-header>
                <p-accordion-content class="overflow-hidden">
                  <p class="body-medium text-left text-base">{{ faq.answer }}</p>
                </p-accordion-content>
              </p-accordion-panel>
            }
          </p-accordion>
        </div>
      </div>
    </div>
  `,
})
export class FaqPage {
  readonly faq = FAQ;
  readonly categories = FAQ_CATEGORIES;
  readonly activeIndex = signal(0);
}
