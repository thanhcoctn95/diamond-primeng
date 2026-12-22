import {
  Component,
  Input,
  ContentChildren,
  QueryList,
  AfterContentInit,
  ViewChild,
  TemplateRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabsModule } from 'primeng/tabs';

/**
 * Tab Panel Component - Must be declared first to avoid forward reference error
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-common-tab-panel',
  standalone: true,
  template: `<ng-template #content><ng-content></ng-content></ng-template>`,
})
export class CommonTabPanelComponent {
  @Input() title: string = '';
  @Input() icon?: string;
  @Input() disabled: boolean = false;
  @ViewChild('content', { static: true }) content!: TemplateRef<any>;
}

/**
 * Common Tabs Component
 * Tái sử dụng cho toàn hệ thống
 *
 * Usage:
 * <app-common-tabs [activeIndex]="0">
 *   <app-common-tab-panel title="Tab 1" icon="pi pi-user">
 *     Content 1
 *   </app-common-tab-panel>
 *   <app-common-tab-panel title="Tab 2" icon="pi pi-cog">
 *     Content 2
 *   </app-common-tab-panel>
 * </app-common-tabs>
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-common-tabs',
  standalone: true,
  imports: [CommonModule, TabsModule],
  templateUrl: './common-tabs.component.html',
  styleUrls: ['./common-tabs.component.scss'],
})
export class CommonTabsComponent implements AfterContentInit {
  @Input() activeIndex: number = 0;

  /**
   * 'custom' (default): HRM tab styling (padded tab list / panels).
   * 'default': plain PrimeNG / Diamond Tabs styling (UI Kit).
   */
  @Input() appearance: 'custom' | 'default' = 'custom';
  @ContentChildren(CommonTabPanelComponent)
  tabPanels!: QueryList<CommonTabPanelComponent>;

  tabs: CommonTabPanelComponent[] = [];
  activeValue = '0';

  ngAfterContentInit() {
    this.tabs = this.tabPanels.toArray();
    this.activeValue = this.activeIndex.toString();
  }

  onTabChange(value: string | number | undefined): void {
    this.activeValue = (value ?? this.activeIndex).toString();
  }
}
