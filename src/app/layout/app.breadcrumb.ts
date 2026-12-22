import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { filter, map, startWith } from 'rxjs';
import { APP_MENU } from './menu.model';

/** Nhóm menu mà Diamond chỉ hiện tiêu đề trang (vd. "Banking Dashboard"), không hiện đường dẫn. */
const TITLE_ONLY_GROUPS = new Set(['Dashboards']);

/**
 * Breadcrumb như Diamond:
 * - Trang thuộc menu: "Nhóm / Menu con / Mục" (vd. "Apps / CMS / Detail"); nếu tiêu đề route khác tên mục menu
 *   thì thêm tiêu đề route ở cuối (vd. "Apps / Mail / Inbox").
 * - Nhóm Dashboards: chỉ tiêu đề route ("E-Commerce Dashboard").
 * - Route không có trong menu: chỉ tiêu đề route.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: '[app-breadcrumb]',
  standalone: true,
  template: `
    <nav class="layout-breadcrumb" aria-label="Breadcrumb">
      <ol>
        @for (b of crumbs(); track $index; let last = $last) {
          <li class="text-surface-950 dark:text-surface-0 title-h7 text-xl" [attr.aria-current]="last ? 'page' : null">{{ b }}</li>
          @if (!last) {
            <li class="layout-breadcrumb-chevron" aria-hidden="true">/</li>
          }
        }
      </ol>
    </nav>
  `,
})
export class AppBreadcrumb {
  private readonly router = inject(Router);

  readonly crumbs = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      startWith(null),
      map(() => this.build()),
    ),
    { initialValue: [] as string[] },
  );

  private build(): string[] {
    const url = '/' + this.router.url.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
    const title = this.routeTitle();
    // Khớp đúng link menu; nếu không (trang con như /apps/mail/detail/1), dò ngược từng cấp cha.
    let chain = findChain(url);
    for (let p = parentPath(url); !chain && p.split('/').length > 2; p = parentPath(p)) chain = findChain(p) ?? findChain(p, true);
    if (!chain) return title ? [title] : [];
    if (TITLE_ONLY_GROUPS.has(chain[0])) return title ? [title] : [chain[chain.length - 1]];
    const out = [...chain];
    if (title && title !== out[out.length - 1]) out.push(title);
    return out;
  }

  /** `data.breadcrumb` của route sâu nhất. */
  private routeTitle(): string | undefined {
    let node: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    let title: string | undefined;
    while (node) {
      title = node.routeConfig?.data?.['breadcrumb'] ?? title;
      node = node.firstChild;
    }
    return title;
  }
}

function linkOf(item: MenuItem): string | null {
  const l = item.routerLink;
  if (!l) return null;
  return '/' + (Array.isArray(l) ? l.join('/') : String(l)).replace(/^\/+/, '');
}

function parentPath(url: string): string {
  return url.substring(0, url.lastIndexOf('/')) || '/';
}

/** Tìm chuỗi nhãn menu tới mục có link = url (hoặc, nếu byPrefix, mục có link nằm dưới url). */
function findChain(url: string, byPrefix = false, items: MenuItem[] = APP_MENU, trail: string[] = []): string[] | null {
  for (const item of items) {
    const here = [...trail, item.label ?? ''];
    const link = linkOf(item);
    if (link && (byPrefix ? link.startsWith(url + '/') : link === url)) return here;
    if (item.items) {
      const found = findChain(url, byPrefix, item.items, here);
      if (found) return found;
    }
  }
  return null;
}
