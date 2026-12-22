import { Component, computed, signal, TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import {
  FOLLOWER_BRAND,
  FOLLOWER_RANGES,
  FOLLOWER_STATS,
  MARKETING_STAT_CARDS,
  ORDER_HISTORY,
  OVERVIEW_RANGES,
  SALES_OVERVIEW,
  STAT_RANGES,
  type OrderHistoryRow,
} from '../../mock/dashboard/marketing.mock';
import { SALES_OVERVIEW_SERIES, STAT_CARD_SERIES } from '../../mock/dashboard/marketing-series.mock';
import type { MeterItem } from '../../mock/dashboard/banking.mock';
import { CustomTableComponent } from '../../shared/components/custom-table/custom-table.component';
import { CustomMeter, LineChart, MultiLineChart } from './dash-charts';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-marketing-dashboard',
  standalone: true,
  imports: [
    FormsModule,
    AvatarModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    SelectModule,
    CustomTableComponent,
    TagModule,
    LineChart,
    MultiLineChart,
    CustomMeter,
  ],
  styleUrl: './dashboard-widgets.scss',
  styles: [
    `
      :host ::ng-deep .stat-tag.p-tag {
        padding: 0.125rem 0.5rem;
      }
      :host ::ng-deep .stat-tag .p-tag-label {
        line-height: 1.5;
        font-weight: 600;
        font-size: 0.875rem !important;
      }
      .brand-cut {
        fill: var(--p-surface-0);
      }
      :host-context(.app-dark) .brand-cut {
        fill: var(--p-surface-950);
      }
    `,
  ],
  template: `
    <section class="flex flex-col *:py-8 [&>*:first-child]:pt-0! [&>*:last-child]:pb-0! divide-y divide-(--p-content-border-color)">
      <!-- Thẻ thống kê -->
      <div class="grid grid-cols-1 xl:grid-cols-3 divide-y xl:divide-y-0 xl:divide-x divide-(--p-content-border-color)">
        @for (c of statCards; track c.title; let i = $index) {
          <div class="min-w-[min(24rem,100%)]" [class]="c.className">
            <div class="flex items-start justify-between gap-2 mb-2">
              <div>
                <span class="label-medium text-surface-500">{{ c.title }}</span>
                <div class="flex items-center gap-3.5 mt-2">
                  <span class="title-h7">{{ c.value }}</span>
                  <p-tag styleClass="stat-tag" [severity]="c.positive ? 'success' : 'danger'" [value]="c.percent + '%'" />
                </div>
              </div>
              <p-select
                [options]="statRanges"
                [ngModel]="statRange()[i]"
                (ngModelChange)="setStatRange(i, $event)"
                optionLabel="name"
                placeholder="Select a Month"
                styleClass="w-24 period-select"
                panelStyleClass="dash-select-panel"
                appendTo="body"
              />
            </div>
            <line-chart
              tooltipPrefix="$"
              [series]="statSeries[i][statRange()[i].unit]"
              [unit]="statRange()[i].unit"
              [bgColor]="c.bgColor"
              [borderColor]="c.borderColor"
            />
          </div>
        }
      </div>

      <div class="flex xl:flex-row flex-col xl:divide-y-0 divide-y xl:divide-x divide-(--p-content-border-color)">
        <!-- Total Visitor (sales overview) -->
        <div class="flex-1 xl:pr-6 pb-6 xl:pb-0 min-w-[min(24rem,100%)] flex flex-col overflow-hidden">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 class="label-medium text-surface-950 dark:text-surface-0">{{ overview.title }}</h3>
              <span class="body-xsmall">{{ overview.description }}</span>
            </div>
            <p-select
              [options]="overviewRanges"
              [(ngModel)]="overviewRange"
              optionLabel="name"
              placeholder="Select a Month"
              styleClass="w-24 period-select"
              panelStyleClass="dash-select-panel"
              appendTo="body"
            />
          </div>
          <div class="w-full flex-1 overflow-auto" tabindex="0">
            <multi-line-chart
              [series]="overviewSeries[overviewRange.unit]"
              [labels]="overview.labels"
              [bgColors]="overview.bgColors"
              [borderColors]="overview.borderColors"
              [unit]="overviewRange.unit"
            />
          </div>
        </div>

        <!-- Follower analytics -->
        <div class="xl:w-auto w-full xl:pl-6 pt-6 xl:pt-0 min-w-[min(24rem,100%)] flex flex-col justify-between gap-10">
          <div class="flex flex-col gap-8">
            <div class="flex items-start gap-2">
              <div class="flex-1 flex items-center gap-3">
                <div class="w-12 h-12 rounded-lg border border-surface flex items-center justify-center">
                  <svg width="31" height="33" viewBox="0 0 31 33" fill="none" xmlns="http://www.w3.org/2000/svg" class="block mx-auto">
                    <path d="M15.1934 0V0V0L0.0391235 5.38288L2.35052 25.3417L15.1934 32.427V32.427V32.427L28.0364 25.3417L30.3478 5.38288L15.1934 0Z" fill="var(--p-red-500)" />
                    <mask id="mask0_dash_brand" maskUnits="userSpaceOnUse" x="0" y="0" width="31" height="33" style="mask-type: luminance">
                      <path class="brand-cut" d="M15.1934 0V0V0L0.0391235 5.38288L2.35052 25.3417L15.1934 32.427V32.427V32.427L28.0364 25.3417L30.3478 5.38288L15.1934 0Z" />
                    </mask>
                    <g mask="url(#mask0_dash_brand)">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M15.1935 0V3.5994V3.58318V20.0075V20.0075V32.427V32.427L28.0364 25.3417L30.3478 5.38288L15.1935 0Z" fill="var(--p-red-500)" />
                    </g>
                    <path class="brand-cut" d="M19.6399 15.3776L18.1861 15.0547L19.3169 16.6695V21.6755L23.1938 18.4458V12.9554L21.4169 13.6013L19.6399 15.3776Z" />
                    <path class="brand-cut" d="M10.5936 15.3776L12.0474 15.0547L10.9166 16.6695V21.6755L7.03966 18.4458V12.9554L8.81661 13.6013L10.5936 15.3776Z" />
                    <path class="brand-cut" fill-rule="evenodd" clip-rule="evenodd" d="M11.3853 16.9726L12.6739 15.0309L13.4793 15.5163H16.7008L17.5061 15.0309L18.7947 16.9726V24.254L17.8283 25.7103L16.7008 26.843H13.4793L12.3518 25.7103L11.3853 24.254V16.9726Z" />
                    <path class="brand-cut" d="M19.3168 24.7437L21.4168 22.6444V20.5451L19.3168 22.3214V24.7437Z" />
                    <path class="brand-cut" d="M10.9166 24.7437L8.81662 22.6444V20.5451L10.9166 22.3214V24.7437Z" />
                    <path class="brand-cut" fill-rule="evenodd" clip-rule="evenodd" d="M13.0167 5.68861L11.7244 8.7568L13.8244 14.8932H14.7936V5.68861H13.0167ZM15.4397 5.68861V14.8932H16.5706L18.5091 8.7568L17.2167 5.68861H15.4397Z" />
                    <path class="brand-cut" d="M13.8244 14.8932L6.87813 12.3094L5.90888 8.27235L11.8859 8.7568L13.9859 14.8932H13.8244Z" />
                    <path class="brand-cut" d="M16.5706 14.8932L23.5169 12.3094L24.4861 8.27235L18.3476 8.7568L16.4091 14.8932H16.5706Z" />
                    <path class="brand-cut" d="M18.8321 8.27235L22.2245 7.94938L19.9629 5.68861H17.7013L18.8321 8.27235Z" />
                    <path class="brand-cut" d="M11.4013 8.27235L8.00893 7.94938L10.2705 5.68861H12.5321L11.4013 8.27235Z" />
                  </svg>
                </div>
                <div>
                  <div class="label-medium text-surface-950 dark:text-surface-0">{{ brand.name }}</div>
                  <span class="body-xsmall">{{ brand.subtitle }}</span>
                </div>
              </div>
              <p-select
                [options]="followerRanges"
                [ngModel]="followerRange()"
                (ngModelChange)="followerRange.set($event)"
                optionLabel="name"
                placeholder="Select a Month"
                styleClass="w-24 period-select"
                panelStyleClass="dash-select-panel"
                appendTo="body"
              />
            </div>
            <div>
              <div class="flex items-center gap-3.5">
                <span class="title-h6">{{ followerStats().total.toLocaleString('de-DE') }}</span>
                <p-tag severity="success" [value]="followerStats().percent + '%'" />
              </div>
              <span class="body-xsmall mt-1">Compared to last {{ followerStats().period }}</span>
            </div>
            <custom-meter title="Follower analytics" [value]="followerMeter()" />
          </div>
          <p-button label="See all analytics" [outlined]="true" severity="secondary" styleClass="mt-6 w-full dash-outline-btn" />
        </div>
      </div>

      <!-- Order History -->
      <div class="w-full overflow-auto">
        <div class="flex lg:flex-row flex-col lg:items-center justify-between mb-4 w-full gap-6">
          <div class="flex-1">
            <div class="label-medium text-surface-950 dark:text-surface-0">Order History</div>
            <span class="mt-1 body-xsmall">This field displays the order history</span>
          </div>
          <div class="flex flex-wrap items-center gap-3.5">
            <p-iconfield class="flex-1 sm:flex-initial">
              <p-inputicon class="pi pi-search" />
              <input
                pInputText
                placeholder="Search"
                class="rounded-lg! py-1.5! w-full! sm:w-56!"
                [(ngModel)]="tableSearch"
                (ngModelChange)="dt.filterGlobal($event, 'contains')"
              />
            </p-iconfield>
            <p-button severity="secondary" [outlined]="true" ariaLabel="Filter" styleClass="dash-outline-btn py-1.5!">
              <i class="pi pi-filter"></i>
              <span class="hidden sm:inline">Filter</span>
            </p-button>
            <p-button severity="contrast" ariaLabel="Export" styleClass="py-1.5! rounded-lg!" (onClick)="dt.table.exportCSV()">
              <i class="pi pi-download"></i>
              <span class="hidden sm:inline">Export</span>
            </p-button>
          </div>
        </div>
        <div class="w-full overflow-hidden">
          <app-custom-table
            #dt
            [data]="history"
            [columns]="columns()"
            [config]="tableConfig"
            [showToolbar]="false"
            [showColumnSelector]="false"
            [(selectedItems)]="selected"
          >
            <ng-template #actionsTemplate>
              <button aria-label="Options" class="hover:cursor-pointer text-right text-surface-700 dark:text-surface-300"><i class="pi pi-ellipsis-h"></i></button>
            </ng-template>
          </app-custom-table>
          <ng-template #textCell let-o let-col="col">
            <div class="body-xsmall text-left">{{ o[col.field] }}</div>
          </ng-template>
          <ng-template #nameCell let-o>
            <div class="flex items-center">
              <p-avatar
                [label]="o.name.capName"
                shape="circle"
                styleClass="mr-2 w-8! h-8! text-xs! font-medium"
                [style]="{ 'background-color': 'var(--p-' + o.name.bgColor + '-100)', color: 'var(--p-' + o.name.bgColor + '-950)' }"
              />
              <div class="label-xsmall text-surface-950 dark:text-surface-0">{{ o.name.value }}</div>
            </div>
          </ng-template>
          <ng-template #processCell let-o>
            <div class="body-xsmall capitalize text-left text-surface-950 dark:text-surface-0">
              <p-tag styleClass="px-2! py-1! rounded-lg! capitalize" [severity]="o.process === 'paid' ? 'success' : 'warn'" [value]="o.process" />
            </div>
          </ng-template>
          <ng-template #revenueCell let-o>
            <div class="body-xsmall text-left text-surface-950 dark:text-surface-0">{{ o.revenue ?? '-' }}</div>
          </ng-template>
        </div>
      </div>
    </section>
  `,
})
export class MarketingDashboard {
  readonly statCards = MARKETING_STAT_CARDS;
  readonly statRanges = STAT_RANGES;
  readonly statSeries = STAT_CARD_SERIES;
  readonly statRange = signal(MARKETING_STAT_CARDS.map(() => STAT_RANGES[0]));

