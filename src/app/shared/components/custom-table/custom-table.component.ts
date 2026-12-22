import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ContentChild,
  ElementRef,
  EventEmitter,
  HostBinding,
  Input,
  inject,
  type AfterViewInit,
  type OnChanges,
  type OnDestroy,
  Output,
  type SimpleChanges,
  type TemplateRef,
  ViewChild,
  ViewChildren,
  type QueryList, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { ColumnFilter, type Table, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { LayoutService } from '../../../layout/layout.service';
import { I18nService } from '../../i18n/i18n.service';
import { FileService } from '../../services/file.service';
import axiosClient from '../../http/axios-client';
import { formatDisplayDateTime } from '../../utils/date.util';
/**
 * Shared data table built on p-table.
 *
 * Column options (besides field/header/type/style/...):
 * - `frozen`, `alignFrozen`: freeze a column (pFrozenColumn); toggle by passing a new columns array.
 * - `headerClass`, `cellClass`: extra classes for th / td.
 * - `filter`: column filter menu (p-columnFilter), e.g.
 *   `{ type: 'text'|'numeric'|'date'|'boolean', matchMode, placeholder, display: 'menu'|'row',
 *      showMatchModes, showOperator, showAddButton, showClearButton, showApplyButton,
 *      currency, locale, field, template?: TemplateRef (context: $implicit=value, filterCallback, filterConstraint),
 *      buttonBar?: true (icon-only clear/apply footer) }`.
 *
 * Config options added for UI-kit variants (all optional, defaults keep the old behaviour):
 * - `captionSearch: { placeholder?, clearLabel? }` built-in caption with Clear button + keyword search.
 * - `rowGroupMode`, `groupRowsBy`, `sortMode` with #groupHeaderTemplate / #groupFooterTemplate.
 * - `size: 'small'|'normal'|'large'`, `headerAlign`, `showPageReport`, `paginatorAlign: 'end'|'center'`,
 *   `rowsPerPageOptions: false`, `emptyMessage: string|false`, `expanderWidth`, `styleClass`,
 *   `nativeScrollbar: true` (don't auto-hide the scrollbars).
 * - `variant: 'plain'`: bảng kiểu Diamond — không kẻ ô, không co giãn/cuộn cột, tiêu đề căn trái (span + sortIcon gap-2),
 *   không cột dính, chọn dòng chỉ bằng checkbox, cột chọn 3rem, cột action 6rem (`actionsWidth`, `actionsHeader`; `actionsStyle` thay width, `actionsClass` cho khối bọc nút),
 *   paginator căn giữa, thanh cuộn mặc định. Các option khác vẫn ghi đè được.
 * - Truyền thẳng xuống p-table: `showCurrentPageReport`, `currentPageReportTemplate`, `pt`,
 *   `selectionMode: 'none'` (tắt chọn bằng click dòng), `emptyMessageClass`, `selectionWidth`, `tableStyleClass`,
 *   `customSort` (+ output `sortFunction`), `headerLayout: 'inline'` (tiêu đề + sortIcon nằm inline, không bọc span flex). Cột: `textClass` = class cho span của ô kiểu text. `rowClass` (+ output `rowClick`), `exportFilename` (dùng với table.exportCSV()).
 * Content templates: #captionTemplate (context $implicit = this component), #rowExpansionTemplate, ...
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-custom-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    TagModule,
    CheckboxModule,
    MultiSelectModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    TooltipModule,
  ],
  templateUrl: './custom-table.component.html',
  styleUrls: ['./custom-table.component.scss'],
})
export class CustomTableComponent implements OnChanges, OnDestroy, AfterViewInit {
  layoutService = inject(LayoutService);
  private readonly i18n = inject(I18nService);
  private readonly fileService = inject(FileService);
  @Input() columns: any[] = [];
  @Input() data: any[] = [];
  @Input() config: any = {};
  @Input() selectedItems: any[] = [];
  @Input() showColumnSelector: boolean = true;
  @Input() showSelection: boolean = true;
  @Input() showActions: boolean = true;
  @Input() showToolbar: boolean = true;
  @Input() showPaginator: boolean | undefined;
  @Input() showExpander: boolean = false;
  @Input() expandedRowKeys: { [key: string]: boolean } = {};

  @Output() lazyLoad = new EventEmitter<any>();
  @Output() selectionChange = new EventEmitter<any>();
  @Output() selectedItemsChange = new EventEmitter<any[]>();
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();
  @Output() expandedRowKeysChange = new EventEmitter<{
    [key: string]: boolean;
  }>();
  @Output() rowExpand = new EventEmitter<any>();
  /** Sắp xếp tuỳ biến khi config.customSort = true (p-table sortFunction). */
  @Output() sortFunction = new EventEmitter<any>();
  /** Click vào một dòng (ô chọn / ô action không kích hoạt ở variant 'plain'). */
  @Output() rowClick = new EventEmitter<any>();

  @ContentChild('headerTemplate') headerTemplate?: TemplateRef<any>;
  @ContentChild('bodyTemplate') bodyTemplate?: TemplateRef<any>;
  @ContentChild('actionsTemplate') actionsTemplate?: TemplateRef<any>;
  @ContentChild('rowExpansionTemplate') rowExpansionTemplate?: TemplateRef<any>;
  @ContentChild('captionTemplate') captionTemplate?: TemplateRef<any>;
  @ContentChild('groupHeaderTemplate') groupHeaderTemplate?: TemplateRef<any>;
  @ContentChild('groupFooterTemplate') groupFooterTemplate?: TemplateRef<any>;

  @HostBinding('class.ct-native-scrollbar') get nativeScrollbar(): boolean {
    return this.config?.nativeScrollbar ?? this.plain;
  }

  @HostBinding('class.ct-paginator-center') get paginatorCenter(): boolean {
    return (this.config?.paginatorAlign ?? (this.plain ? 'center' : 'end')) === 'center';
  }

  /** Biến thể bảng "sạch" kiểu Diamond (xem chú thích đầu file). */
  get plain(): boolean {
    return this.config?.variant === 'plain';
  }

  get resizable(): boolean {
    return this.config?.resizableColumns ?? !this.plain;
  }

  get scrollable(): boolean {
    return this.config?.scrollable ?? !this.plain;
  }

  get selectionMode(): 'single' | 'multiple' | null {
    const m = this.config?.selectionMode;
    if (m === 'none') return null;
    return m || (this.plain ? null : 'multiple');
  }

  /** Vị trí trang hiện tại của paginator (giữ trang khi dữ liệu thay đổi). */
  first = 0;

  @ViewChild('dt') table!: Table;
  @ViewChildren(ColumnFilter) columnFilters?: QueryList<ColumnFilter>;
  private readonly hostEl = inject(ElementRef<HTMLElement>);

  selectedColumns: any[] = [];
  globalFilterValue: string = '';

  // Image column support
  imageCache = new Map<string, string>();
  imageLoading = new Set<string>();

  // Cache frozen column attributes for performance
  private _freezeSelection: string | null = null;
  private _freezeSelectionAlign: string | null = null;
  private _freezeAction: string | null = null;
  private _freezeActionAlign: string | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  t(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }

  ngOnInit() {
    this.selectedColumns = [...this.columns];
    this._initFrozenCache();
    this.loadImages();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['columns']) {
      this.selectedColumns = [...this.columns];
      this._initFrozenCache();
    }

    if (changes['data'] || changes['columns']) {
      this.loadImages();
    }
  }

  ngAfterViewInit(): void {
    // PrimeNG 21's filter button toggles the menu by unmounting it at once (no leave animation).
    // Close an open menu through hide() instead so it plays the 300ms anchored-overlay leave, like Diamond.
    this.hostEl.nativeElement.addEventListener('click', this.onFilterButtonClickCapture, true);
  }

  private readonly onFilterButtonClickCapture = (event: Event): void => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest('.p-datatable-column-filter-button');
    if (!button) return;
    const filter = this.columnFilters?.find(
      (f: any) => f.overlayVisible && f.el?.nativeElement?.contains(button),
    ) as any;
    if (filter) {
      event.stopPropagation();
      event.preventDefault();
      filter.hide();
    }
  };

  /** Huỷ các request ảnh đang chờ khi component bị huỷ. */
  private readonly imageAbort = new AbortController();
  private destroyed = false;

  ngOnDestroy(): void {
    this.destroyed = true;
    this.imageAbort.abort();
    this.hostEl.nativeElement.removeEventListener('click', this.onFilterButtonClickCapture, true);
    for (const url of this.imageCache.values()) {
      URL.revokeObjectURL(url);
    }
    this.imageCache.clear();
    this.imageLoading.clear();
  }

  private _initFrozenCache(): void {
    const freezeSel = this.shouldFreezeSelectionColumn();
    const freezeAct = this.shouldFreezeActionColumn();

    this._freezeSelection = freezeSel ? '' : null;
    this._freezeSelectionAlign = freezeSel ? 'left' : null;
    this._freezeAction = freezeAct ? '' : null;
    this._freezeActionAlign = freezeAct ? 'right' : null;
  }

  get freezeSelectionAttr(): string | null {
    return this._freezeSelection;
  }

  get freezeSelectionAlign(): string | null {
    return this._freezeSelectionAlign;
  }

  get freezeActionAttr(): string | null {
    return this._freezeAction;
  }

  get freezeActionAlign(): string | null {
    return this._freezeActionAlign;
  }

  get hasCaption(): boolean {
    return !!this.captionTemplate || !!this.config?.captionSearch;
  }

  get captionSearch(): { placeholder?: string; clearLabel?: string } {
    const cs = this.config?.captionSearch;
    return cs && typeof cs === 'object' ? cs : {};
  }

  get tableSize(): 'small' | 'large' | undefined {
    const size = this.config?.size || (this.plain ? 'normal' : 'small');
    return size === 'normal' ? undefined : size;
  }

  get rowsPerPageOptions(): number[] | undefined {
    const opts = this.config?.rowsPerPageOptions;
    if (opts === false || opts === null) return undefined;
    return opts || [10, 50, 100];
  }

  get expanderWidth(): string {
    return this.config?.expanderWidth || '3rem';
  }

  get totalColspan(): number {
    return (
      (this.showExpander ? 1 : 0) +
      (this.showSelection ? 1 : 0) +
      (this.selectedColumns?.length || 0) +
      (this.showActions ? 1 : 0)
    );
  }

  /** Clear all filters/sorting and the global search box. */
  clear(): void {
    this.globalFilterValue = '';
    this.table?.clear();
  }

  /** Programmatic global filter (e.g. from a custom #captionTemplate). */
  filterGlobal(value: string, matchMode: string = 'contains'): void {
    this.table?.filterGlobal(value, matchMode);
  }

  onLazyLoad(event: any): void {
    this.lazyLoad.emit(event);
  }

  onSelectionChange(event: any): void {
    // Ensure local state reflects latest selection (header select all, etc.)
    this.selectedItems = event?.value || [];
    this.selectionChange.emit({ value: this.selectedItems });
    this.selectedItemsChange.emit(this.selectedItems);
  }

  onRowSelectOrUnselect(): void {
    // Normalize emit after PrimeNG updates internal selection
    const payload = { value: this.selectedItems };
    this.selectionChange.emit(payload);
    this.selectedItemsChange.emit(this.selectedItems);
  }

  // Explicitly handle header checkbox toggle to sync selectedItems immediately
  onHeaderCheckboxToggle(event: any): void {
    try {
      const newValue = event?.checked
        ? this.table?.filteredValue || this.data
        : [];
      this.selectedItems = [...newValue];
    } catch {
      this.selectedItems = event?.checked ? [...(this.data || [])] : [];
    }
    this.selectionChange.emit({ value: this.selectedItems });
    this.selectedItemsChange.emit(this.selectedItems);
  }

  onEdit(item: any): void {
    this.edit.emit(item);
  }

  onDelete(item: any): void {
    this.delete.emit(item);
  }

  onFilterClick(): void {
    this.layoutService.openFilterDrawer();
  }

  toggleRow(item: any): void {
    const key = item[this.config?.dataKey || 'id'];
    if (this.expandedRowKeys[key]) {
      delete this.expandedRowKeys[key];
    } else {
      this.expandedRowKeys[key] = true;
    }
    this.expandedRowKeys = { ...this.expandedRowKeys };
    this.expandedRowKeysChange.emit(this.expandedRowKeys);
    this.rowExpand.emit(item);
  }

  isRowExpanded(item: any): boolean {
    const key = item[this.config?.dataKey || 'id'];
    return !!this.expandedRowKeys[key];
  }

  shouldFreezeSelectionColumn(): boolean {
    if (typeof this.config?.freezeSelectionColumn === 'boolean') {
      return this.config.freezeSelectionColumn;
    }
    return true;
  }

  shouldFreezeActionColumn(): boolean {
    if (typeof this.config?.freezeActionColumn === 'boolean') {
      return this.config.freezeActionColumn;
    }
    return true;
  }

  resolveFrozenAttribute(column: any): string | null {
    if (!column) {
      return null;
    }

    if (typeof column.frozen === 'boolean') {
      return column.frozen ? '' : null;
    }

    if (column.frozen != null) {
      return column.frozen ? '' : null;
    }

    return null;
  }

  resolveAlignFrozen(column: any): string | null {
    if (!column) {
      return null;
    }

    if (
      typeof column.alignFrozen === 'string' &&
      column.alignFrozen.trim().length > 0
    ) {
      return column.alignFrozen;
    }

    return null;
  }

  onGlobalFilterChange(value: string): void {
    if (this.table) {
      this.table.filterGlobal(value, 'contains');
    }
  }

  getCellTooltip(item: any, col: any): string {
    const value = item[col.field];
    if (value === null || value === undefined || value === '') {
      return '';
    }

    switch (col.type || 'text') {
      case 'text':
      case 'html':
        return String(value);
      case 'date': {
        return this.formatDateCell(value);
      }
      case 'number':
        return new Intl.NumberFormat(this.i18n.locale()).format(value);
      case 'currency':
        return new Intl.NumberFormat(this.i18n.locale(), {
          style: 'currency',
          currency: col.currencyCode || 'VND',
        }).format(value);
      case 'boolean':
        return value
          ? col.booleanTrueText || this.t('common.yes')
          : col.booleanFalseText || this.t('common.no');
      case 'tag':
        return col.tagValue ? col.tagValue(value) : String(value);
      case 'image':
        return col.imageAlt || '';
      default:
        return String(value);
    }
  }

  getCellValue(item: any, col: any): any {
    const raw = item[col.field];
    if (typeof col.transform === 'function') {
      try {
        return col.transform(raw, item);
      } catch {
        return raw;
      }
    }
    return raw;
  }

  formatDateCell(value: any): string {
    return formatDisplayDateTime(value);
  }

  getPageReport(): string {
    const isLazy = this.config?.lazy || false;
    const total = isLazy
      ? this.config?.totalRecords || 0
      : this.data?.length || 0;
    if (total === 0 || !this.data || this.data.length === 0) {
      return this.t('common.pageReportEmpty');
    }
    const rows = this.config?.rows || 10;
    const first = this.table ? this.table.first || 0 : 0;
    const last = Math.min(first + rows, total);
    const template =
      this.config?.currentPageReportTemplate || this.t('common.pageReport');
    return template
      .replace('{first}', String(first + 1))
      .replace('{last}', String(last))
      .replace('{totalRecords}', String(total));
  }

  // Image column methods
  private loadImages(): void {
    const imageCols = (this.columns || []).filter(
      (c: any) => c.type === 'image',
    );
    if (!imageCols.length || !this.data?.length) return;

    for (const row of this.data) {
      for (const col of imageCols) {
        const src = this.getImageUrl(row, col);
        if (src && !this.imageCache.has(src) && !this.imageLoading.has(src)) {
          void this.loadImage(src);
        }
      }
    }
  }

  private getImageUrl(item: any, col: any): string | null {
    if (typeof col.imageSrc === 'function') {
      return col.imageSrc(item);
    }
    return item[col.field] || null;
  }

  getImageSrc(item: any, col: any): string | null {
    const url = this.getImageUrl(item, col);
    if (!url) return null;
    return this.imageCache.get(url) || null;
  }

  isImageLoading(item: any, col: any): boolean {
    const url = this.getImageUrl(item, col);
    return url ? this.imageLoading.has(url) : false;
  }

  private async loadImage(url: string): Promise<void> {
    this.imageLoading.add(url);
    try {
      // External URLs (different origin) - use directly to avoid CORS preflight from axios headers
      const baseUrl = axiosClient.defaults.baseURL || '';
      if (url.startsWith('http') && !url.startsWith(baseUrl)) {
        this.imageCache.set(url, url);
        return;
      }
      const response = await axiosClient.get(
        this.fileService.toDownloadPath(url),
        {
          responseType: 'blob',
          signal: this.imageAbort.signal,
        },
      );
      // Bảng đã bị huỷ trong lúc chờ: không tạo Blob URL mới (sẽ không còn ai thu hồi)
      if (this.destroyed) return;
      const blob = new Blob([response.data], {
        type: String(response.headers['content-type'] ?? ''),
      });
      this.imageCache.set(url, URL.createObjectURL(blob));
    } catch {
      // CORS or network error: fall back to direct URL (browser <img> tags bypass CORS)
      if (!this.destroyed) this.imageCache.set(url, url);
    } finally {
      this.imageLoading.delete(url);
      if (!this.destroyed) this.cdr.detectChanges();
    }
  }
}
