import { CommonModule } from '@angular/common';
import {
  Component,
  ContentChild,
  DestroyRef,
  EventEmitter,
  forwardRef,
  Input,
  inject,
  type OnChanges,
  type OnInit,
  Output,
  type SimpleChanges,
  type TemplateRef, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  type ControlValueAccessor,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import type { TreeNode } from 'primeng/api';
import { TreeModule } from 'primeng/tree';
import { BaseComponent } from '../../base.component';
import { CustomInputComponent } from '../custom-input/custom-input.component';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-tree',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TreeModule,
    CustomInputComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomTreeComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-tree.component.html',
  styleUrls: ['./custom-tree.component.scss'],
})
export class CustomTreeComponent
  implements ControlValueAccessor, OnInit, OnChanges
{
  // === Basic Options ===
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Input() treeNodes: TreeNode[] = [];

  /** Two-way binding for selection (alternative to ControlValueAccessor) */
  @Input() selection: TreeNode[] | TreeNode | null = null;
  @Output() selectionChange = new EventEmitter<TreeNode[] | TreeNode | null>();

  // === Selection Options ===
  /** Selection mode: 'single' | 'multiple' | 'checkbox' | null (no selection) */
  @Input() selectionMode: 'single' | 'multiple' | 'checkbox' | null =
    'checkbox';

  /** Readonly mode - disable all interactions */
  @Input() readonly: boolean = false;

  /** Meta key selection for multiple mode */
  @Input() metaKeySelection: boolean = false;

  // === Search Options ===
  @Input() showSearch: boolean = true;
  @Input() searchPlaceholder: string = '';

  // === Display Options ===
  @Input() emptyMessage: string = '';
  @Input() loadingMessage: string = '';
  @Input() maxHeight: string = '300px';

  /** Show border container around tree */
  @Input() showBorder: boolean = true;

  /** Custom style class for tree container */
  @Input() containerClass: string = '';

  /** Class for the scroll wrapper around p-tree (use '' for a bare tree, e.g. UI Kit demo) */
  @Input() contentClass: string = 'overflow-y-auto p-3';

  /** Class applied to the p-tree host (e.g. 'w-full md:w-120') */
  @Input() treeStyleClass: string = 'w-full';

  /** Default icon when node has no icon */
  @Input() defaultIcon: string = 'pi pi-key';

  /** Propagate selection up/down in checkbox mode */
  @Input() propagateSelectionUp: boolean = true;
  @Input() propagateSelectionDown: boolean = true;

  // === Custom Templates ===
  @ContentChild('nodeTemplate') nodeTemplate?: TemplateRef<any>;

  // === Events ===
  @Output() nodeSelect = new EventEmitter<any>();
  @Output() nodeUnselect = new EventEmitter<any>();
  @Output() nodeExpand = new EventEmitter<any>();
  @Output() nodeCollapse = new EventEmitter<any>();
  @Output() searchChange = new EventEmitter<string>();

  searchControl = new FormControl('');
  selectedNodes: TreeNode[] | TreeNode | null = [];

  private destroyRef = inject(DestroyRef);
  private readonly i18n = inject(I18nService);
  private onChange: (value: TreeNode[] | TreeNode | null) => void = () => {};
  private onTouched: () => void = () => {};

  get resolvedSearchPlaceholder(): string {
    return this.searchPlaceholder || this.i18n.t('common.searchPlaceholder');
  }

  get resolvedEmptyMessage(): string {
    return this.emptyMessage || this.i18n.t('common.noMatchingData');
  }

  get resolvedLoadingMessage(): string {
    return this.loadingMessage || this.i18n.t('common.loading');
  }

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((searchTerm) => {
        this.searchChange.emit(searchTerm || '');
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Sync external selection input to internal selectedNodes
    if (changes['selection'] && !changes['selection'].isFirstChange()) {
      this.syncSelectionToInternal(this.selection);
    }
  }

  private syncSelectionToInternal(value: TreeNode[] | TreeNode | null): void {
    if (this.selectionMode === 'single') {
      this.selectedNodes = Array.isArray(value) ? value[0] || null : value;
    } else {
      this.selectedNodes = value || [];
    }
  }

  writeValue(value: TreeNode[] | TreeNode | null): void {
    this.syncSelectionToInternal(value);
  }

  registerOnChange(fn: (value: TreeNode[] | TreeNode | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onSelectionChange(selectedNodes: TreeNode[] | TreeNode | null): void {
    if (this.readonly) return;

    this.selectedNodes = selectedNodes;
    // Emit for two-way binding [(selection)]
    this.selectionChange.emit(selectedNodes);
    // For ControlValueAccessor (formControl)
    this.onChange(selectedNodes);
    this.onTouched();
  }

  onNodeSelectEvent(event: any): void {
    if (this.readonly) return;
    this.nodeSelect.emit(event);
  }

  onNodeUnselectEvent(event: any): void {
    if (this.readonly) return;
    this.nodeUnselect.emit(event);
  }

  onNodeExpandEvent(event: any): void {
    this.nodeExpand.emit(event);
  }

  onNodeCollapseEvent(event: any): void {
    this.nodeCollapse.emit(event);
  }

  /** Get container classes based on options */
  get containerClasses(): string {
    const classes: string[] = [];

    if (this.showBorder) {
      classes.push(
        'border',
        'border-surface-300',
        'dark:border-surface-600',
        'rounded-md',
      );
    }

    if (this.readonly) {
      classes.push('pointer-events-none', 'opacity-80');
    }

    if (this.containerClass) {
      classes.push(this.containerClass);
    }

    return classes.join(' ');
  }

  /** Check if using custom node template */
  get hasCustomTemplate(): boolean {
    return !!this.nodeTemplate;
  }

  /** Normalize icon class for PrimeNG icons */
  getIconClass(icon?: string): string {
    return BaseComponent.normalizeIconClass(icon, this.defaultIcon);
  }

  /**
   * Get node icon from node.icon / node.data.icon, or from
   * data.expandedIcon / data.collapsedIcon depending on the expanded state
   * (e.g. folder-open vs folder).
   */
  getNodeIcon(node: TreeNode): string {
    const data = (node.data as any) ?? {};
    const stateIcon = node.expanded
      ? data.expandedIcon || data.collapsedIcon
      : data.collapsedIcon || data.expandedIcon;
    const icon = node.icon || data.icon || stateIcon;
    return this.getIconClass(icon);
  }
}
