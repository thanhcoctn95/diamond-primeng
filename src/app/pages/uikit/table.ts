import { Component, computed, signal, type TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { MultiSelectModule } from 'primeng/multiselect';
import { ProgressBarModule } from 'primeng/progressbar';
import { RatingModule } from 'primeng/rating';
import { SelectModule } from 'primeng/select';
import { SliderModule } from 'primeng/slider';
import { TagModule } from 'primeng/tag';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { CustomTableComponent } from '../../shared/components/custom-table/custom-table.component';
import {
  AVATAR_PATH,
  CUSTOMER_STATUSES,
  CUSTOMERS,
  FLAG_PLACEHOLDER,
  PRODUCT_IMAGE_PATH,
  PRODUCTS_WITH_ORDERS,
  REPRESENTATIVES,
  type UikitCustomer,
  type UikitOrder,
  type UikitProduct,
} from '../../mock/uikit/table.mock';

type Severity = 'success' | 'info' | 'warn' | 'danger' | undefined;

/** Options shared by every demo table: plain PrimeNG look (no toolbar / selection / actions / resizer). */
const BASE_CONFIG = {
  size: 'normal',
  headerAlign: 'left',
  showTooltip: false,
  resizableColumns: false,
  rowHover: false,
  showGridlines: false,
  paginator: false,
  scrollable: false,
  tableStyle: {},
  nativeScrollbar: true,
};

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-table',
  standalone: true,
  imports: [
    FormsModule,
    ButtonModule,
    InputNumberModule,
    MultiSelectModule,
    ProgressBarModule,
    RatingModule,
    SelectModule,
    SliderModule,
    TagModule,
    ToggleButtonModule,
    CustomTableComponent,
  ],
  styleUrls: ['./table/flags.css'],
  styles: [
    `
      :host ::ng-deep .uikit-table-orders h5 {
        margin: 0 0 1rem;
      }
    `,
  ],
  template: `
    <div class="flex flex-col gap-8">
    <!-- Filtering -->
    <div class="card">
      <div class="font-semibold text-xl mb-4">Filtering</div>
      <app-custom-table
        [data]="filteringCustomers"
        [columns]="filteringColumns()"
        [config]="filteringConfig"
        [showToolbar]="false"
        [showSelection]="false"
        [showActions]="false"
        [showColumnSelector]="false"
      />
    </div>

    <!-- Frozen Columns -->
    <div class="card">
      <div class="font-semibold text-xl mb-4">Frozen Columns</div>
      <p-togglebutton
        [(ngModel)]="balanceFrozenModel"
        onIcon="pi pi-lock"
        offIcon="pi pi-lock-open"
        onLabel="Balance"
        offLabel="Balance"
      />
      <app-custom-table
        class="mt-6"
        [data]="customers"
        [columns]="frozenColumns()"
        [config]="frozenConfig"
        [showToolbar]="false"
        [showSelection]="false"
        [showActions]="false"
        [showColumnSelector]="false"
      />
    </div>

    <!-- Row Expansion -->
    <div class="card">
      <div class="font-semibold text-xl mb-4">Row Expansion</div>
      <app-custom-table
        [data]="products"
        [columns]="productColumns()"
        [config]="expansionConfig"
        [showToolbar]="false"
        [showSelection]="false"
        [showActions]="false"
        [showColumnSelector]="false"
        [showExpander]="true"
        [(expandedRowKeys)]="expandedRows"
      >
        <ng-template #captionTemplate>
          <div class="flex flex-wrap justify-end gap-2">
            <button pButton [text]="true" (click)="expandAll()"><i class="pi pi-plus" pButtonIcon></i><span pButtonLabel>Expand All</span></button>
            <button pButton [text]="true" (click)="collapseAll()"><i class="pi pi-minus" pButtonIcon></i><span pButtonLabel>Collapse All</span></button>
          </div>
        </ng-template>
        <ng-template #rowExpansionTemplate let-product>
          <div class="p-4 uikit-table-orders">
            <h5>Orders for {{ product.name }}</h5>
            <app-custom-table
              [data]="product.orders"
              [columns]="orderColumns()"
              [config]="ordersConfig"
              [showToolbar]="false"
              [showSelection]="false"
              [showActions]="false"
              [showColumnSelector]="false"
            />
          </div>
        </ng-template>
      </app-custom-table>
    </div>

    <!-- Grouping -->
    <div class="card">
      <div class="font-semibold text-xl mb-4">Grouping</div>
      <app-custom-table
        [data]="groupingCustomers"
        [columns]="groupingColumns()"
        [config]="groupingConfig"
        [showToolbar]="false"
        [showSelection]="false"
        [showActions]="false"
        [showColumnSelector]="false"
      >
        <ng-template #groupHeaderTemplate let-customer>
          <div class="flex items-center gap-2">
            <img [alt]="customer.representative.name" [src]="avatarPath + customer.representative.image" width="32" style="vertical-align: middle" />
            <span>{{ customer.representative.name }}</span>
          </div>
        </ng-template>
        <ng-template #groupFooterTemplate let-customer>
          <div class="flex justify-end font-bold w-full">Total Customers: {{ calculateCustomerTotal(customer.representative.name) }}</div>
        </ng-template>
      </app-custom-table>
    </div>

    </div>

    <!-- ===== Cell templates ===== -->
    <ng-template #countryTpl let-c>
      <div class="flex items-center gap-2">
        <img alt="flag" [src]="flagPlaceholder" [class]="'flag flag-' + c.country.code" style="width: 24px" />
        <span>{{ c.country.name }}</span>
      </div>
    </ng-template>
    <ng-template #agentTpl let-c>
      <div class="flex items-center gap-2">
        <img [alt]="c.representative.name" [src]="avatarPath + c.representative.image" style="width: 32px" />
        <span>{{ c.representative.name }}</span>
      </div>
    </ng-template>
    <ng-template #activityTpl let-c>
      <p-progressbar [value]="c.activity" [showValue]="false" [style]="{ height: '6px' }" aria-label="Activity" />
    </ng-template>
    <ng-template #verifiedTpl let-c>
      <i class="pi" [class]="c.verified ? 'pi pi-check-circle text-green-500' : 'pi pi-times-circle text-red-500'"></i>
    </ng-template>
    <ng-template #productImageTpl let-p>
      <img [src]="productImagePath + p.image" [alt]="p.image" width="64" class="shadow-lg" />
    </ng-template>
    <ng-template #ratingTpl let-p>
      <p-rating [ngModel]="p.rating" [readonly]="true" />
    </ng-template>
    <ng-template #orderActionTpl>
      <button pButton type="button" aria-label="View order"><i class="pi pi-search" pButtonIcon></i></button>
    </ng-template>

    <!-- ===== Column filter templates ===== -->
    <ng-template #agentFilterTpl let-value let-filterCallback="filterCallback">
      <p-multiselect
        [ngModel]="value"
        [options]="representatives"
        placeholder="Any"
        optionLabel="name"
        styleClass="w-full"
        (onChange)="filterCallback($event.value)"
      >
        <ng-template let-option #item>
          <div class="flex items-center gap-2">
            <img [alt]="option.name" [src]="avatarPath + option.image" style="width: 32px" />
            <span>{{ option.name }}</span>
          </div>
        </ng-template>
      </p-multiselect>
    </ng-template>
    <ng-template #balanceFilterTpl let-filterConstraint="filterConstraint">
      <p-inputnumber [(ngModel)]="filterConstraint.value" mode="currency" currency="USD" locale="en-US" />
    </ng-template>
    <ng-template #statusFilterTpl let-value let-filterCallback="filterCallback">
      <p-select
        [ngModel]="value"
        [options]="statuses"
        placeholder="Select One"
        [showClear]="true"
        [style]="{ 'min-width': '12rem' }"
        (onChange)="filterCallback($event.value)"
      >
        <ng-template let-option #item>
          <p-tag [value]="option" [severity]="getSeverity(option)" />
        </ng-template>
      </p-select>
    </ng-template>
    <!-- Giá trị lấy từ filter thật của bảng (Clear → null → [0,100]); bàn phím cũng lọc qua ngModelChange -->
    <ng-template #activityFilterTpl let-value let-filterCallback="filterCallback">
      <div class="px-3 pt-4 pb-2">
        <p-slider [ngModel]="value ?? activityRange" [range]="true" (ngModelChange)="filterCallback($event)" />
      </div>
      <div class="flex items-center justify-between px-3">
        <span>{{ (value ?? activityRange)[0] }}</span>
        <span>{{ (value ?? activityRange)[1] }}</span>
      </div>
    </ng-template>
  `,
})
export class TableDemo {
  readonly avatarPath = AVATAR_PATH;
  readonly productImagePath = PRODUCT_IMAGE_PATH;
  readonly flagPlaceholder = FLAG_PLACEHOLDER;
  readonly representatives = REPRESENTATIVES;
  readonly statuses = CUSTOMER_STATUSES;

