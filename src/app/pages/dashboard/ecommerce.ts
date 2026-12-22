import { Component, computed, effect, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ChartModule } from 'primeng/chart';
import { DividerModule } from 'primeng/divider';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { LayoutService } from '../../layout/layout.service';
import { MeterChart } from './meter-chart';
import {
  ORDERS,
  OVERVIEW,
  OVERVIEW_PERIODS,
  PERIOD_OPTIONS,
  SOCIAL_REVENUE,
  SOCIAL_USERS,
  STAT_CARDS,
  overviewFor,
  statColumnsFor,
} from '../../mock/dashboard.mock';

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-ecommerce-dashboard',
  standalone: true,
  imports: [NgTemplateOutlet, FormsModule, ButtonModule, ChartModule, DividerModule, SelectModule, TagModule, MeterChart],
  template: `
    <div class="flex flex-col gap-7">
      <!-- Thẻ thống kê -->
      <div class="flex w-full flex-wrap gap-7">
        @for (s of stats; track s.title; let i = $index) {
          <div class="card h-72 flex-1 !p-0 min-w-[min(24rem,100%)] flex flex-col">
            <div class="flex-1 flex flex-col p-6">
              <div class="flex items-start justify-between gap-2 mb-6">
                <div>
                  <span class="label-medium text-surface-500">{{ s.title }}</span>
                  <div class="flex items-center gap-3.5 mt-2">
                    <span class="title-h7">{{ s.value }}</span>
                  </div>
                </div>
                <p-select [options]="periods" [ngModel]="statPeriods()[i]" (ngModelChange)="setStatPeriod(i, $event)" optionLabel="name" styleClass="w-24 period-select" appendTo="body" />
              </div>
              <meter-chart class="flex-1" [columns]="statColumns()[i]" />
            </div>
            <p class="p-4 border-t border-surface body-xsmall text-left">
              <span class="label-xsmall !text-green-600">{{ s.growth }}</span> total orders compared last month
            </p>
          </div>
        }
      </div>

      <!-- Tổng quan -->
      <div class="card h-96 min-w-[min(24rem,100%)] flex flex-col overflow-hidden">
        <div class="flex items-start justify-between gap-2 mb-4">
          <div>
            <h3 class="label-medium text-surface-950 dark:text-surface-0">{{ overview.title }}</h3>
            <span class="body-xsmall">{{ overview.subtitle }}</span>
          </div>
          <p-select [options]="overviewPeriods" [ngModel]="overviewPeriod()" (ngModelChange)="overviewPeriod.set($event)" optionLabel="name" styleClass="w-24 period-select" appendTo="body" />
        </div>
        <div class="flex-1 w-full h-full overflow-x-auto">
          <div class="h-full w-full min-w-[640px] max-h-80">
            <p-chart type="bar" [data]="overviewData()" [options]="overviewOptions()" height="100%" class="block h-full" />
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-7">
        <!-- Social media users -->
        <div class="card sm-tag-widget flex-1 min-w-[min(20rem,100%)]">
          <div class="flex items-center justify-between">
            <span class="label-medium text-surface-950 dark:text-surface-0">{{ users.title }}</span>
            <ng-container *ngTemplateOutlet="seeAll" />
          </div>
          <div class="flex items-center gap-3.5 mt-4">
            <span class="title-h6">{{ users.value }}</span>
            <p-tag severity="success" [value]="users.growth" />
          </div>
          <meter-chart class="h-48 mt-8" [columns]="users.columns" [labelsTop]="true" />
          <div class="mt-6 flex flex-col">
            @for (r of users.rows; track r.name; let last = $last) {
              <div class="flex items-center gap-3.5">
                <img class="w-4 h-4 object-cover" [src]="r.logo" [alt]="r.name" />
                <span class="flex-1 body-small text-left text-surface-950 dark:text-surface-0">{{ r.name }}</span>
                <span class="label-small text-surface-950 dark:text-surface-0">{{ r.value }}</span>
              </div>
              @if (!last) {
                <p-divider class="my-3" />
              }
            }
          </div>
        </div>

        <!-- Orders -->
        <div class="card flex-1 min-w-[min(20rem,100%)]">
          <div class="flex items-center justify-between">
            <span class="label-medium text-surface-950 dark:text-surface-0">Orders</span>
            <ng-container *ngTemplateOutlet="seeAll" />
          </div>
          <div class="flex flex-col mt-8">
            @for (o of orders; track o.code; let last = $last) {
              <div class="flex items-center gap-2">
                <img alt="Order Image" class="w-13 h-13 rounded-lg object-cover border border-surface-200 dark:border-surface-800" [src]="o.image" />
                <div class="flex-1">
                  <div class="label-small text-left text-surface-950 dark:text-surface-0">{{ o.name }}</div>
                  <time class="mt-1 body-xsmall">{{ o.date }}</time>
                </div>
                <div class="flex flex-col items-end">
                  <p-tag [severity]="o.status === 'Pending' ? 'warn' : 'success'" [value]="o.status" />
                  <span class="mt-1 body-xsmall">{{ o.code }}</span>
                </div>
              </div>
              @if (!last) {
                <p-divider class="my-3.5" />
              }
            }
          </div>
        </div>

        <!-- Social media revenue -->
        <div class="card sm-tag-widget flex-1 min-w-[min(20rem,100%)]">
          <div class="flex items-center justify-between">
            <span class="label-medium text-surface-950 dark:text-surface-0">{{ revenue.title }}</span>
            <ng-container *ngTemplateOutlet="seeAll" />
          </div>
          <div class="flex items-center gap-3.5 mt-4">
            <span class="title-h6">{{ revenue.value }}</span>
            <p-tag severity="success" [value]="revenue.growth" />
          </div>
          <meter-chart class="h-48 mt-8" [columns]="revenue.columns" [yLabels]="revenue.yLabels" />
          <div class="mt-6 flex flex-col">
            @for (r of revenue.rows; track r.name; let last = $last) {
              <div class="flex items-center gap-3.5">
                <span class="w-2 h-2 rounded-full" [style.background]="r.color"></span>
                <img class="w-4 h-4 object-cover" [src]="r.logo" [alt]="r.name" />
                <span class="flex-1 body-small text-left text-surface-950 dark:text-surface-0">{{ r.name }}</span>
                <span class="label-small text-surface-950 dark:text-surface-0">{{ r.value }}</span>
              </div>
              @if (!last) {
                <p-divider class="my-3" />
              }
            }
          </div>
        </div>
      </div>
    </div>

    <ng-template #seeAll>
      <p-button severity="secondary" [outlined]="true" styleClass="see-all-button">
        <span class="p-button-label">See All</span>
        <i class="pi pi-chevron-right !text-xs"></i>
      </p-button>
    </ng-template>
  `,
  styles: [
    // Như widget Social media users/revenue của Diamond: nhãn tag 600, 0.875rem.
    `:host ::ng-deep .sm-tag-widget .p-tag .p-tag-label { line-height: 1.5; font-weight: 600; font-size: 0.875rem !important; }`,
  ],
})
export class EcommerceDashboard {
  private readonly layout = inject(LayoutService);

