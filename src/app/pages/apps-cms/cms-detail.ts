import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { TagModule } from 'primeng/tag';
import { CMS_ARTICLE, CMS_DETAIL_SIDEBAR } from '../../mock/apps-cms/cms.mock';
import { CmsArticle } from './cms-article';

/** Apps / CMS / Detail — bài viết có ảnh hero + cột thông tin bên phải. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-cms-detail',
  standalone: true,
  imports: [ButtonModule, DividerModule, TagModule, CmsArticle],
  template: `
    <div class="p-6 card overflow-hidden">
      <div class="h-110 relative bg-linear-to-b from-transparent to-black/30 rounded-3xl overflow-hidden mb-8">
        <img [src]="a.heroImage" [alt]="a.title" class="w-full h-full object-cover absolute inset-0" />
        <div class="absolute bottom-6 left-6 right-6">
          <div class="text-surface-0 text-lg font-medium mb-2">{{ a.kicker }}</div>
          <h1 class="text-surface-0 text-4xl font-medium leading-tight wrap-break-word">{{ a.title }}</h1>
        </div>
      </div>

      <div class="grid grid-cols-12 gap-6 xl:gap-11">
        <div class="col-span-12 xl:col-span-8 min-w-0">
          <app-cms-article />
        </div>

        <div class="col-span-12 xl:col-span-4">
          <div class="flex flex-col">
            <div class="flex justify-between items-center">
              <div class="text-surface-900 dark:text-surface-0 text-lg font-medium">{{ s.readTime }}</div>
              <div class="flex items-center gap-2">
                <p-tag [value]="s.views" icon="pi pi-eye" severity="secondary" />
                <p-tag [value]="s.likes" icon="pi pi-heart" severity="secondary" />
              </div>
            </div>
            <p-divider class="!my-7" />
            <div class="flex flex-col gap-8">
              @for (m of s.meta; track m.label) {
                <div class="flex flex-col gap-2">
                  <div class="text-surface-900 dark:text-surface-0 text-lg font-medium">{{ m.label }}</div>
                  <div class="text-surface-500 dark:text-surface-300 text-lg">{{ m.value }}</div>
                </div>
              }
            </div>
            <p-divider class="!my-7" />
            <div class="flex flex-col gap-8">
              <div class="flex flex-col gap-4">
                <div class="text-surface-900 dark:text-surface-0 text-lg font-medium">{{ s.commentsTitle }}</div>
                <div class="flex flex-col gap-6">
                  @for (c of s.comments; track c.name) {
                    <div class="flex items-center gap-4">
                      <img class="w-12 h-12 rounded-full border border-surface-200 dark:border-surface-700" [src]="c.avatar" [alt]="c.name" />
                      <div class="flex-1">
                        <div class="text-surface-950 dark:text-surface-50 text-base font-medium">{{ c.name }}</div>
                        <div class="text-surface-500 dark:text-surface-400 text-sm">{{ c.role }}</div>
                      </div>
                    </div>
                  }
                </div>
              </div>
              <button pButton severity="secondary" [outlined]="true" class="w-full" [label]="s.viewCommentsLabel"></button>
            </div>
            <p-divider class="!my-7" />
            <div class="flex gap-2">
              @for (icon of a.socials; track icon) {
                <button pButton [icon]="icon" severity="secondary" [rounded]="true" class="flex flex-1 !w-full !rounded-[7rem]"></button>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CmsDetail {
  readonly a = CMS_ARTICLE;
  readonly s = CMS_DETAIL_SIDEBAR;
}
