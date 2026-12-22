import {
  Component,
  Input,
  Output,
  EventEmitter,
  ContentChild,
  TemplateRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-panel',
  standalone: true,
  imports: [CommonModule, PanelModule],
  host: { '[class.custom-panel--default]': "appearance === 'default'" },
  templateUrl: './custom-panel.component.html',
  styleUrls: ['./custom-panel.component.scss'],
})
export class CustomPanelComponent {
  @Input() header?: string;
  @Input() toggleable: boolean = false;
  @Input() collapsed: boolean = false;
  @Input() styleClass?: string;
  @Input() showHeader: boolean = true;

  /**
   * 'custom' (default): compact HRM style (smaller padding, shadow).
   * 'default': PrimeNG / Diamond default styling (UI Kit).
   */
  @Input() appearance: 'custom' | 'default' = 'custom';

  /** Render the footer slot (set false when no [footer] content is projected) */
  @Input() showFooter: boolean = true;

  /**
   * Icon hiển thị bên trái header
   * Ví dụ: 'pi pi-filter', 'pi pi-list'
   */
  @Input() headerIcon?: string;

  /**
   * Tiêu đề header (dùng khi muốn header có icon + text)
   * Nếu dùng headerTitle, không cần truyền slot [header]
   */
  @Input() headerTitle?: string;

  /**
   * Mô tả ngắn hiển thị dưới headerTitle
   */
  @Input() headerSubtitle?: string;

  /**
   * Template cho header actions (buttons, etc.)
   */
  @ContentChild('headerActions') headerActionsTemplate?: TemplateRef<any>;

  /**
   * Template for extra header icons/buttons rendered before the toggle button
   * (PrimeNG "icons" slot). Usage: <ng-template #icons>...</ng-template>
   */
  @ContentChild('icons') iconsTemplate?: TemplateRef<any>;

  /**
   * Template for the toggle button icon; context $implicit = collapsed.
   * Usage: <ng-template #toggleIcon let-collapsed>...</ng-template>
   */
  @ContentChild('toggleIcon') toggleIconTemplate?: TemplateRef<any>;

  @Output() collapsedChange = new EventEmitter<boolean>();
  @Output() onCollapse = new EventEmitter<void>();
  @Output() onExpand = new EventEmitter<void>();

  /**
   * Có hiển thị header với icon + title tự động không
   */
  get hasAutoHeader(): boolean {
    return !!(this.headerIcon || this.headerTitle);
  }

  onToggle(event: any): void {
    this.collapsed = event.collapsed;
    this.collapsedChange.emit(this.collapsed);

    if (this.collapsed) {
      this.onCollapse.emit();
    } else {
      this.onExpand.emit();
    }
  }
}
