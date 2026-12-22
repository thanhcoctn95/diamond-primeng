import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { AppLogo } from '../../layout/app.logo';
import { CustomTableComponent } from '../../shared/components/custom-table/custom-table.component';
import { INVOICE, INVOICE_LINES } from '../../mock/pages/pages.mock';

/** Pages / Invoice (1:1 với Diamond, logo Diamond PrimeNG). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-invoice',
  standalone: true,
  imports: [DividerModule, AppLogo, CustomTableComponent],
  template: `
    <div class="card p-5 overflow-auto shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)]">
      <div class="flex items-start pt-6 px-6 pb-9 gap-6 flex-wrap-reverse">
        <div class="flex-1">
          <app-logo />
          <div class="mt-3 body-xsmall text-left">{{ invoice.address }}</div>
        </div>
        <div class="flex flex-col text-right">
          <h1 class="title-h6">{{ invoice.title }}</h1>
          <span class="mt-1.5 body-medium">{{ invoice.number }}</span>
        </div>
      </div>
      <p-divider />
      <div class="px-6 pb-9 pt-6 flex items-start gap-6 flex-wrap sm:flex-row flex-col">
        <div class="flex-1">
          <div class="label-medium text-surface-500">{{ invoice.billToLabel }}</div>
          <div class="mt-2 label-medium">{{ invoice.billToCompany }}</div>
          <div class="body-small text-left mt-0.5">{{ invoice.billToAddress[0] }} <br />{{ invoice.billToAddress[1] }}</div>
        </div>
        <div class="flex flex-col gap-3 min-w-64">
          @for (m of invoice.meta; track m.label) {
            <div class="flex items-center justify-between gap-6">
              <span class="body-small">{{ m.label }}</span>
              <span class="label-small text-surface-950 dark:text-surface-0">{{ m.value }}</span>
            </div>
          }
        </div>
      </div>
      <p-divider />
      <div>
        <app-custom-table
          [data]="lines"
          [columns]="columns"
          [config]="tableConfig"
          [showToolbar]="false"
          [showColumnSelector]="false"
          [showSelection]="false"
          [showActions]="false"
          [showPaginator]="false"
        />
        <div class="py-6 px-4 flex items-start gap-6 flex-wrap sm:flex-row flex-col">
          <div class="flex-1 body-small text-left text-surface-950 dark:text-surface-0">{{ invoice.notes }}</div>
          <div class="flex flex-col gap-3 min-w-52">
            @for (t of invoice.totals; track t.label) {
              <div class="flex items-center justify-between">
                <span class="label-small text-surface-950 dark:text-surface-0">{{ t.label }}</span>
                <span>{{ t.value }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class InvoicePage {
  readonly invoice = INVOICE;
  readonly lines = INVOICE_LINES;

  /** Bảng dòng hoá đơn: app-custom-table (variant 'plain'), không phân trang / chọn / action. */
  readonly tableConfig = {
    variant: 'plain',
    headerLayout: 'inline',
    tableStyle: { 'min-width': '50rem' },
    showTooltip: false,
    emptyMessage: false,
  };
  readonly columns = ['description', 'quantity', 'price', 'total'].map((field, i) => ({
    field,
    header: INVOICE.columns[i],
    sortable: false,
  }));
}