  /** Filtering needs real Date objects for the date filter. */
  readonly filteringCustomers: UikitCustomer[] = CUSTOMERS.map((c) => ({ ...c, date: new Date(c.date) }));
  readonly customers: UikitCustomer[] = CUSTOMERS;
  /** Pre-sorted by representative so subheader groups render correctly on first paint (table also sorts by it). */
  readonly groupingCustomers: UikitCustomer[] = CUSTOMERS.slice(0, 50).sort((a, b) =>
    a.representative.name.localeCompare(b.representative.name),
  );
  readonly products: UikitProduct[] = PRODUCTS_WITH_ORDERS;

  readonly activityRange: number[] = [0, 100];
  expandedRows: Record<string, boolean> = {};
  readonly balanceFrozen = signal(false);

  get balanceFrozenModel(): boolean {
    return this.balanceFrozen();
  }
  set balanceFrozenModel(v: boolean) {
    this.balanceFrozen.set(v);
  }

  // Templates referenced by the column definitions
  private readonly countryTpl = viewChild.required<TemplateRef<unknown>>('countryTpl');
  private readonly agentTpl = viewChild.required<TemplateRef<unknown>>('agentTpl');
  private readonly activityTpl = viewChild.required<TemplateRef<unknown>>('activityTpl');
  private readonly verifiedTpl = viewChild.required<TemplateRef<unknown>>('verifiedTpl');
  private readonly productImageTpl = viewChild.required<TemplateRef<unknown>>('productImageTpl');
  private readonly ratingTpl = viewChild.required<TemplateRef<unknown>>('ratingTpl');
  private readonly orderActionTpl = viewChild.required<TemplateRef<unknown>>('orderActionTpl');
  private readonly agentFilterTpl = viewChild.required<TemplateRef<unknown>>('agentFilterTpl');
  private readonly balanceFilterTpl = viewChild.required<TemplateRef<unknown>>('balanceFilterTpl');
  private readonly statusFilterTpl = viewChild.required<TemplateRef<unknown>>('statusFilterTpl');
  private readonly activityFilterTpl = viewChild.required<TemplateRef<unknown>>('activityFilterTpl');

