import { CommonModule } from '@angular/common';
import { Component, Input, inject, ChangeDetectionStrategy } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';
import { LayoutService } from '../../../layout/layout.service';
import { I18nService } from '../../i18n/i18n.service';

/**
 * Mapping từ số cột sang Tailwind class
 * Cần khai báo tĩnh để Tailwind purge không loại bỏ
 */
const COL_SPAN_CLASSES: Record<number, string> = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  6: 'lg:col-span-6',
  7: 'lg:col-span-7',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  10: 'lg:col-span-10',
  11: 'lg:col-span-11',
  12: 'lg:col-span-12',
};

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-list-detail-layout',
  standalone: true,
  imports: [CommonModule, DrawerModule],
  template: `
    <div class="grid grid-cols-12 gap-4">
      <!-- Filter area: visible in left & top modes, hidden in icon mode -->
      <div *ngIf="!layoutService.isFilterIcon()" [ngClass]="filterAreaClass">
        <ng-content select="[slot='left']"></ng-content>
      </div>

      <!-- Main content area -->
      <div [ngClass]="mainAreaClass">
        <ng-content select="[slot='right']"></ng-content>
      </div>
    </div>

    <!-- Filter Drawer: shown when filterPosition='icon' and user clicks filter button -->
    <p-drawer
      [header]="t('common.filter')"
      [visible]="layoutService.isFilterDrawerVisible()"
      (visibleChange)="onFilterDrawerVisibleChange($event)"
      position="right"
      [modal]="true"
      [style]="{ width: drawerWidth }"
    >
      <ng-content select="[slot='filter-drawer']"></ng-content>
    </p-drawer>
  `,
  styles: [],
})
export class ListDetailLayoutComponent {
  layoutService = inject(LayoutService);
  private readonly i18n = inject(I18nService);

  @Input() leftCols: number = 3;
  @Input() rightCols: number = 9;

  t(key: string): string {
    return this.i18n.t(key);
  }

  get drawerWidth(): string {
    if (typeof window === 'undefined') return '480px';
    const w = window.innerWidth;
    if (w < 640) return '100%';
    if (w < 1024) return '480px';
    return '576px';
  }

  /**
   * Filter area CSS class:
   * - left mode: standard column span (e.g. lg:col-span-3)
   * - top mode: full width (col-span-12) → stacks above main content
   */
  get filterAreaClass(): string {
    if (this.layoutService.isFilterTop()) {
      return 'col-span-12';
    }
    return `col-span-12 ${COL_SPAN_CLASSES[this.leftCols] || 'lg:col-span-3'}`;
  }

  /**
   * Main content area CSS class:
   * - left mode: remaining columns (e.g. lg:col-span-9)
   * - top/icon mode: full width (col-span-12)
   */
  get mainAreaClass(): string {
    if (this.layoutService.isFilterLeft()) {
      return `col-span-12 ${COL_SPAN_CLASSES[this.rightCols] || 'lg:col-span-9'}`;
    }
    return 'col-span-12';
  }

  onFilterDrawerVisibleChange(visible: boolean) {
    if (visible) {
      this.layoutService.openFilterDrawer();
      return;
    }

    this.layoutService.closeFilterDrawer();
  }
}
