import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  EventEmitter,
  inject,
  Input,
  type OnChanges,
  type OnDestroy,
  type OnInit,
  Output,
  type SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable, Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import type {
  FilterAndControlConfig,
  FilterControlOption,
  FilterOption,
  FilterValues,
} from '../../models/table-filter.model';
import { CustomButtonComponent } from '../custom-button/custom-button.component';
import { CustomCheckboxComponent } from '../custom-checkbox/custom-checkbox.component';
import { CustomDateComponent } from '../custom-date/custom-date.component';
import { CustomDropdownComponent } from '../custom-dropdown/custom-dropdown.component';
import { CustomInputComponent } from '../custom-input/custom-input.component';
import { CustomTreeSelectComponent } from '../custom-tree-select/custom-tree-select.component';
import { LayoutService } from '../../../layout/layout.service';
import { I18nService } from '../../i18n/i18n.service';

// Các loại filter "instant" (debounce ngắn): select, multiSelect, date, dateRange, checkbox, treeSelect
const INSTANT_FILTER_TYPES = new Set([
  'select',
  'multiSelect',
  'date',
  'dateRange',
  'checkbox',
  'treeSelect',
]);

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-table-filter',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CustomInputComponent,
    CustomDropdownComponent,
    CustomDateComponent,
    CustomButtonComponent,
    CustomCheckboxComponent,
    CustomTreeSelectComponent,
  ],
  templateUrl: './table-filter.component.html',
  styleUrls: ['./table-filter.component.scss'],
})
export class TableFilterComponent implements OnInit, OnChanges, OnDestroy {
  private layoutService = inject(LayoutService);
  private readonly i18n = inject(I18nService);

  private readonly emptyConfig: FilterAndControlConfig = {
    filters: [],
    controls: [],
  };
  private _config: FilterAndControlConfig = this.emptyConfig;

  @Input()
  set config(value: FilterAndControlConfig | undefined | null) {
    this._config = value ?? this.emptyConfig;
  }

  get config(): FilterAndControlConfig {
    return this._config;
  }
  @Input() initialValues: FilterValues = {};
  @Output() search = new EventEmitter<FilterValues>();
  @Output() reset = new EventEmitter<void>();
  @Output() export = new EventEmitter<FilterValues>();
  @Output() filterChange = new EventEmitter<FilterValues>();

  /** Auto-detect layout: explicit config wins, otherwise derive from LayoutService.filterPosition */
  isHorizontalLayout = computed(() => {
    if (this.config?.layout) {
      return this.config.layout === 'horizontal';
    }
    return this.layoutService.isFilterTop();
  });

  filterValues: FilterValues = {};

  // Auto-search subjects: text dùng debounce dài, instant dùng debounce ngắn
  private textSearch$ = new Subject<FilterValues>();
  private instantSearch$ = new Subject<FilterValues>();
  private subscriptions = new Subscription();

