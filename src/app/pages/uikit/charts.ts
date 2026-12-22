import { Component, computed, effect, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { FluidModule } from 'primeng/fluid';
import { LayoutService } from '../../layout/layout.service';
import { BAR_CHART, LINE_CHART, PIE_CHART, POLAR_CHART, RADAR_CHART } from '../../mock/uikit/charts.mock';

/** Đọc màu thực từ CSS variable (theo theme/primary/dark mode hiện tại). */
const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-charts',
  standalone: true,
  imports: [ChartModule, FluidModule],
  template: `
    <p-fluid class="grid grid-cols-12 gap-y-8 xl:gap-x-8">
      <div class="col-span-12 xl:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Linear</div>
          <p-chart type="line" ariaLabel="Linear chart" [data]="lineData()" [options]="lineOptions()" class="h-96" />
        </div>
      </div>
      <div class="col-span-12 xl:col-span-6">
        <div class="card">
          <div class="font-semibold text-xl mb-4">Bar</div>
          <p-chart type="bar" ariaLabel="Bar chart" [data]="barData()" [options]="barOptions()" class="h-96" />
        </div>
      </div>
      <div class="col-span-12 xl:col-span-6">
        <div class="card flex flex-col items-center">
          <div class="font-semibold text-xl mb-4">Pie</div>
          <p-chart type="pie" ariaLabel="Pie chart" [data]="pieData()" [options]="pieOptions()" class="w-full max-w-[300px] aspect-square" />
        </div>
      </div>
      <div class="col-span-12 xl:col-span-6">
        <div class="card flex flex-col items-center">
          <div class="font-semibold text-xl mb-4">Doughnut</div>
          <p-chart type="doughnut" ariaLabel="Doughnut chart" [data]="pieData()" [options]="pieOptions()" class="w-full max-w-[300px] aspect-square" />
        </div>
      </div>
      <div class="col-span-12 xl:col-span-6">
        <div class="card flex flex-col items-center">
          <div class="font-semibold text-xl mb-4">Polar Area</div>
          <p-chart type="polarArea" ariaLabel="Polar Area chart" [data]="polarData()" [options]="polarOptions()" class="w-full max-w-[300px] aspect-square" />
        </div>
      </div>
      <div class="col-span-12 xl:col-span-6">
        <div class="card flex flex-col items-center">
          <div class="font-semibold text-xl mb-4">Radar</div>
          <p-chart type="radar" ariaLabel="Radar chart" [data]="radarData()" [options]="radarOptions()" class="w-full max-w-[300px] aspect-square" />
        </div>
      </div>
    </p-fluid>
  `,
})
export class ChartDemo {
  private readonly layout = inject(LayoutService);

  /** Đổi theme / primary / dark mode → đọc lại CSS variable cho biểu đồ. */
  private readonly themeTick = signal(0);

  constructor() {
    effect(() => {
      this.layout.config();
      setTimeout(() => this.themeTick.update((v) => v + 1), 60);
    });
  }

  private readonly colors = computed(() => {
    this.themeTick();
    return {
      text: css('--p-text-color'),
      textMuted: css('--p-text-muted-color'),
      border: css('--p-content-border-color'),
    };
  });

  readonly lineData = computed(() => {
    this.themeTick();
    return {
      labels: LINE_CHART.labels,
      datasets: LINE_CHART.series.map((s) => ({
        label: s.label,
        data: s.data,
        fill: false,
        backgroundColor: css(s.color),
        borderColor: css(s.color),
        tension: 0.4,
      })),
    };
  });

  readonly lineOptions = computed(() => {
    const c = this.colors();
    return {
      maintainAspectRatio: false,
      aspectRatio: 0.6,
      plugins: { legend: { labels: { color: c.text } } },
      scales: {
        x: { ticks: { color: c.textMuted }, grid: { color: c.border } },
        y: { ticks: { color: c.textMuted }, grid: { color: c.border } },
      },
    };
  });

  readonly barData = computed(() => {
    this.themeTick();
    return {
      labels: BAR_CHART.labels,
      datasets: BAR_CHART.series.map((s) => ({
        label: s.label,
        data: s.data,
        backgroundColor: css(s.color),
        borderColor: css(s.color),
      })),
    };
  });

  readonly barOptions = computed(() => {
    const c = this.colors();
    return {
      maintainAspectRatio: false,
      aspectRatio: 0.6,
      plugins: { legend: { labels: { color: c.text } } },
      scales: {
        x: { ticks: { color: c.textMuted, font: { weight: 500 } }, grid: { display: false } },
        y: { ticks: { color: c.textMuted }, grid: { color: c.border } },
      },
    };
  });

  readonly pieData = computed(() => {
    this.themeTick();
    return {
      labels: PIE_CHART.labels,
      datasets: [
        {
          data: PIE_CHART.data,
          backgroundColor: PIE_CHART.colors.map(css),
          hoverBackgroundColor: PIE_CHART.hoverColors.map(css),
        },
      ],
    };
  });

  readonly pieOptions = computed(() => {
    const c = this.colors();
    return { plugins: { legend: { labels: { usePointStyle: true, color: c.text } } } };
  });

  readonly polarData = computed(() => {
    this.themeTick();
    return {
      labels: POLAR_CHART.labels,
      datasets: [{ label: POLAR_CHART.label, data: POLAR_CHART.data, backgroundColor: POLAR_CHART.colors.map(css) }],
    };
  });

  readonly polarOptions = computed(() => {
    const c = this.colors();
    return {
      plugins: { legend: { labels: { color: c.text } } },
      scales: { r: { grid: { color: c.border }, ticks: { color: c.textMuted, backdropColor: 'transparent' } } },
    };
  });

  readonly radarData = computed(() => {
    const c = this.colors();
    return {
      labels: RADAR_CHART.labels,
      datasets: RADAR_CHART.series.map((s) => {
        const color = css(s.color);
        return {
          label: s.label,
          data: s.data,
          borderColor: color,
          pointBackgroundColor: color,
          pointBorderColor: color,
          pointHoverBackgroundColor: c.text,
          pointHoverBorderColor: color,
        };
      }),
    };
  });

  readonly radarOptions = computed(() => {
    const c = this.colors();
    return {
      plugins: { legend: { labels: { color: c.text } } },
      scales: {
        r: {
          grid: { color: c.textMuted },
          angleLines: { color: c.border },
          pointLabels: { color: c.textMuted },
          ticks: { color: c.textMuted, backdropColor: 'transparent' },
        },
      },
    };
  });
}
