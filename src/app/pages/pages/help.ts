import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { HELP, HELP_FAQS, HELP_TOPICS } from '../../mock/pages/pages.mock';

/** Pages / Help (1:1 với Diamond, "Diamond team" → "Diamond PrimeNG team"): tiêu đề + tìm kiếm, 6 chủ đề, accordion câu hỏi. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-help',
  standalone: true,
  imports: [FormsModule, AccordionModule, IconFieldModule, InputIconModule, InputTextModule],
  template: `
    <div>
      <div class="flex flex-col items-center py-11">
        <h1 class="title-h5 md:title-h4">
          {{ help.titleLine1 }}<br />
          {{ help.titlePrefix }}<span class="text-primary">{{ help.titleHighlight }}</span>
        </h1>
        <p class="mt-3 body-small">{{ help.subtitle }}</p>
        <p-iconfield class="mt-7">
          <p-inputicon class="pi pi-search" />
          <input pInputText [placeholder]="help.searchPlaceholder" [(ngModel)]="search" />
        </p-iconfield>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        @for (h of topics; track h.title) {
          <div class="card mb-0!">
            <i [class]="h.icon + ' text-3xl! text-primary'"></i>
            <h5 class="title-h7 text-left mt-4">{{ h.title }}</h5>
            <p class="body-small text-left mt-2">{{ h.description }}</p>
            <a class="inline-flex items-center justify-between w-full mt-5 cursor-pointer">
              <span class="label-small flex-1 text-primary text-left">{{ help.viewAll }}</span>
              <span><i class="pi pi-arrow-right text-lg! text-primary"></i></span>
            </a>
          </div>
        }
      </div>
      <div class="max-w-6xl mx-auto card mt-6">
        <p-accordion value="0">
          @for (f of faqs; track f.title; let i = $index) {
            <p-accordion-panel [value]="i + ''">
              <p-accordion-header>{{ f.title }}</p-accordion-header>
              <p-accordion-content>
                <p class="m-0">{{ f.description }}</p>
              </p-accordion-content>
            </p-accordion-panel>
          }
        </p-accordion>
      </div>
    </div>
  `,
})
export class HelpPage {
  readonly help = HELP;
  readonly topics = HELP_TOPICS;
  readonly faqs = HELP_FAQS;
  search = '';
}