  readonly stats = STAT_CARDS;
  readonly periods = PERIOD_OPTIONS;
  readonly overview = OVERVIEW;
  readonly users = SOCIAL_USERS;
  readonly revenue = SOCIAL_REVENUE;
  readonly orders = ORDERS;

  readonly overviewPeriods = OVERVIEW_PERIODS;

  /** Kỳ của từng thẻ (Diamond mặc định Hourly); đổi kỳ → cột gộp lại theo kỳ mới. */
  readonly statPeriods = signal(STAT_CARDS.map(() => PERIOD_OPTIONS[0]));
  readonly statColumns = computed(() =>
    this.statPeriods().map((p, i) => statColumnsFor(STAT_CARDS[i], i, PERIOD_OPTIONS.indexOf(p))),
  );
  /** Overview mặc định Weekly như Diamond. */
  readonly overviewPeriod = signal(OVERVIEW_PERIODS[0]);
  private readonly overviewSeries = computed(() => overviewFor(this.overviewPeriod().code));

  setStatPeriod(i: number, p: (typeof PERIOD_OPTIONS)[number]): void {
    this.statPeriods.update((list) => list.map((v, j) => (j === i ? p : v)));
  }

  /** Đổi theme/màu → đọc lại CSS variable cho biểu đồ. */
  private readonly themeTick = signal(0);

  constructor() {
    effect(() => {
      this.layout.config();
      setTimeout(() => this.themeTick.update((v) => v + 1), 60);
    });
  }

  readonly overviewData = computed(() => {
    this.themeTick();
    const dark = this.layout.isDark();
    const shades = dark
      ? [css('--p-surface-500'), css('--p-surface-600'), css('--p-surface-700')]
      : [css('--p-surface-400'), css('--p-surface-300'), css('--p-surface-200')];
    return {
      labels: this.overviewSeries().labels,
      datasets: this.overviewSeries().series.map((data, i) => ({
        type: 'bar',
        label: ['Online', 'Retail', 'Wholesale'][i],
        data,
        backgroundColor: shades[i],
        barThickness: 28,
        borderRadius: i === this.overviewSeries().series.length - 1 ? { topLeft: 10, topRight: 10 } : 0,
        borderSkipped: false,
      })),
    };
  });

  readonly overviewOptions = computed(() => {
    this.themeTick();
    const text = css('--p-text-muted-color');
    const border = css('--p-content-border-color');
    return {
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { stacked: true, ticks: { color: text }, grid: { display: false }, border: { display: false } },
        // Weekly giữ thang 0–300 như Diamond; kỳ dài hơn là tổng gộp nên để Chart.js tự chia thang
        y:
          this.overviewPeriod().code === 'weekly'
            ? { stacked: true, min: 0, max: 300, ticks: { color: text, stepSize: 100 }, grid: { color: border }, border: { display: false } }
            : { stacked: true, min: 0, ticks: { color: text, maxTicksLimit: 4 }, grid: { color: border }, border: { display: false } },
      },
    };
  });
}
