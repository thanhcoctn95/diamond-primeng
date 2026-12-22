import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DOC_SECTIONS, DOC_TITLE, type DocInline } from '../../mock/pages/documentation.mock';

/** Start / Documentation: cùng cấu trúc, tiêu đề với trang Documentation của Diamond (nội dung cho Diamond PrimeNG). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-documentation',
  standalone: true,
  styles: [
    `
      pre.app-code {
        background-color: var(--p-surface-900);
        margin: 0;
        padding: 0;
        border-radius: var(--p-border-radius-md, 6px);
        overflow: auto;
      }
      pre.app-code code {
        color: var(--p-surface-50);
        padding: 1rem;
        line-height: 1.5;
        display: block;
        font-family: monaco, Consolas, monospace;
      }
    `,
  ],
  template: `
    <div class="card">
      <div class="font-semibold text-2xl mb-4">{{ title }}</div>
      @for (s of sections; track s.title) {
        <div class="font-semibold text-xl mb-4">{{ s.title }}</div>
        @for (b of s.blocks; track $index) {
          @switch (b.type) {
            @case ('p') {
              <p class="text-lg mb-4">
                <ng-container *ngTemplateOutlet="inline; context: { $implicit: b.parts }" />
              </p>
            }
            @case ('pre') {
              <pre class="app-code"><code>{{ b.code }}</code></pre>
            }
            @case ('ul') {
              <ul class="leading-normal list-disc pl-8 text-lg mb-4">
                @for (item of b.items; track $index) {
                  <li><ng-container *ngTemplateOutlet="inline; context: { $implicit: item }" /></li>
                }
              </ul>
            }
          }
        }
      }
    </div>

    <ng-template #inline let-parts>
      @for (part of asParts(parts); track $index) {
        @if (kind(part) === 'code') {<i class="bg-highlight px-2 py-1 rounded-border not-italic text-base">{{ text(part) }}</i>} @else if (kind(part) === 'path') {<span class="text-primary font-medium">{{ text(part) }}</span>} @else {<ng-container>{{ text(part) }}</ng-container>}
      }
    </ng-template>
  `,
  imports: [NgTemplateOutlet],
})
export class DocumentationPage {
  readonly title = DOC_TITLE;
  readonly sections = DOC_SECTIONS;

  asParts(parts: DocInline[]): DocInline[] {
    return parts;
  }

  kind(part: DocInline): 'text' | 'code' | 'path' {
    return typeof part === 'string' ? 'text' : 'code' in part ? 'code' : 'path';
  }

  text(part: DocInline): string {
    return typeof part === 'string' ? part : 'code' in part ? part.code : part.path;
  }
}
