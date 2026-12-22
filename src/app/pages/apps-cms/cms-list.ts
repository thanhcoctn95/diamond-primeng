import { Component, computed, DestroyRef, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CMS_POST_COLUMNS, CMS_SLIDE_INTERVAL, CMS_SLIDES } from '../../mock/apps-cms/cms.mock';

/** Apps / CMS / List — slider hero tự chuyển (fade) + 3 cột bài viết. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-cms-list',
  standalone: true,
  imports: [NgTemplateOutlet],
  template: `
    <div class="p-4 md:p-6 card">
      <!-- Hero slider -->
      <div class="relative w-full h-80 md:h-96 lg:h-[525px] rounded-2xl md:rounded-3xl overflow-hidden">
        <div class="relative w-full h-full">
          @for (s of slides; track s.image; let i = $index) {
            <div class="absolute inset-0 transition-opacity duration-1000 ease-in-out" [class]="current() === i ? 'opacity-100' : 'opacity-0'">
              <img class="w-full h-full object-cover" [src]="s.image" [alt]="s.title" />
              <div class="absolute inset-0 bg-linear-to-b from-black/0 to-black/30 to-70%"></div>
            </div>
          }
        </div>
        <div class="absolute w-full h-full flex flex-col justify-end gap-3 md:gap-4 top-0 left-0 p-4 md:p-6 lg:p-8">
          <div class="flex flex-col gap-1 md:gap-2">
            <div class="text-surface-0 dark:text-surface-0 text-md md:text-lg font-medium leading-relaxed">{{ slide().category }}</div>
            <div class="max-w-xs md:max-w-md text-surface-0 dark:text-surface-0 text-2xl md:text-3xl lg:text-4xl font-medium leading-tight">{{ slide().title }}</div>
          </div>
          <div class="flex items-center gap-2 md:gap-3">
            <div class="p-1 rounded-full border border-white/70 flex items-center overflow-hidden">
              <img class="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover" [src]="slide().author.avatar" [alt]="slide().author.name" />
            </div>
            <div class="flex flex-col pr-12">
              <div class="text-surface-0 dark:text-surface-0 text-lg font-medium leading-relaxed">{{ slide().author.name }}</div>
              <div class="text-white/70 dark:text-white/70 text-sm font-normal leading-tight">{{ slide().author.role }}</div>
            </div>
          </div>
        </div>
        <div class="absolute right-0 bottom-0 bg-white/25 rounded-tl-2xl md:rounded-tl-3xl border border-r-0 border-b-0 border-white/30 flex items-center text-surface-0">
          <button type="button" class="px-4 md:px-6 py-3 md:py-4 flex items-center justify-center hover:opacity-75 transition-opacity cursor-pointer" (click)="prev()">
            <i class="pi pi-arrow-left text-sm md:text-base pointer-events-none"></i>
          </button>
          <div class="w-px h-2 md:h-3 bg-white/25"></div>
          <button type="button" class="px-4 md:px-6 py-3 md:py-4 flex items-center justify-center hover:opacity-75 transition-opacity cursor-pointer" (click)="next()">
            <i class="pi pi-arrow-right text-sm md:text-base pointer-events-none"></i>
          </button>
        </div>
      </div>

      <!-- Bài viết -->
      <div class="mt-8 md:mt-12 grid grid-cols-12 gap-0">
        <div class="col-span-12 lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r border-dashed border-surface-200 dark:border-surface-700 pr-0 lg:pr-6 pb-8 lg:pb-0">
          <ng-container *ngTemplateOutlet="column; context: { $implicit: columns[0] }" />
        </div>
        <div class="col-span-12 lg:col-span-4 xl:col-span-6 border-b lg:border-b-0 lg:border-r border-dashed border-surface-200 dark:border-surface-700 px-0 lg:px-6 py-8 lg:py-0">
          <ng-container *ngTemplateOutlet="column; context: { $implicit: columns[1] }" />
        </div>
        <div class="col-span-12 lg:col-span-4 xl:col-span-3 pl-0 lg:pl-6 pt-8 lg:pt-0">
          <ng-container *ngTemplateOutlet="column; context: { $implicit: columns[2] }" />
        </div>
      </div>
    </div>

    <ng-template #column let-posts>
      <div class="flex flex-col gap-6">
        @for (p of posts; track p.title; let last = $last) {
          <div class="flex flex-col" [class]="p.imagePosition === 'below-title' ? 'gap-6' : 'gap-4'">
            <div class="flex flex-col gap-2">
              <div class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal">
                <span class="uppercase">{{ p.category }}</span> - <span class="uppercase">{{ p.date }}</span>
              </div>
              @if (p.imagePosition === 'top') {
                <div class="h-48 md:h-64 bg-surface-100 dark:bg-surface-800 rounded-2xl md:rounded-3xl overflow-hidden">
                  <img class="w-full h-full object-cover" [src]="p.image" [alt]="p.title" />
                </div>
              }
              <h3 class="text-surface-900 dark:text-surface-0 text-xl md:text-2xl font-medium leading-tight">{{ p.title }}</h3>
            </div>
            @if (p.imagePosition === 'below-title') {
              <div class="h-64 md:h-72 bg-surface-100 dark:bg-surface-800 rounded-2xl md:rounded-3xl overflow-hidden">
                <img class="w-full h-full object-cover" [src]="p.image" [alt]="p.title" />
              </div>
            }
            <p class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal">{{ p.description }}</p>
            <div class="flex items-center gap-2">
              <span class="text-primary-600 dark:text-primary-400 text-base font-medium leading-normal cursor-pointer">{{ p.link }}</span>
              <i class="pi pi-arrow-right text-primary-600 dark:text-primary-400 text-xs"></i>
            </div>
          </div>
          @if (!last) {
            <div class="w-full h-0 border-t border-dashed border-surface-200 dark:border-surface-700"></div>
          }
        }
      </div>
    </ng-template>
  `,
})
export class CmsList implements OnInit {
  readonly slides = CMS_SLIDES;
  readonly columns = CMS_POST_COLUMNS;
  readonly current = signal(0);
  readonly slide = computed(() => this.slides[this.current()]);

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const timer = setInterval(() => this.next(), CMS_SLIDE_INTERVAL);
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }

  next(): void {
    this.current.update((i) => (i + 1) % this.slides.length);
  }

  prev(): void {
    this.current.update((i) => (i === 0 ? this.slides.length - 1 : i - 1));
  }
}
