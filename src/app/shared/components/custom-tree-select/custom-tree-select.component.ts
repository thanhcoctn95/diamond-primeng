import {
  Component,
  EventEmitter,
  Input,
  Output,
  AfterViewInit,
  HostBinding,
  ElementRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TreeNode } from 'primeng/api';
import { BaseComponent } from '../../base.component';
import { PrimeNG } from 'primeng/config';
import { TreeSelectModule } from 'primeng/treeselect';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-tree-select',
  standalone: true,
  imports: [CommonModule, FormsModule, TreeSelectModule],
  template: `
    <div [class]="wrapperClass">
      <label *ngIf="label" class="font-semibold">{{ label }}</label>
      <p-treeselect
        [options]="options"
        [(ngModel)]="model"
        [display]="display"
        [selectionMode]="selectionMode"
        [placeholder]="placeholder"
        [filter]="filter"
        [filterPlaceholder]="resolvedFilterPlaceholder"
        [filterBy]="filterBy"
        [filterMode]="filterMode"
        [metaKeySelection]="metaKeySelection"
        [showClear]="showClear"
        [class]="styleClass"
        [panelStyle]="panelStyle"
        [appendTo]="appendTo"
        (ngModelChange)="onModelChange($event)"
      >
        @if (nodeIcons) {
          <ng-template let-node pTemplate="item">
            <div class="flex items-center gap-2">
              <i
                [class]="normalizeIcon(node.data?.icon || node.icon)"
                class="text-sm"
              ></i>
              <span>{{ node.label }}</span>
            </div>
          </ng-template>
        }
      </p-treeselect>
    </div>
  `,
  styles: [
    // Always show caret; only when filled swap caret with clear X on hover/focus.
    `
      :host ::ng-deep .p-treeselect {
        position: relative;
      }
    `,
    `
      :host(.cts-clearable) ::ng-deep .p-treeselect .p-treeselect-label,
      :host(.cts-clearable) ::ng-deep .p-treeselect .p-treeselect-label-container {
        padding-right: 2.25rem;
      }
    `,
    `
      :host ::ng-deep .p-treeselect .p-treeselect-clear-icon {
        position: absolute;
        right: 0.75rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--p-text-color-secondary);
        opacity: 0;
        visibility: hidden;
        transition:
          opacity 0.15s ease,
          visibility 0.15s ease,
          color 0.15s ease;
        pointer-events: none;
      }
    `,
    `
      :host ::ng-deep .p-treeselect .p-treeselect-dropdown {
        transition: opacity 0.15s ease;
      }
    `,
    `
      :host
        ::ng-deep
        .p-treeselect.p-inputwrapper-filled:hover
        .p-treeselect-clear-icon,
      :host
        ::ng-deep
        .p-treeselect.p-inputwrapper-filled.p-focus
        .p-treeselect-clear-icon {
        opacity: 1;
        visibility: visible;
        color: var(--p-text-color);
        pointer-events: auto;
      }
    `,
    `
      :host(.cts-clearable)
        ::ng-deep
        .p-treeselect.p-inputwrapper-filled:hover
        .p-treeselect-dropdown,
      :host(.cts-clearable)
        ::ng-deep
        .p-treeselect.p-inputwrapper-filled.p-focus
        .p-treeselect-dropdown {
        opacity: 0;
        pointer-events: none;
      }
    `,
    // Add comfortable padding for filter header
    `
      :host ::ng-deep .p-treeselect-panel .p-treeselect-header {
        padding: 0.5rem 0.75rem;
      }
    `,
    `
      :host
        ::ng-deep
        .p-treeselect-panel
        .p-treeselect-header
        .p-treeselect-filter-container
        .p-inputtext {
        padding: 0.5rem 0.75rem;
        width: 100%;
      }
    `,
    // Limit panel height - only scroll on tree content, not panel
    `
      :host ::ng-deep .p-treeselect-panel {
        max-height: 24rem;
        overflow: hidden;
      }
    `,
    `
      :host ::ng-deep .p-treeselect-panel .p-tree {
        max-height: 20rem;
        overflow: auto;
      }
    `,
  ],
})
export class CustomTreeSelectComponent
  extends BaseComponent
  implements AfterViewInit
{
  @Input() label: string | null = null;
  @Input() options: TreeNode[] = [];
  @Input() placeholder: string = '';
  @Input() selectionMode: 'single' | 'multiple' | 'checkbox' = 'checkbox';
  @Input() display: 'comma' | 'chip' = 'chip';
  @Input() filter: boolean = true;
  @Input() filterPlaceholder: string = '';
  @Input() filterBy: string = 'label';
  @Input() filterMode: 'lenient' | 'strict' = 'lenient';
  @Input() metaKeySelection: boolean = false;
  @Input() defaultIcon: string = 'pi pi-key';
  @Input() showClear: boolean = true;
  // ---- Opt-in để dựng như p-treeselect mặc định (mặc định giữ hành vi cũ) ----
  /** Class của khối bọc label + ô chọn. */
  @Input() wrapperClass: string = 'flex flex-col gap-1';
  /** Class của p-treeselect. */
  @Input() styleClass: string = 'w-full';
  /** Style panel; null = rộng theo ô chọn (mặc định PrimeNG). */
  @Input() panelStyle: Record<string, string> | null = { width: '24rem' };
  @Input() appendTo: any = null;
  /** Vẽ icon cho từng node (template item riêng); false = template mặc định của PrimeNG. */
  @Input() nodeIcons: boolean = true;

  @HostBinding('class.cts-clearable') get clearable(): boolean {
    return this.showClear;
  }

  /** Mảng node (multiple/checkbox) hoặc một node (single). */
  @Input() model: any = [];
  @Output() modelChange = new EventEmitter<any>();

  constructor(
    protected override primeng: PrimeNG,
    private el: ElementRef,
    private readonly i18n: I18nService,
  ) {
    super(primeng);
  }

  get resolvedFilterPlaceholder(): string {
    return this.filterPlaceholder || this.i18n.t('common.searchPlaceholder');
  }

  ngAfterViewInit(): void {
    this.setClearIconTitle();
  }

  private setClearIconTitle(): void {
    try {
      const host: HTMLElement = this.el.nativeElement as HTMLElement;
      host
        .querySelectorAll<HTMLElement>('.p-treeselect-clear-icon')
        .forEach((el) => {
          const clearLabel = this.i18n.t('common.deleteTooltip');
          el.setAttribute('title', clearLabel);
          el.setAttribute('aria-label', clearLabel);
        });
    } catch {}
  }

  emitChange() {
    this.modelChange.emit(this.model);
  }

  normalizeIcon(icon?: string): string {
    return BaseComponent.normalizeIconClass(icon, this.defaultIcon);
  }

  onModelChange(value: any) {
    // Khi nhấn clear, PrimeNG trả null → chuẩn hoá về mảng rỗng
    if (value == null) {
      this.model = this.selectionMode === 'single' ? null : [];
    }
    this.emitChange();
  }
}