  readonly overview = SALES_OVERVIEW;
  readonly overviewRanges = OVERVIEW_RANGES;
  readonly overviewSeries = SALES_OVERVIEW_SERIES;
  overviewRange = OVERVIEW_RANGES[0];

  readonly brand = FOLLOWER_BRAND;
  readonly followerRanges = FOLLOWER_RANGES;
  readonly followerRange = signal(FOLLOWER_RANGES[0]);
  readonly followerStats = computed(() => FOLLOWER_STATS[this.followerRange().code]);
  readonly followerMeter = computed<MeterItem[]>(() => {
    const s = this.followerStats();
    return [
      { label: 'Followers', title: s.followers.toLocaleString('de-DE'), colorClass: 'bg-surface-950 dark:bg-surface-0', value: s.followers },
      { label: 'Unfollow-up', title: s.unfollows.toLocaleString('de-DE'), colorClass: 'bg-surface-200 dark:bg-surface-800', value: s.unfollows },
    ];
  });

  readonly history = ORDER_HISTORY;
  readonly filterFields = ['id', 'date', 'name.value', 'templateName', 'emailAddress', 'process', 'revenue'];
  private readonly textCell = viewChild.required<TemplateRef<unknown>>('textCell');
  private readonly nameCell = viewChild.required<TemplateRef<unknown>>('nameCell');
  private readonly processCell = viewChild.required<TemplateRef<unknown>>('processCell');
  private readonly revenueCell = viewChild.required<TemplateRef<unknown>>('revenueCell');

