import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CMS_ARTICLE } from '../../mock/apps-cms/cms.mock';

/** Thân bài viết dùng chung cho CMS Detail và Detail 2 (Detail 2 có thêm id mục lục + mục Workforce). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-cms-article',
  standalone: true,
  imports: [NgTemplateOutlet, ButtonModule],
  host: { class: 'block' },
  template: `
    <div class="flex flex-col gap-16">
      <div class="flex flex-col gap-8">
        <p class="text-surface-500 dark:text-surface-300 text-lg leading-relaxed">{{ a.intro }}</p>
        <ng-container *ngTemplateOutlet="callout; context: { $implicit: a.impact, bar: 'bg-surface-900 dark:bg-surface-100' }" />
      </div>

      <img [src]="a.inlineImage.src" [alt]="a.inlineImage.alt" class="w-full max-w-full h-96 object-cover rounded-3xl" />

      <div [attr.id]="withToc() ? 'manufacturing-investment' : null" class="flex flex-col gap-8">
        @for (s of a.investment; track s.title; let first = $first) {
          <div class="flex flex-col gap-3">
            <h2 class="text-surface-900 dark:text-surface-0 text-2xl font-medium leading-relaxed" [class.wrap-break-word]="first">{{ s.title }}</h2>
            <p class="text-surface-500 dark:text-surface-300 text-lg leading-relaxed">{{ s.text }}</p>
          </div>
        }
      </div>

      <div [attr.id]="withToc() ? 'strategic-manufacturing' : null" class="flex flex-col gap-8">
        <div class="flex flex-col gap-4">
          <h2 class="text-surface-900 dark:text-surface-0 text-2xl font-medium leading-relaxed">{{ a.strategic.title }}</h2>
          <div class="p-6 bg-surface-100 dark:bg-surface-800 rounded-2xl">
            <blockquote class="text-surface-900 dark:text-surface-0 text-2xl font-medium leading-relaxed">{{ a.strategic.quote }}</blockquote>
          </div>
        </div>
        <div class="flex flex-col gap-8">
          <p class="text-surface-500 dark:text-surface-300 text-lg leading-relaxed">{{ a.strategic.text }}</p>
          <div class="flex flex-col gap-4">
            <h2 class="text-surface-900 dark:text-surface-0 text-2xl font-medium leading-relaxed">{{ a.strategic.driversTitle }}</h2>
            <ul class="flex flex-col gap-3 list-disc pl-5">
              @for (d of a.strategic.drivers; track d) {
                <li class="text-surface-500 dark:text-surface-300 text-lg leading-relaxed">{{ d }}</li>
              }
            </ul>
          </div>
        </div>
      </div>

      @if (withToc()) {
        <div id="workforce-development" class="flex flex-col gap-8">
          <div class="flex flex-col gap-3">
            <h2 class="text-surface-900 dark:text-surface-0 text-2xl font-medium leading-relaxed">{{ a.workforce.title }}</h2>
            <p class="text-surface-500 dark:text-surface-300 text-lg leading-relaxed">{{ a.workforce.text }}</p>
          </div>
          @for (s of a.workforce.subsections; track s.title) {
            <div class="flex flex-col gap-3">
              <h3 class="text-surface-900 dark:text-surface-0 text-xl font-medium leading-relaxed">{{ s.title }}</h3>
              <p class="text-surface-500 dark:text-surface-300 text-lg leading-relaxed">{{ s.text }}</p>
            </div>
          }
          <ng-container *ngTemplateOutlet="callout; context: { $implicit: a.workforce.callout, bar: 'bg-primary-500' }" />
        </div>
      }

      <!-- Tác giả -->
      <div class="flex items-start gap-3">
        <div class="p-1 rounded-full border border-surface-200 dark:border-surface-700">
          <img [src]="a.bio.avatar" [alt]="a.bio.name" class="w-8 h-8 rounded-full" />
        </div>
        <div class="flex-1 flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <div class="flex flex-col">
              <div class="text-surface-900 dark:text-surface-0 text-lg font-medium">{{ a.bio.name }}</div>
              <div class="text-surface-500 dark:text-surface-400 text-sm">{{ a.bio.subtitle }}</div>
            </div>
            <div class="flex items-center gap-2">
              @for (icon of a.socials; track icon) {
                <p-button [icon]="icon" severity="secondary" [rounded]="true" />
              }
            </div>
          </div>
          <p class="text-surface-500 dark:text-surface-300 text-lg leading-relaxed">{{ a.bio.text }}</p>
        </div>
      </div>

      <!-- Keep Reading -->
      <div [attr.id]="withToc() ? 'keep-reading' : null" class="flex flex-col gap-12">
        <div class="flex flex-col gap-6">
          <h2 class="text-surface-900 dark:text-surface-0 text-2xl font-medium leading-relaxed">{{ a.keepReadingTitle }}</h2>
          <div class="flex flex-col gap-12">
            @for (p of a.keepReading; track p.title) {
              <div class="flex flex-col md:flex-row gap-6 md:gap-8">
                <img [src]="p.image" [alt]="p.alt" [class]="'w-full max-w-full md:w-72 h-48 md:h-full object-cover rounded-2xl' + (p.stretch ? ' md:self-stretch' : '')" />
                <div class="flex-1 flex flex-col gap-3">
                  <div class="text-surface-500 dark:text-surface-400 text-base">{{ p.meta }}</div>
                  <div class="flex flex-col gap-4">
                    <h3 class="text-surface-900 dark:text-surface-0 text-2xl font-medium leading-relaxed">{{ p.title }}</h3>
                    <p class="text-surface-500 dark:text-surface-300 text-base leading-normal">{{ p.text }}</p>
                    <div class="flex items-center gap-3">
                      <div class="p-1 rounded-full border border-surface-200 dark:border-surface-700">
                        <img [src]="p.author.avatar" [alt]="p.author.name" class="w-8 h-8 rounded-full" />
                      </div>
                      <div class="flex flex-col">
                        <div class="text-surface-900 dark:text-surface-0 text-lg font-medium">{{ p.author.name }}</div>
                        <div class="text-surface-500 dark:text-surface-400 text-sm">{{ p.author.role }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>

    <ng-template #callout let-c let-bar="bar">
      <div class="flex items-start gap-4">
        <div [class]="'w-1 rounded-full self-stretch ' + bar"></div>
        <div class="flex-1">
          <span class="text-surface-900 dark:text-surface-0 text-lg font-medium">{{ c.label }}</span>
          <span class="text-surface-500 dark:text-surface-300 text-lg">{{ c.text }}</span>
        </div>
      </div>
    </ng-template>
  `,
})
export class CmsArticle {
  /** Detail 2: thêm id cho mục lục + mục Workforce Development */
  readonly withToc = input(false);
  readonly a = CMS_ARTICLE;
}