  readonly filteringConfig = {
    ...BASE_CONFIG,
    dataKey: 'id',
    rows: 10,
    paginator: true,
    rowHover: true,
    showGridlines: true,
    rowsPerPageOptions: false,
    showPageReport: false,
    paginatorAlign: 'center',
    globalFilterFields: ['name', 'country.name', 'representative.name', 'balance', 'status'],
    captionSearch: { placeholder: 'Keyword Search', clearLabel: 'Clear' },
    emptyMessage: 'No customers found.',
    emptyMessageStyle: {},
  };

  readonly filteringColumns = computed(() => {
    const noMenuExtras = { showMatchModes: false, showOperator: false, showAddButton: false };
    return [
      { field: 'name', header: 'Name', sortable: false, style: { 'min-width': '12rem' }, filter: { type: 'text', placeholder: 'Search by name' } },
      {
        field: 'country',
        header: 'Country',
        type: 'custom',
        customTemplate: this.countryTpl(),
        sortable: false,
        style: { 'min-width': '12rem' },
        filter: { type: 'text', field: 'country.name', placeholder: 'Search by country', buttonBar: true },
      },
      {
        field: 'representative',
        header: 'Agent',
        type: 'custom',
        customTemplate: this.agentTpl(),
        sortable: false,
        style: { 'min-width': '14rem' },
        filter: { matchMode: 'in', ...noMenuExtras, template: this.agentFilterTpl() },
      },
      {
        field: 'date',
        header: 'Date',
        sortable: false,
        style: { 'min-width': '10rem' },
        transform: (v: Date) => formatDate(v, 'MM/dd/yyyy', 'en-US'),
        filter: { type: 'date', placeholder: 'mm/dd/yyyy' },
      },
      {
        field: 'balance',
        header: 'Balance',
        type: 'currency',
        currencyCode: 'USD',
        sortable: false,
        style: { 'min-width': '10rem' },
        filter: { type: 'numeric', currency: 'USD', locale: 'en-US', template: this.balanceFilterTpl() },
      },
      {
        field: 'status',
        header: 'Status',
        type: 'tag',
        tagSeverity: (s: string) => this.getSeverity(s),
        sortable: false,
        style: { 'min-width': '12rem' },
        filter: { matchMode: 'equals', template: this.statusFilterTpl() },
      },
      {
        field: 'activity',
        header: 'Activity',
        type: 'custom',
        customTemplate: this.activityTpl(),
        sortable: false,
        style: { 'min-width': '12rem' },
        filter: { matchMode: 'between', ...noMenuExtras, template: this.activityFilterTpl() },
      },
      {
        field: 'verified',
        header: 'Verified',
        type: 'custom',
        customTemplate: this.verifiedTpl(),
        cellClass: 'text-center',
        sortable: false,
        style: { 'min-width': '8rem' },
        filter: { type: 'boolean' },
      },
    ];
  });

  readonly frozenConfig = { ...BASE_CONFIG, scrollable: true, scrollHeight: '400px' };

