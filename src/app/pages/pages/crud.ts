import { Component, computed, inject, signal, TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { RatingModule } from 'primeng/rating';
import { TagModule } from 'primeng/tag';
import { ToolbarModule } from 'primeng/toolbar';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { CustomDialogComponent } from '../../shared/components/custom-dialog/custom-dialog.component';
import { CustomDropdownComponent } from '../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { CustomNumberInputComponent } from '../../shared/components/custom-number-input/custom-number-input.component';
import { CustomRadioGroupComponent } from '../../shared/components/custom-radio-group/custom-radio-group.component';
import { CustomTableComponent } from '../../shared/components/custom-table/custom-table.component';
import { NotificationToastComponent } from '../../shared/components/notification-toast/notification-toast.component';
import {
  CRUD_CATEGORIES,
  CRUD_EXPORT_COLUMNS,
  CRUD_FILTER_FIELDS,
  CRUD_PRODUCT_IMAGE_PATH,
  CRUD_PRODUCT_PLACEHOLDER,
  CRUD_PRODUCTS,
  CRUD_STATUSES,
  type CrudProduct,
} from '../../mock/pages/crud.mock';

type Severity = 'success' | 'warn' | 'danger' | 'info';

/**
 * Pages / Crud (1:1 với Diamond): toolbar New / Delete / Export, bảng sản phẩm (chọn nhiều, sắp xếp, tìm kiếm,
 * phân trang), dialog thêm/sửa, xác nhận xóa, toast. Mọi thao tác chạy trên signal trong bộ nhớ.
 * Bảng dùng app-custom-table (variant 'plain'), form dùng các control dùng chung trong shared/components.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-crud',
  standalone: true,
  imports: [
    FormsModule,
    ConfirmDialogModule,
    RatingModule,
    TagModule,
    ToolbarModule,
    CustomButtonComponent,
    CustomDialogComponent,
    CustomDropdownComponent,
    CustomInputComponent,
    CustomNumberInputComponent,
    CustomRadioGroupComponent,
    CustomTableComponent,
    NotificationToastComponent,
  ],
  providers: [MessageService, ConfirmationService],
  template: `
    <app-notification-toast />
    <div class="card">
      <p-toolbar styleClass="mb-6">
        <ng-template #start>
          <app-custom-button label="New" icon="pi pi-plus" severity="secondary" styleClass="mr-2" (clicked)="openNew()" />
          <app-custom-button
            label="Delete"
            icon="pi pi-trash"
            severity="secondary"
            [outlined]="true"
            [disabled]="!selectedProducts.length"
            (clicked)="deleteSelectedProducts()"
          />
        </ng-template>
        <ng-template #end>
          <app-custom-button label="Export" icon="pi pi-upload" severity="secondary" (clicked)="exportCSV()" />
        </ng-template>
      </p-toolbar>

      <app-custom-table
        #dt
        [data]="products()"
        [columns]="columns()"
        [config]="tableConfig"
        [showToolbar]="false"
        [showColumnSelector]="false"
        [(selectedItems)]="selectedProducts"
      >
        <ng-template #captionTemplate>
          <div class="flex items-center justify-between">
            <h5 class="m-0">Manage Products</h5>
            <app-custom-input
              wrapperClass=""
              icon="pi pi-search"
              placeholder="Search..."
              [showClear]="false"
              [showTooltip]="false"
              [ngModel]="''"
              (ngModelChange)="dt.filterGlobal($event, 'contains')"
            />
          </div>
        </ng-template>
        <ng-template #actionsTemplate let-product>
          <app-custom-button icon="pi pi-pencil" [rounded]="true" [outlined]="true" styleClass="mr-2" ariaLabel="Edit" (clicked)="editProduct(product)" />
          <app-custom-button
            icon="pi pi-trash"
            severity="danger"
            [rounded]="true"
            [outlined]="true"
            ariaLabel="Delete"
            (clicked)="deleteProduct(product)"
          />
        </ng-template>
      </app-custom-table>

      <ng-template #imageCell let-product>
        <img class="rounded max-w-none" style="width: 64px" [src]="imagePath + product.image" [alt]="product.name" />
      </ng-template>
      <ng-template #ratingCell let-product>
        <p-rating [ngModel]="product.rating" [readonly]="true" />
      </ng-template>
      <ng-template #statusCell let-product>
        @if (product.inventoryStatus) {
          <p-tag [value]="product.inventoryStatus" [severity]="getSeverity(product.inventoryStatus)" />
        }
      </ng-template>
    </div>

    <app-custom-dialog
      [(visible)]="productDialog"
      header="Product Details"
      width="450px"
      [maximizable]="false"
      cancelLabel="Cancel"
      saveLabel="Save"
      (cancel)="hideDialog()"
      (save)="saveProduct()"
    >
      <div class="flex flex-col gap-6">
        @if (product.image) {
          <img class="block m-auto pb-6" [src]="imagePath + product.image" [alt]="product.image" />
        }
        <app-custom-input
          id="name"
          label="Name"
          wrapperClass=""
          [labelClass]="labelClass"
          [required]="false"
          [autofocus]="true"
          [showClear]="false"
          [(ngModel)]="product.name"
          [invalid]="submitted && !product.name"
          errorText="Name is required."
        />
        <app-custom-input
          id="description"
          label="Description"
          type="textarea"
          wrapperClass=""
          inputClass="inline-block!"
          [labelClass]="labelClass"
          [rows]="3"
          [cols]="20"
          [showClear]="false"
          [showTooltip]="false"
          [(ngModel)]="product.description"
        />
        <app-custom-dropdown
          id="inventoryStatus"
          label="Inventory Status"
          wrapperClass=""
          [labelClass]="labelClass"
          [options]="statuses"
          labelField="label"
          valueField="label"
          placeholder="Select a Status"
          appendTo="body"
          [panelStyle]="null"
          [showClear]="false"
          [(ngModel)]="product.inventoryStatus"
        />
        <div>
          <span class="block font-bold mb-4">Category</span>
          <app-custom-radio-group
            name="category"
            layout="none"
            containerClass="grid grid-cols-12 gap-4"
            itemClass="gap-2 col-span-6"
            labelClass="cursor-pointer"
            [options]="categories"
            [(ngModel)]="product.category"
          />
        </div>
        <div class="grid grid-cols-12 gap-4">
          <app-custom-number-input
            class="col-span-6"
            id="price"
            label="Price"
            [labelClass]="labelClass"
            currency="USD"
            locale="en-US"
            [useGrouping]="true"
            [fluid]="true"
            [(ngModel)]="product.price"
          />
          <app-custom-number-input
            class="col-span-6"
            id="quantity"
            label="Quantity"
            [labelClass]="labelClass"
            [useGrouping]="true"
            [fluid]="true"
            [(ngModel)]="product.quantity"
          />
        </div>
      </div>
    </app-custom-dialog>

    <p-confirmdialog [style]="{ width: '450px' }" />
  `,
})
export class CrudPage {
  private readonly messageService = inject(MessageService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly dt = viewChild.required<CustomTableComponent>('dt');
  private readonly imageCell = viewChild.required<TemplateRef<unknown>>('imageCell');
  private readonly ratingCell = viewChild.required<TemplateRef<unknown>>('ratingCell');
  private readonly statusCell = viewChild.required<TemplateRef<unknown>>('statusCell');

  readonly imagePath = CRUD_PRODUCT_IMAGE_PATH;
  readonly statuses = CRUD_STATUSES;
  readonly categories = CRUD_CATEGORIES.map((c) => ({ label: c, value: c }));
  readonly labelClass = 'block font-bold mb-3';

  readonly tableConfig = {
    variant: 'plain',
    dataKey: 'id',
    rows: 10,
    rowHover: true,
    tableStyle: { 'min-width': '75rem' },
    globalFilterFields: CRUD_FILTER_FIELDS,
    rowsPerPageOptions: [10, 20, 30],
    showCurrentPageReport: true,
    currentPageReportTemplate: 'Showing {first} to {last} of {totalRecords} products',
    showTooltip: false,
    actionsHeader: '',
    actionsStyle: { 'min-width': '12rem' },
    actionsClass: '',
    emptyMessage: false,
  };

  readonly columns = computed(() => [
    { field: 'code', header: 'Code', style: { 'min-width': '12rem' } },
    { field: 'name', header: 'Name', style: { 'min-width': '16rem' } },
    { field: 'image', header: 'Image', sortable: false, type: 'custom', customTemplate: this.imageCell() },
    { field: 'price', header: 'Price', type: 'currency', currencyCode: 'USD', style: { 'min-width': '8rem' } },
    { field: 'category', header: 'Category', style: { 'min-width': '10rem' } },
    { field: 'rating', header: 'Reviews', type: 'custom', customTemplate: this.ratingCell(), style: { 'min-width': '12rem' } },
    { field: 'inventoryStatus', header: 'Status', type: 'custom', customTemplate: this.statusCell(), style: { 'min-width': '12rem' } },
  ]);

  readonly products = signal<CrudProduct[]>(CRUD_PRODUCTS.map((p) => ({ ...p })));
  selectedProducts: CrudProduct[] = [];
  product: CrudProduct = {};
  productDialog = false;
  submitted = false;

  openNew(): void {
    this.product = {};
    this.submitted = false;
    this.productDialog = true;
  }

  editProduct(product: CrudProduct): void {
    this.product = { ...product };
    this.productDialog = true;
  }

  hideDialog(): void {
    this.productDialog = false;
    this.submitted = false;
  }

  deleteSelectedProducts(): void {
    this.confirm('Are you sure you want to delete the selected products?', () => {
      const selected = new Set(this.selectedProducts);
      this.products.update((list) => list.filter((p) => !selected.has(p)));
      this.selectedProducts = [];
      this.toast('Products Deleted');
    });
  }

  deleteProduct(product: CrudProduct): void {
    this.confirm(`Are you sure you want to delete ${product.name}?`, () => {
      this.products.update((list) => list.filter((p) => p.id !== product.id));
      this.selectedProducts = this.selectedProducts.filter((p) => p.id !== product.id);
      this.product = {};
      this.toast('Product Deleted');
    });
  }

  saveProduct(): void {
    this.submitted = true;
    if (!this.product.name?.trim()) return;

    if (this.product.id) {
      const updated = this.product;
      this.products.update((list) => list.map((p) => (p.id === updated.id ? updated : p)));
      this.toast('Product Updated');
    } else {
      const created: CrudProduct = { ...this.product, id: this.createId(), image: CRUD_PRODUCT_PLACEHOLDER };
      this.products.update((list) => [...list, created]);
      this.toast('Product Created');
    }
    this.productDialog = false;
    this.product = {};
  }

  /** Xuất CSV toàn bộ dữ liệu hiện có (đã lọc nếu đang tìm kiếm) theo các cột của Diamond. */
  exportCSV(): void {
    const rows: CrudProduct[] = (this.dt().table.filteredValue as CrudProduct[] | null) ?? this.products();
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const header = CRUD_EXPORT_COLUMNS.map((c) => esc(c.header)).join(',');
    const body = rows.map((r) => CRUD_EXPORT_COLUMNS.map((c) => esc(r[c.field])).join(','));
    const blob = new Blob([[header, ...body].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'download.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  getSeverity(status: string): Severity {
    switch (status) {
      case 'INSTOCK':
        return 'success';
      case 'LOWSTOCK':
        return 'warn';
      case 'OUTOFSTOCK':
        return 'danger';
      default:
        return 'info';
    }
  }

  private confirm(message: string, accept: () => void): void {
    this.confirmationService.confirm({
      message,
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      rejectButtonProps: { label: 'No' },
      acceptButtonProps: { label: 'Yes' },
      accept,
    });
  }

  private toast(detail: string): void {
    this.messageService.add({ severity: 'success', summary: 'Successful', detail, life: 3000 });
  }

  private createId(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    for (let i = 0; i < 5; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
    return id;
  }
}
