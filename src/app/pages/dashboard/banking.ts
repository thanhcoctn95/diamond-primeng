import { Component, computed, signal, TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { SelectModule } from 'primeng/select';
import { SelectButtonModule } from 'primeng/selectbutton';
import { CustomTableComponent } from '../../shared/components/custom-table/custom-table.component';
import {
  CREDIT_SCORE,
  CURRENCY_CARDS,
  INCOME_EXPENDITURE,
  MONTHS,
  SPENDING_LIMIT,
  SPENDINGS,
  TRANSACTIONS,
  type MeterItem,
  type MonthOption,
  type Transaction,
} from '../../mock/dashboard/banking.mock';
import { INCOME_EXPENDITURE_SERIES } from '../../mock/dashboard/banking-series.mock';
import { CustomMeter, GaugeChart, MiniLineChart, MultiLineChart } from './dash-charts';

const money = (v: number) => `$${v.toLocaleString('de-DE')}`;

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-banking-dashboard',
  standalone: true,
  imports: [FormsModule, AvatarModule, ButtonModule, DividerModule, SelectModule, SelectButtonModule, CustomTableComponent, MiniLineChart, MultiLineChart, GaugeChart, CustomMeter],
  styleUrl: './dashboard-widgets.scss',
  template: `
    <section class="dash-widgets">
      <div class="flex flex-col gap-7">
        <!-- Thẻ tiền tệ -->
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
          @for (c of cards; track c.title) {
            <div class="card flex-1 mb-0! p-0! rounded-2xl! border border-surface shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)]">
              <div class="px-4 pt-3.5 pb-1">
                <div class="flex items-start gap-2">
                  <span class="flex-1 label-medium text-surface-950 dark:text-surface-0">{{ c.title }}</span>
                  <button class="hover:cursor-pointer" aria-label="Options">
                    <i class="pi pi-ellipsis-h text-surface-500 hover:text-surface-950 dark:hover:text-surface-0 transition-all"></i>
                  </button>
                </div>
                <div class="flex items-center gap-1 mt-1">
                  <span class="body-xsmall">{{ c.cardNumber }}</span>
                  <button aria-label="Copy card number" class="hover:cursor-pointer" (click)="copy(c.cardNumber)">
                    <i class="text-sm! pi pi-clone text-surface-500 hover:text-surface-950 dark:hover:text-surface-0 transition-all"></i>
                  </button>
                </div>
                <div class="mt-2 flex items-center gap-3">
                  <span class="label-large leading-[1.75rem]!">{{ c.value }}</span>
                  <div class="px-2 py-0.5 rounded-lg bg-green-100 text-green-700 text-sm font-semibold">{{ c.percent }}%</div>
                </div>
              </div>
              <mini-line-chart class="max-h-20!" [data]="c.data" [bgColor]="c.bgColor" [borderColor]="c.borderColor" />
            </div>
          }
        </div>

        <div class="w-full flex xl:flex-row flex-col gap-6">
          <!-- Income and Expenditure -->
          <div class="card w-full xl:w-auto xl:flex-1 mb-0! px-7! pb-7! pt-6! border rounded-3xl! border-surface flex flex-col justify-between overflow-hidden">
            <div class="flex flex-col md:flex-row gap-4 md:gap-0 items-start justify-between mb-4">
              <div class="label-medium text-surface-950 dark:text-surface-0">{{ income.title }}</div>
              <p-selectbutton [options]="income.options" [(ngModel)]="incomeRange" optionLabel="name" [allowEmpty]="false" />
            </div>
            <div class="flex-1 w-full overflow-auto" tabindex="0">
              <multi-line-chart
                [series]="incomeSeries()"
                [labels]="income.labels"
                [bgColors]="income.bgColors"
                [borderColors]="income.borderColors"
                [unit]="incomeRange.value"
              />
            </div>
          </div>

          <!-- Spending Limit / Expenditure -->
          <div class="card w-full xl:w-100 mb-0! p-0! rounded-3xl! border border-surface shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)]">
            <div class="p-6">
              <div class="mb-6 flex items-center justify-between gap-6">
                <div class="label-medium text-surface-950 dark:text-surface-0">Spending Limit</div>
                <p-select [options]="months" [ngModel]="month1()" (ngModelChange)="month1.set($event)" optionLabel="name" placeholder="Select a Month" styleClass="w-24 period-select" panelStyleClass="dash-select-panel" appendTo="body" />
              </div>
              <custom-meter title="Monthly spending limit" [value]="spendingMeter()" />
            </div>
            <p-divider styleClass="m-0!" />
            <div class="p-6">
              <div class="mb-6 flex items-center justify-between gap-6">
                <div class="label-medium text-surface-950 dark:text-surface-0">Expenditure</div>
                <p-select [options]="months" [ngModel]="month2()" (ngModelChange)="month2.set($event)" optionLabel="name" placeholder="Select a Month" styleClass="w-24 period-select" panelStyleClass="dash-select-panel" appendTo="body" />
              </div>
              <custom-meter [value]="expenditureMeter()" />
              <p-button label="View account detail" [outlined]="true" severity="secondary" styleClass="w-full mt-6 dash-outline-btn" />
            </div>
          </div>
        </div>

        <div class="flex xl:flex-row flex-col gap-6">
          <!-- Credit Score (bọc thêm 1 lớp như host <credit-score-widget> của Diamond → card không bị giãn theo hàng) -->
          <div>
          <div class="card xl:w-auto w-full mb-0! xl:min-w-[28rem] px-6! pb-6! pt-4! rounded-3xl! border border-surface">
            <div class="mb-2 flex items-start gap-2">
              <span class="flex-1 label-medium text-surface-950 dark:text-surface-0">Credit Score</span>
              <button aria-label="Options" class="hover:cursor-pointer">
                <i class="pi pi-ellipsis-h text-surface-500 hover:text-surface-950 dark:hover:text-surface-0 transition-all"></i>
              </button>
            </div>
            <gauge-chart [data]="credit.data" [labels]="credit.labels" />
            <div class="mt-8 rounded-lg border border-surface">
              <div class="border-b border-surface flex items-center justify-between px-3.5 py-2">
                <span class="label-small text-surface-950 dark:text-surface-0">Pre-approved loan</span>
                <button aria-label="Options" class="hover:cursor-pointer">
                  <i class="pi pi-ellipsis-h text-surface-500 hover:text-surface-950 dark:hover:text-surface-0 transition-all"></i>
                </button>
              </div>
              <div class="p-3.5 flex flex-col gap-3">
                @for (row of credit.loan; track row.label; let last = $last) {
                  <div class="flex items-center justify-between gap-4">
                    <span class="body-xsmall">{{ row.label }}</span>
                    @if (row.badge) {
                      <span class="px-2 py-1 rounded-lg text-green-700 bg-green-100 text-sm font-semibold">{{ row.value }}</span>
                    } @else {
                      <span class="label-xsmall text-surface-950 dark:text-surface-0">{{ row.value }}</span>
                    }
                  </div>
                  @if (!last) {
                    <p-divider styleClass="m-0!" />
                  }
                }
              </div>
            </div>
            <p-button label="View account detail" [outlined]="true" severity="secondary" styleClass="mt-6 w-full dash-outline-btn" />
          </div>
          </div>

          <!-- Transactions History -->
          <div class="card xl:w-auto w-full xl:flex-1 mb-0! flex-1 px-7! pb-7! pt-6! border rounded-3xl! border-surface flex flex-col justify-between overflow-hidden">
            <div class="flex items-center gap-2">
              <div class="flex-1 flex flex-col gap-1">
                <span class="label-medium text-surface-950 dark:text-surface-0">Transactions History</span>
                <span class="body-xsmall text-left">Track money coming in and going out from this area.</span>
              </div>
              <p-button label="See All" severity="secondary" [outlined]="true" styleClass="dash-outline-btn px-3! py-1!" />
            </div>
            <div class="w-full overflow-auto flex-1 mt-5">
              <app-custom-table
                [data]="transactions"
                [columns]="columns()"
                [config]="tableConfig"
                [showToolbar]="false"
                [showColumnSelector]="false"
                [(selectedItems)]="selected"
              >
                <ng-template #actionsTemplate>
                  <button aria-label="Options" class="text-right text-surface-700 dark:text-surface-300 hover:cursor-pointer"><i class="pi pi-ellipsis-h"></i></button>
                </ng-template>
              </app-custom-table>
              <ng-template #nameCell let-t>
                <div class="flex items-center">
                  <p-avatar
                    [label]="t.name.capName"
                    shape="circle"
                    styleClass="mr-2 w-8! h-8! text-xs! font-medium"
                    [style]="{ 'background-color': 'var(--p-' + t.name.bgColor + '-100)', color: 'var(--p-' + t.name.bgColor + '-950)' }"
                  />
                  <div class="label-xsmall text-surface-950 dark:text-surface-0">{{ t.name.value }}</div>
                </div>
              </ng-template>
              <ng-template #textCell let-t let-col="col">
                <div class="body-xsmall text-left">{{ t[col.field] }}</div>
              </ng-template>
              <ng-template #amountCell let-t>
                <div class="body-xsmall text-left" [style.color]="t.amount.startsWith('+') ? 'var(--p-green-500)' : 'var(--p-red-500)'">{{ t.amount }}</div>
              </ng-template>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class BankingDashboard {
  readonly cards = CURRENCY_CARDS;
  readonly income = INCOME_EXPENDITURE;
  readonly months = MONTHS;
  readonly credit = CREDIT_SCORE;
  readonly transactions = TRANSACTIONS;

  incomeRange = INCOME_EXPENDITURE.options[0];
  selected: Transaction[] = [];

  private readonly nameCell = viewChild.required<TemplateRef<unknown>>('nameCell');
  private readonly textCell = viewChild.required<TemplateRef<unknown>>('textCell');
  private readonly amountCell = viewChild.required<TemplateRef<unknown>>('amountCell');

  /** Bảng giao dịch: app-custom-table (variant 'plain'), giữ class dash-table của Diamond. */
  readonly tableConfig = {
    variant: 'plain',
    headerLayout: 'inline',
    dataKey: 'id',
    rows: 7,
    rowsPerPageOptions: false,
    showCurrentPageReport: true,
    currentPageReportTemplate: 'Showing page {currentPage} of {totalPages} pages',
    tableStyle: { 'min-width': '40rem' },
    styleClass: 'dash-table',
    showTooltip: false,
    emptyMessage: false,
    actionsHeader: '',
    actionsStyle: {},
    actionsClass: 'flex items-end justify-end',
  };

  readonly columns = computed(() => [
    { field: 'name', header: 'Name', type: 'custom', sortable: false, customTemplate: this.nameCell() },
    { field: 'date', header: 'Date', type: 'custom', sortable: false, customTemplate: this.textCell() },
    { field: 'amount', header: 'Amount', type: 'custom', sortable: false, customTemplate: this.amountCell() },
    { field: 'account', header: 'Account', type: 'custom', sortable: false, customTemplate: this.textCell() },
  ]);

  readonly month1 = signal<MonthOption>(MONTHS[0]);
  readonly month2 = signal<MonthOption>(MONTHS[0]);

  incomeSeries() {
    return INCOME_EXPENDITURE_SERIES[this.incomeRange.value];
  }

  readonly spendingMeter = computed<MeterItem[]>(() => {
    const { spent } = SPENDINGS[this.month1().code];
    return [
      { label: 'Spent', title: money(spent), colorClass: 'bg-surface-950 dark:bg-surface-0', value: spent },
      { label: 'Remaining', title: money(SPENDING_LIMIT - spent), colorClass: 'bg-surface-200 dark:bg-surface-800', value: SPENDING_LIMIT - spent },
    ];
  });

  readonly expenditureMeter = computed<MeterItem[]>(() => {
    const { food, clothing, other } = SPENDINGS[this.month2().code];
    return [
      { label: 'Food', title: money(food), colorClass: 'bg-violet-400', value: food },
      { label: 'Clothing', title: money(clothing), colorClass: 'bg-yellow-400', value: clothing },
      { label: 'Other', title: money(other), colorClass: 'bg-sky-400', value: other },
    ];
  });

  copy(text: string) {
    navigator.clipboard?.writeText(text).catch(() => undefined);
  }
}