  readonly frozenColumns = computed(() => {
    const w200 = { 'min-width': '200px' };
    const col = (field: string, header: string, extra: Record<string, unknown> = {}) => ({ field, header, sortable: false, style: w200, ...extra });
    return [
      col('name', 'Name', { frozen: true }),
      col('id', 'Id', { style: { 'min-width': '100px' } }),
      col('name', 'Name'),
      col('country', 'Country', { transform: (v: UikitCustomer['country']) => v.name }),
      col('date', 'Date'),
      col('company', 'Company'),
      col('status', 'Status'),
      col('activity', 'Activity'),
      col('representative', 'Representative', { transform: (v: UikitCustomer['representative']) => v.name }),
      col('balance', 'Balance', {
        type: 'currency',
        currencyCode: 'USD',
        frozen: this.balanceFrozen(),
        alignFrozen: 'right',
        cellClass: 'font-bold',
      }),
    ];
  });

  readonly expansionConfig = { ...BASE_CONFIG, dataKey: 'id', tableStyle: { 'min-width': '60rem' }, expanderWidth: '5rem' };

  readonly productColumns = computed(() => [
    { field: 'name', header: 'Name', sortable: false, style: {} },
    { field: 'image', header: 'Image', type: 'custom', customTemplate: this.productImageTpl(), sortable: false, style: {} },
    { field: 'price', header: 'Price', type: 'currency', currencyCode: 'USD', sortable: false, style: {} },
    { field: 'category', header: 'Category', sortable: false, style: {} },
    { field: 'rating', header: 'Reviews', type: 'custom', customTemplate: this.ratingTpl(), sortable: false, style: {} },
    {
      field: 'inventoryStatus',
      header: 'Status',
      type: 'tag',
      tagSeverity: (s: string) => this.getStockSeverity(s),
      sortable: false,
      style: {},
    },
  ]);

  readonly ordersConfig = { ...BASE_CONFIG, dataKey: 'id', emptyMessage: false };

  readonly orderColumns = computed(() => [
    { field: 'id', header: 'Id' },
    { field: 'customer', header: 'Customer' },
    { field: 'date', header: 'Date' },
    { field: 'amount', header: 'Amount', type: 'currency', currencyCode: 'USD' },
    {
      field: 'status',
      header: 'Status',
      type: 'tag',
      tagValue: (s: string) => s.toLowerCase(),
      tagSeverity: (s: string) => this.getOrderSeverity(s),
    },
    { field: 'action', header: '', type: 'custom', customTemplate: this.orderActionTpl(), sortable: false, style: { width: '4rem' } },
  ]);

  readonly groupingConfig = {
    ...BASE_CONFIG,
    scrollable: true,
    scrollHeight: '400px',
    tableStyle: { 'min-width': '50rem' },
    rowGroupMode: 'subheader',
    groupRowsBy: 'representative.name',
    sortMode: 'single',
    sortField: 'representative.name',
    sortOrder: 1,
  };

  readonly groupingColumns = computed(() => {
    const w200 = { 'min-width': '200px' };
    return [
      { field: 'name', header: 'Name', sortable: false, style: w200 },
      { field: 'country', header: 'Country', type: 'custom', customTemplate: this.countryTpl(), sortable: false, style: w200 },
      { field: 'company', header: 'Company', sortable: false, style: w200 },
      { field: 'status', header: 'Status', type: 'tag', tagSeverity: (s: string) => this.getSeverity(s), sortable: false, style: w200 },
      { field: 'date', header: 'Date', sortable: false, style: w200 },
    ];
  });

  getSeverity(status: string): Severity {
    switch (status) {
      case 'unqualified':
        return 'danger';
      case 'qualified':
        return 'success';
      case 'new':
        return 'info';
      case 'negotiation':
        return 'warn';
      default:
        return undefined;
    }
  }

  getStockSeverity(status: string): Severity {
    switch (status) {
      case 'INSTOCK':
        return 'success';
      case 'LOWSTOCK':
        return 'warn';
      case 'OUTOFSTOCK':
        return 'danger';
      default:
        return undefined;
    }
  }

  getOrderSeverity(status: UikitOrder['status']): Severity {
    switch (status) {
      case 'DELIVERED':
        return 'success';
      case 'CANCELLED':
        return 'danger';
      case 'PENDING':
        return 'warn';
      case 'RETURNED':
        return 'info';
      default:
        return undefined;
    }
  }

  calculateCustomerTotal(name: string): number {
    return this.groupingCustomers.filter((c) => c.representative?.name === name).length;
  }

  expandAll(): void {
    this.expandedRows = this.products.reduce<Record<string, boolean>>((acc, p) => {
      if (p.id) acc[p.id] = true;
      return acc;
    }, {});
  }

  collapseAll(): void {
    this.expandedRows = {};
  }
}
