import { AfterViewInit, Component, computed, DestroyRef, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { CMS_ARTICLE, CMS_TOC, CMS_TOC_SCROLL_OFFSET, CMS_TOC_SPY_THRESHOLD, CMS_TOC_TITLE } from '../../mock/apps-cms/cms.mock';
import { CmsArticle } from './cms-article';

type Scroller = HTMLElement | Window;

/** Apps / CMS / Detail 2 — bài viết + mục lục "On this page" bám dính, tự đánh dấu mục đang đọc. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-cms-detail2',
  standalone: true,
  imports: [TagModule, CmsArticle],
  template: `
    <div class="p-6 card">
      <div class="grid grid-cols-12 gap-6 xl:gap-11">
        <div class="col-span-12 xl:col-span-8 min-w-0">
          <div class="flex flex-col gap-6 mb-8">
            <div class="flex flex-col gap-2">
              <div class="flex items-center gap-2">
                <p-tag [value]="a.category" severity="secondary" class="!font-normal !leading-normal" />
                <div class="text-surface-500 dark:text-surface-400 text-base">{{ a.kicker }}</div>
              </div>
              <h1 id="manufacturing-giants" class="text-surface-900 dark:text-surface-0 text-4xl font-medium leading-tight wrap-break-word">{{ a.title }}</h1>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex items-center gap-2">
                <img [src]="a.author.avatar" [alt]="a.author.name" class="w-6 h-6 rounded-full border border-surface-200 dark:border-surface-700" />
                <div class="text-surface-500 dark:text-surface-400 text-base">{{ a.author.name }}</div>
              </div>
              <div class="w-px h-3 bg-surface-200 dark:bg-surface-700"></div>
              <div class="text-surface-500 dark:text-surface-400 text-base">{{ a.date }}</div>
              <div class="w-px h-3 bg-surface-200 dark:bg-surface-700"></div>
              <div class="text-surface-500 dark:text-surface-400 text-base">{{ a.readTime }}</div>
            </div>
            <div class="h-96 relative rounded-3xl overflow-hidden">
              <img [src]="a.heroImage" [alt]="a.title" class="w-full h-full object-cover" />
            </div>
          </div>
          <app-cms-article [withToc]="true" />
        </div>

        <div class="hidden xl:block xl:col-span-4 relative">
          <div class="sticky top-6 max-h-[calc(100vh-3rem)]">
            <div class="w-full pl-6 flex flex-col">
              <div class="flex items-center gap-5 relative">
                <div class="flex items-center justify-center w-8 h-8 rounded-full border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 relative z-10 shrink-0">
                  <i class="pi pi-list text-surface-900 dark:text-surface-0 text-xs"></i>
                </div>
                <div class="text-surface-500 dark:text-surface-400 text-base">{{ tocTitle }}</div>
              </div>
              <div class="space-y-0 relative">
                <div class="absolute left-4 top-[-20px] w-px bg-surface-200 dark:bg-surface-700" [style.height.px]="toc.length * 44"></div>
                <div
                  class="absolute left-4 w-[2px] rounded-lg h-6 bg-surface-900 dark:bg-surface-100 transition-all duration-300 ease-in-out top-0"
                  [style.transform]="'translateY(' + indicatorOffset() + 'px) translateX(-0.5px)'"
                ></div>
                <div class="absolute left-4 w-2 h-2 rounded-full bg-surface-200 dark:bg-surface-700 translate-x-[-3px] z-10" [style.top.px]="toc.length * 44 - 22"></div>
                @for (t of toc; track t.id) {
                  <div
                    class="flex items-center gap-5 h-11 cursor-pointer hover:text-surface-900 dark:hover:text-surface-0 transition-colors relative"
                    [class]="active() === t.id ? 'dark:text-surface-0 text-surface-900' : 'dark:text-surface-400 text-surface-500'"
                    (click)="scrollToSection(t.id)"
                  >
                    <div class="w-8 flex justify-center items-center"></div>
                    <div class="flex-1 text-base truncate">{{ t.label }}</div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CmsDetail2 implements AfterViewInit {
  readonly a = CMS_ARTICLE;
  readonly toc = CMS_TOC;
  readonly tocTitle = CMS_TOC_TITLE;
  readonly active = signal(CMS_TOC[0].id);

  /** Vị trí thanh chỉ báo: mỗi mục cao 44px, mục đầu lệch xuống 13px, mục cuối lệch lên 4px (như Diamond). */
  readonly indicatorOffset = computed(() => {
    const i = this.toc.findIndex((t) => t.id === this.active());
    return i * 44 + (i === 0 ? 13 : i === this.toc.length - 1 ? -4 : 0);
  });

  private readonly destroyRef = inject(DestroyRef);
  private blocked = false;

  /**
   * Vùng cuộn đổi theo kiểu menu (Static… cuộn trong .layout-content-wrapper, Horizontal/mobile cuộn window),
   * nên dò lại mỗi lần dùng; nghe scroll ở capture phase trên document để bắt được cả hai.
   */
  private get scroller(): Scroller {
    return this.findScroller();
  }

  ngAfterViewInit(): void {
    const handler = () => this.spy();
    document.addEventListener('scroll', handler, { passive: true, capture: true });
    this.destroyRef.onDestroy(() => document.removeEventListener('scroll', handler, { capture: true }));
    this.spy();
  }

  scrollToSection(id: string): void {
    this.active.set(id);
    const el = document.getElementById(id);
    if (!el) return;
    this.blocked = true;
    const top = el.getBoundingClientRect().top - CMS_TOC_SCROLL_OFFSET;
    const sc = this.scroller;
    if (sc instanceof HTMLElement) {
      sc.scrollTo({ top: sc.scrollTop + top - sc.getBoundingClientRect().top, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: top + window.scrollY, behavior: 'smooth' });
    }
    setTimeout(() => {
      this.blocked = false;
      setTimeout(() => this.spy(), 50);
    }, 800);
  }

  /** Vùng cuộn: .layout-content-wrapper nếu nó tự cuộn, nếu không thì window. */
  private findScroller(): Scroller {
    const w = document.querySelector<HTMLElement>('.layout-content-wrapper');
    return w && w.scrollHeight > w.clientHeight && /(auto|scroll)/.test(getComputedStyle(w).overflowY) ? w : window;
  }

  private spy(): void {
    if (this.blocked) return;
    const s = this.scroller;
    const scrollTop = s instanceof HTMLElement ? s.scrollTop : window.scrollY;
    const tops = this.toc
      .map((t) => ({ id: t.id, el: document.getElementById(t.id) }))
      .filter((t): t is { id: string; el: HTMLElement } => !!t.el)
      .map((t) => {
        const r = t.el.getBoundingClientRect();
        const top = s instanceof HTMLElement ? r.top - s.getBoundingClientRect().top + s.scrollTop : r.top + window.scrollY;
        return { id: t.id, top };
      })
      .sort((x, y) => x.top - y.top);
    if (!tops.length) return;
    let current = tops[0].id;
    for (const t of tops) {
      if (scrollTop >= t.top - CMS_TOC_SPY_THRESHOLD) current = t.id;
      else break;
    }
    this.active.set(current);
  }
}