  ngOnInit(): void {
    this.initializeFilterValues();
    this.setupAutoSearch();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialValues'] && !changes['initialValues'].firstChange) {
      this.initializeFilterValues();
    }
    // Re-setup nếu config thay đổi (autoSearch bật/tắt)
    if (changes['config'] && !changes['config'].firstChange) {
      this.subscriptions.unsubscribe();
      this.subscriptions = new Subscription();
      this.setupAutoSearch();
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  private setupAutoSearch(): void {
    if (!this.config?.autoSearch) return;

    const textDebounce = this.config.autoSearchDebounce ?? 500;
    const instantDebounce = this.config.autoSearchInstantDebounce ?? 100;

    // Text input: debounce dài để tránh gọi API liên tục khi user gõ
    this.subscriptions.add(
      this.textSearch$
        .pipe(
          debounceTime(textDebounce),
          distinctUntilChanged(
            (a, b) => JSON.stringify(a) === JSON.stringify(b),
          ),
        )
        .subscribe((values) => this.triggerSearch(values)),
    );

    // Select/Date/Checkbox: debounce ngắn, gần như tức thì
    this.subscriptions.add(
      this.instantSearch$
        .pipe(debounceTime(instantDebounce))
        .subscribe((values) => this.triggerSearch(values)),
    );
  }

  private triggerSearch(values: FilterValues): void {
    const searchAction = this.config.search || this.getControlAction('search');
    if (searchAction) {
      searchAction(values);
    }
    this.search.emit(values);
  }

  private initializeFilterValues(): void {
    this.filterValues = { ...this.initialValues };

    // Set default values from filter config
    this.config?.filters?.forEach((filter) => {
      if (
        filter.defaultValue !== undefined &&
        this.filterValues[filter.key] === undefined
      ) {
        this.filterValues[filter.key] = filter.defaultValue;
      }
    });
  }

  onFilterValueChange(key: string, value: any, filter: FilterOption): void {
    this.filterValues[key] = value;

    // Trigger onChange callback if exists
    if (filter.onChange) {
      filter.onChange(value, this.filterValues);
    }

    this.filterChange.emit(this.filterValues);

    // Auto-search nếu được bật
    if (this.config?.autoSearch) {
      const snapshot = { ...this.filterValues };
      if (INSTANT_FILTER_TYPES.has(filter.type)) {
        this.instantSearch$.next(snapshot);
      } else {
        // text, numberTwo, etc.
        this.textSearch$.next(snapshot);
      }
    }
  }

  onSearchClick(): void {
    const searchAction = this.config?.search || this.getControlAction('search');
    if (searchAction) {
      searchAction(this.filterValues);
    }
    this.search.emit(this.filterValues);
  }

  onResetClick(): void {
    this.filterValues = {};
    this.initializeFilterValues();

    const resetAction = this.config?.reset || this.getControlAction('reset');
    if (resetAction) {
      resetAction(this.filterValues);
    }
    this.reset.emit();
  }

  onExportClick(): void {
    const exportAction = this.config?.export || this.getControlAction('export');
    if (exportAction) {
      exportAction(this.filterValues);
    }
    this.export.emit(this.filterValues);
  }

  onControlClick(control: FilterControlOption): void {
    if (control.action) {
      control.action(this.filterValues);
    } else {
      // Default actions
      switch (control.type) {
        case 'search':
          this.onSearchClick();
          break;
        case 'reset':
          this.onResetClick();
          break;
        case 'export':
          this.onExportClick();
          break;
      }
    }
  }

  private getControlAction(type: string): ((params?: any) => void) | undefined {
    const control = this.config?.controls?.find((c) => c.type === type);
    return control?.action;
  }

  isControlVisible(control: FilterControlOption): boolean {
    if (control.hide) {
      return !control.hide(this.filterValues);
    }
    return true;
  }

  isControlDisabled(control: FilterControlOption): boolean {
    if (typeof control.disabled === 'function') {
      return control.disabled();
    }
    return control.disabled || false;
  }

  isFilterDisabled(filter: FilterOption): boolean {
    if (typeof filter.disabled === 'function') {
      return filter.disabled();
    }
    return filter.disabled || false;
  }

  getDropdownOptions(filter: FilterOption): any[] {
    if (!filter.dropdownConfig?.options) {
      return [];
    }

    if (filter.dropdownConfig.options instanceof Observable) {
      // For Observable, should be handled with async pipe in template
      return [];
    }

    return filter.dropdownConfig.options;
  }

  getControlLabel(control: FilterControlOption): string {
    if (control.label) {
      return control.label;
    }

    // Default labels based on type
    const defaultLabels: { [key: string]: string } = {
      search: this.i18n.t('common.search'),
      reset: this.i18n.t('common.reset'),
      export: this.i18n.t('common.export'),
      add: this.i18n.t('common.create'),
      delete: this.i18n.t('common.delete'),
    };

    return defaultLabels[control.type] || this.t('common.action');
  }

  t(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }

  numberFromLabel(filter: FilterOption): string {
    return `${filter.label} (${this.t('common.from')})`;
  }

  getControlIcon(control: FilterControlOption): string {
    if (control.icon) {
      return control.icon;
    }

    // Default icons based on type
    const defaultIcons: { [key: string]: string } = {
      search: 'pi pi-search',
      reset: 'pi pi-refresh',
      export: 'pi pi-download',
      add: 'pi pi-plus',
      delete: 'pi pi-trash',
    };

    return defaultIcons[control.type] || '';
  }
}