  /** Bảng lịch sử đơn: app-custom-table (variant 'plain'); field của cột cũng là cột xuất CSV. */
  readonly tableConfig = {
    variant: 'plain',
    headerLayout: 'inline',
    dataKey: 'id',
    rows: 7,
    rowsPerPageOptions: false,
    showCurrentPageReport: true,
    currentPageReportTemplate: 'Showing page {currentPage} of {totalPages} pages',
    globalFilterFields: this.filterFields,
    tableStyle: { 'min-width': '90rem' },
    exportFilename: 'order-history',
    showTooltip: false,
    emptyMessage: false,
    actionsHeader: '',
    actionsStyle: {},
    actionsClass: 'flex items-end justify-end',
  };

  readonly columns = computed(() => {
    const text = { type: 'custom', sortable: false, customTemplate: this.textCell() };
    return [
      { field: 'id', header: 'ID', ...text },
      { field: 'date', header: 'Date', ...text },
      { field: 'name.value', header: 'Name', type: 'custom', sortable: false, customTemplate: this.nameCell() },
      { field: 'templateName', header: 'Template Name', ...text },
      { field: 'emailAddress', header: 'Email Address', ...text },
      { field: 'process', header: 'Process', type: 'custom', sortable: false, customTemplate: this.processCell() },
      { field: 'revenue', header: 'Revenue', type: 'custom', sortable: false, customTemplate: this.revenueCell() },
    ];
  });
  tableSearch = '';
  selected: OrderHistoryRow[] = [];

  setStatRange(i: number, range: (typeof STAT_RANGES)[number]) {
    this.statRange.update((list) => list.map((r, j) => (j === i ? range : r)));
  }
}
