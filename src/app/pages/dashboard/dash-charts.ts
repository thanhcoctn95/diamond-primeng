import { Component, computed, effect, inject, input, signal, ChangeDetectionStrategy } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { MeterGroupModule } from 'primeng/metergroup';
import type { Chart, Plugin, ScriptableContext, TooltipModel } from 'chart.js';
import { LayoutService } from '../../layout/layout.service';
import { HOUR_MS, type TimeSeries, type TimeSeries2 } from '../../mock/dashboard/chart-series.mock';
import type { MeterItem } from '../../mock/dashboard/banking.mock';
import { installChartTimeAdapter } from './chart-time-adapter';

installChartTimeAdapter();

/** Đọc CSS variable của theme dưới dạng màu rgb(...) (đã resolve), như Diamond. */
export function cssColor(name: string): string {
  const el = document.createElement('span');
  el.style.display = 'none';
  el.style.color = `var(${name})`;
  document.body.appendChild(el);
  const color = getComputedStyle(el).color;
  document.body.removeChild(el);
  return color;
}

const transparentOf = (rgb: string) => rgb.replace('rgb(', 'rgba(').replace(')', ', 0)');

/** Signal tăng mỗi khi theme / dark mode / màu đổi → các computed vẽ lại biểu đồ. */
function useThemeTick() {
  const layout = inject(LayoutService);
  const tick = signal(0);
  effect(() => {
    layout.config();
    setTimeout(() => tick.update((v) => v + 1), 60);
  });
  return { layout, tick };
}

function gradient(ctx: ScriptableContext<'line'>, stops: string[]) {
  const area = ctx.chart.chartArea;
  if (!area) return undefined;
  const g = ctx.chart.ctx.createLinearGradient(0, area.top, 0, area.bottom);
  const step = 1 / (stops.length - 1);
  stops.forEach((c, i) => g.addColorStop(i * step, c));
  return g;
}

function tooltipEl(chart: Chart, classes: string[]): HTMLDivElement {
  const parent = chart.canvas.parentNode as HTMLElement;
  let el = parent.querySelector<HTMLDivElement>('div.chartjs-tooltip');
  if (!el) {
    el = document.createElement('div');
    el.classList.add('chartjs-tooltip', ...classes);
    parent.appendChild(el);
  }
  return el;
}

/** Tooltip nhỏ 1 giá trị (mini-line-chart, line-chart). */
function smallTooltip(prefix: string) {
  return ({ chart, tooltip }: { chart: Chart; tooltip: TooltipModel<'line'> }) => {
    const el = tooltipEl(chart, [
      'label-small', 'px-2', 'py-1', 'dark:bg-surface-950', 'bg-surface-0', 'rounded-[8px]', 'opacity-100', 'flex', 'items-center', 'justify-center',
      'border', 'border-surface', 'pointer-events-none', 'absolute', '-translate-x-1/2', 'transition-all', 'duration-[0.05s]', 'shadow-[0px_1px_2px_0px_rgba(18,18,23,0.05)]',
    ]);
    if (tooltip.opacity === 0) {
      el.style.opacity = '0';
      return;
    }
    if (tooltip.body) {
      el.innerHTML = '';
      tooltip.body.forEach((b) => {
        const value = b.lines[0].split(':')[1]?.trim() ?? '';
        const row = document.createElement('div');
        row.appendChild(document.createTextNode(prefix + value));
        row.classList.add('label-small', 'text-surface-950', 'dark:text-surface-0', 'font-medium');
        row.style.fontSize = '14px';
        el.appendChild(row);
      });
    }
    const { offsetLeft, offsetTop } = chart.canvas;
    el.style.opacity = '1';
    el.style.left = offsetLeft + tooltip.caretX + 'px';
    el.style.top = offsetTop + tooltip.caretY - 45 + 'px';
  };
}

/* ------------------------------------------------------------------ */
/* Mini line chart (thẻ tiền tệ Banking)                              */
/* ------------------------------------------------------------------ */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'mini-line-chart',
  standalone: true,
  imports: [ChartModule],
  host: { class: 'block h-full w-full px-1 cursor-pointer' },
  template: `<p-chart type="line" [data]="chartData()" [options]="chartOptions()" [plugins]="plugins" class="block h-20" />`,
  styles: [':host ::ng-deep p-chart, :host ::ng-deep p-chart canvas { height: 5rem !important; }'],
})
export class MiniLineChart {
  readonly data = input.required<number[]>();
  readonly bgColor = input<string[] | undefined>();
  readonly borderColor = input<string | undefined>();
  readonly tooltipPrefix = input('');

  private readonly theme = useThemeTick();
  private readonly dark = () => this.theme.layout.isDark();

  readonly plugins: Plugin<'line'>[] = [
    {
      id: 'hoverLine',
      afterDatasetsDraw: (chart) => {
        const { ctx, tooltip, chartArea, scales } = chart;
        if (!tooltip || tooltip.getActiveElements().length === 0) return;
        const x = scales['x'].getPixelForValue(tooltip.dataPoints[0].dataIndex);
        const y = scales['y'].getPixelForValue(tooltip.dataPoints[0].parsed.y);
        ctx.save();
        ctx.beginPath();
        ctx.lineWidth = 1.2;
        const g = ctx.createLinearGradient(0, y, 0, chartArea.bottom);
        const border = this.borderColor();
        if (border) {
          g.addColorStop(0, border);
          g.addColorStop(0.9, transparentOf(border));
        } else {
          const c = this.dark() ? cssColor('--p-surface-0') : cssColor('--p-surface-950');
          g.addColorStop(0, c);
          g.addColorStop(1, transparentOf(c));
        }
        ctx.strokeStyle = g;
        ctx.setLineDash([4, 2]);
        ctx.moveTo(x, y + 4);
        ctx.lineTo(x, chartArea.bottom);
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
      },
    },
  ];

  readonly chartData = computed(() => {
    this.theme.tick();
    const dark = this.dark();
    const border = this.borderColor();
    const bg = this.bgColor() ?? [dark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(3, 6, 22, 0.24)', dark ? 'rgba(255, 255, 255, 0)' : 'rgba(3, 6, 22, 0)'];
    return {
      labels: this.data().map((_, i) => i),
      datasets: [
        {
          label: 'Dataset',
          data: this.data(),
          fill: true,
          borderColor: border ?? (dark ? '#FAFAFA' : '#030616'),
          tension: 0.2,
          borderWidth: 1.2,
          pointBorderColor: 'rgba(0, 0, 0, 0)',
          pointBackgroundColor: 'rgba(0, 0, 0, 0)',
          pointHoverBackgroundColor: border ?? (dark ? cssColor('--p-surface-0') : '#030616'),
          pointHoverBorderColor: dark ? '#030616' : '#FFF',
          pointBorderWidth: 0,
          pointStyle: 'circle',
          pointRadius: 4,
          backgroundColor: (ctx: ScriptableContext<'line'>) => gradient(ctx, bg),
        },
      ],
    };
  });

  readonly chartOptions = computed(() => {
    this.theme.tick();
    return {
      interaction: { intersect: false, mode: 'index' },
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: { enabled: false, position: 'nearest', external: smallTooltip(this.tooltipPrefix()) },
        legend: { display: false },
        title: { display: false },
      },
      scales: { x: { display: false, stacked: true }, y: { display: false, min: 0 } },
    };
  });
}

/* ------------------------------------------------------------------ */
/* Multi line chart theo thời gian (Income/Expenditure, Total Visitor) */
/* ------------------------------------------------------------------ */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'multi-line-chart',
  standalone: true,
  imports: [ChartModule],
  host: { class: 'block h-full w-full' },
  template: `<p-chart type="line" [data]="chartData()" [options]="chartOptions()" [plugins]="plugins" class="max-h-80! min-h-72 min-w-[640px] w-full overflow-auto h-full cursor-pointer" />`,
})
export class MultiLineChart {
  readonly series = input.required<TimeSeries2>();
  readonly labels = input<string[]>([]);
  readonly bgColors = input<(string[] | undefined)[]>([]);
  readonly borderColors = input<(string | undefined)[]>([]);
  readonly unit = input<string>('month');
  readonly tooltipPrefix = input('$');

  private readonly theme = useThemeTick();
  private readonly dark = () => this.theme.layout.isDark();

  readonly plugins: Plugin<'line'>[] = [
    {
      id: 'hoverLine',
      beforeDatasetsDraw: (chart) => {
        const { ctx, tooltip, chartArea, scales } = chart;
        if (!tooltip || tooltip.getActiveElements().length === 0) return;
        const x = scales['x'].getPixelForValue((tooltip.dataPoints[0].raw as { x: number }).x);
        ctx.save();
        ctx.beginPath();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = cssColor('--p-surface-500');
        ctx.setLineDash([4, 4]);
        ctx.moveTo(x, 0);
        ctx.lineTo(x, chartArea.bottom + 8);
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
      },
    },
  ];

  private readonly points = computed(() => this.series().t.map((t) => t * HOUR_MS));

  readonly chartData = computed(() => {
    this.theme.tick();
    const dark = this.dark();
    const s0 = cssColor('--p-surface-0');
    const s950 = cssColor('--p-surface-950');
    const xs = this.points();
    return {
      datasets: this.series().v.map((values, d) => {
        const bg = this.bgColors()[d] ?? [dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(3, 6, 22, 0.06)', dark ? 'rgba(255, 255, 255, 0)' : 'rgba(3, 6, 22, 0)'];
        const border = this.borderColors()[d];
        return {
          label: this.labels()[d] ?? 'dataset' + d,
          data: values.map((y, i) => ({ x: xs[i], y })),
          fill: true,
          borderColor: border ?? (dark ? '#FAFAFA' : '#030616'),
          tension: 0.3,
          borderWidth: 1.2,
          pointBorderColor: 'rgba(0, 0, 0, 0)',
          pointBackgroundColor: 'rgba(0, 0, 0, 0)',
          pointHoverBackgroundColor: border ?? (dark ? s0 : s950),
          pointHoverBorderColor: dark ? s950 : s0,
          pointBorderWidth: 12,
          pointStyle: 'circle',
          pointRadius: 4,
          backgroundColor: (ctx: ScriptableContext<'line'>) => gradient(ctx, bg),
        };
      }),
    };
  });

  readonly chartOptions = computed(() => {
    this.theme.tick();
    const dark = this.dark();
    const xs = this.points();
    const prefix = this.tooltipPrefix();
    return {
      interaction: { intersect: false, mode: 'index' },
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: 0 },
      plugins: {
        tooltip: {
          enabled: false,
          position: 'nearest',
          external: ({ chart, tooltip }: { chart: Chart; tooltip: TooltipModel<'line'> }) => {
            const el = tooltipEl(chart, [
              'dark:bg-surface-950', 'bg-surface-0', 'rounded-[8px]', 'overflow-hidden', 'opacity-100', 'border', 'border-surface', 'absolute',
              'transition-all', 'duration-[0.05s]', 'pointer-events-none', 'shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.10)]',
            ]);
            if (tooltip.opacity === 0) {
              el.style.opacity = '0';
              return;
            }
            const xsPx = tooltip.dataPoints.map((p) => p.element.x);
            const cx = xsPx.reduce((a, b) => a + b, 0) / xsPx.length;
            const ysPx = tooltip.dataPoints.map((p) => p.element.y);
            const cy = ysPx.reduce((a, b) => a + b, 0) / ysPx.length;
            if (tooltip.body) {
              el.innerHTML = '';
              const head = document.createElement('div');
              head.classList.add('bg-surface-100', 'dark:bg-surface-900', 'px-3', 'py-2.5', 'border-b', 'border-surface', 'text-left', 'label-xsmall');
              head.appendChild(document.createTextNode(tooltip.title[0]));
              el.appendChild(head);
              const body = document.createElement('div');
              body.classList.add('flex', 'flex-col', 'gap-2', 'px-3', 'py-2', 'min-w-50');
              tooltip.dataPoints.forEach((p) => {
                const row = document.createElement('div');
                row.classList.add('flex', 'items-center', 'gap-2', 'w-full');
                const dot = document.createElement('div');
                dot.classList.add('w-2.5', 'h-2.5', 'rounded-full');
                dot.style.backgroundColor = p.dataset.borderColor as string;
                row.appendChild(dot);
                const label = document.createElement('span');
                label.appendChild(document.createTextNode(p.dataset.label ?? ''));
                label.classList.add('text-base', 'text-surface-950', 'dark:text-surface-0', 'flex-1', 'text-left', 'capitalize');
                row.appendChild(label);
                const value = document.createElement('span');
                value.appendChild(document.createTextNode(prefix + p.formattedValue));
                value.classList.add('text-base', 'text-surface-950', 'dark:text-surface-0', 'text-right');
                row.appendChild(value);
                body.appendChild(row);
              });
              el.appendChild(body);
            }
            const { offsetLeft, offsetTop } = chart.canvas;
            el.style.opacity = '1';
            el.style.font = (tooltip.options.bodyFont as { string?: string }).string ?? '';
            el.style.padding = '0px';
            let left = offsetLeft + cx + 20;
            let top = offsetTop + cy - el.offsetHeight / 2;
            if (left + el.offsetWidth > chart.width) left = offsetLeft + cx - el.offsetWidth - 20;
            if (top < 0) top = 0;
            else if (top + el.offsetHeight > chart.height) top = chart.height - el.offsetHeight;
            el.style.left = left + 'px';
            el.style.top = top + 'px';
          },
        },
        legend: { display: false },
        title: { display: false },
      },
      scales: {
        x: {
          type: 'time',
          time: { unit: this.unit(), tooltipFormat: 'MM/dd/yyyy HH:mm' },
          min: xs[0],
          max: xs[xs.length - 1],
          offset: false,
          grid: { display: true, lineWidth: 1.2, color: dark ? cssColor('--p-surface-800') : cssColor('--p-surface-200') },
          ticks: { color: dark ? cssColor('--p-surface-500') : cssColor('--p-surface-400'), autoSkip: false, maxRotation: 0, source: 'auto' },
          border: { display: false, dash: [4, 4] },
        },
        y: { beginAtZero: true, display: false, min: 0 },
      },
    };
  });
}

/* ------------------------------------------------------------------ */
/* Line chart 1 dataset theo thời gian (thẻ thống kê Marketing)        */
/* ------------------------------------------------------------------ */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'line-chart',
  standalone: true,
  imports: [ChartModule],
  host: { class: 'block w-full cursor-pointer' },
  template: `<p-chart type="line" [data]="chartData()" [options]="chartOptions()" [plugins]="plugins" class="block h-[140px]" />`,
})
export class LineChart {
  readonly series = input.required<TimeSeries>();
  readonly unit = input<string>('month');
  readonly bgColor = input<string[] | undefined>();
  readonly borderColor = input<string | undefined>();
  readonly tooltipPrefix = input('');

  private readonly theme = useThemeTick();
  private readonly dark = () => this.theme.layout.isDark();

  readonly plugins: Plugin<'line'>[] = [
    {
      id: 'hoverLine',
      afterDatasetsDraw: (chart) => {
        const { ctx, tooltip, chartArea, scales } = chart;
        if (!tooltip || tooltip.getActiveElements().length === 0) return;
        const x = scales['x'].getPixelForValue((tooltip.dataPoints[0].raw as { x: number }).x);
        const y = scales['y'].getPixelForValue(tooltip.dataPoints[0].parsed.y);
        ctx.save();
        ctx.beginPath();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = this.borderColor() ?? (this.dark() ? cssColor('--p-surface-0') : cssColor('--p-surface-950'));
        ctx.setLineDash([4, 2]);
        ctx.moveTo(x, y);
        ctx.lineTo(x, chartArea.bottom + 8);
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
      },
    },
  ];

  private readonly points = computed(() => {
    const s = this.series();
    return s.t.map((t, i) => ({ x: t * HOUR_MS, y: s.v[i] }));
  });

  readonly chartData = computed(() => {
    this.theme.tick();
    const dark = this.dark();
    const s0 = cssColor('--p-surface-0');
    const s950 = cssColor('--p-surface-950');
    const border = this.borderColor();
    const bg = this.bgColor() ?? [dark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(3, 6, 22, 0.12)', dark ? 'rgba(255, 255, 255, 0)' : 'rgba(3, 6, 22, 0)'];
    return {
      datasets: [
        {
          label: 'My Dataset',
          data: this.points(),
          fill: true,
          borderColor: border ?? (dark ? '#FAFAFA' : '#030616'),
          tension: 0.3,
          borderWidth: 1.2,
          pointBorderColor: 'rgba(0, 0, 0, 0)',
          pointBackgroundColor: 'rgba(0, 0, 0, 0)',
          pointHoverBackgroundColor: border ?? (dark ? s0 : s950),
          pointHoverBorderColor: dark ? s950 : s0,
          pointBorderWidth: 8,
          pointStyle: 'circle',
          pointRadius: 4,
          backgroundColor: (ctx: ScriptableContext<'line'>) => gradient(ctx, bg),
        },
      ],
    };
  });

  readonly chartOptions = computed(() => {
    this.theme.tick();
    const dark = this.dark();
    const pts = this.points();
    return {
      interaction: { intersect: false, mode: 'index' },
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: 0 },
      plugins: {
        tooltip: { enabled: false, position: 'nearest', external: smallTooltip(this.tooltipPrefix()) },
        legend: { display: false },
        title: { display: false },
      },
      scales: {
        x: {
          type: 'time',
          time: { unit: this.unit(), tooltipFormat: 'MM/dd/yyyy HH:mm' },
          min: pts[0]?.x,
          max: pts[pts.length - 1]?.x,
          offset: false,
          grid: { display: true, lineWidth: 1.2, color: dark ? cssColor('--p-surface-800') : cssColor('--p-surface-200') },
          ticks: { color: dark ? cssColor('--p-surface-500') : cssColor('--p-surface-400'), padding: 2, autoSkip: false, maxRotation: 0, source: 'auto' },
          border: { display: false, dash: [4, 2] },
        },
        y: { beginAtZero: true, display: false, min: 0 },
      },
    };
  });
}

/* ------------------------------------------------------------------ */
/* Gauge (Credit Score)                                               */
/* ------------------------------------------------------------------ */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'gauge-chart',
  standalone: true,
  imports: [ChartModule],
  template: `
    <div class="relative min-h-56 flex items-start justify-center">
      <p-chart type="doughnut" [data]="chartData()" [options]="chartOptions" class="h-auto max-w-full relative z-50 mx-auto cursor-pointer" />
      <div class="absolute h-full top-15 left-1/2 -translate-x-1/2" [style.width.px]="dim().width - 55">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 238 120" fill="none" class="w-full h-auto">
          <path
            d="M235 120C235 88.9697 222.779 59.2103 201.024 37.2685C179.27 15.3268 149.765 3 119 3C88.2349 3 58.7298 15.3267 36.9756 37.2685C15.2214 59.2103 3 88.9697 3 120"
            stroke-width="6"
            stroke-dasharray="0.7 4"
            class="stroke-surface-200 dark:stroke-surface-800"
          />
        </svg>
      </div>
      <div
        class="absolute z-20 top-0 left-1/2 -translate-x-1/2 flex flex-col items-center justify-end transition-all p-5"
        [style.width.px]="dim().width"
        [style.height.px]="dim().height"
      >
        <span class="text-[3.5rem] font-semibold leading-[1.25] text-surface-900 dark:text-surface-0">{{ data()[0] }}</span>
        <span class="text-[1.125rem] leading-[1.75rem] text-surface-500 dark:text-surface-400 -mt-1">{{ labels()[0] }}</span>
      </div>
    </div>
  `,
})
export class GaugeChart {
  readonly data = input<number[]>([80, 20]);
  readonly labels = input<string[]>(['Score', 'Gray Area']);

  private readonly theme = useThemeTick();
  readonly dim = signal({ width: 300, height: 200 });

  readonly chartOptions = { aspectRatio: 1.5, plugins: { legend: { display: false }, tooltip: { enabled: false } } };

  readonly chartData = computed(() => {
    this.theme.tick();
    const dark = this.theme.layout.isDark();
    const gray = dark ? cssColor('--p-surface-800') : cssColor('--p-surface-200');
    return {
      labels: this.labels(),
      datasets: [
        {
          label: '',
          data: this.data(),
          backgroundColor: (ctx: ScriptableContext<'doughnut'>) => {
            const area = ctx.chart.chartArea;
            if (!area) return undefined;
            const { width, height } = area;
            const cur = this.dim();
            if (cur.width !== width || cur.height !== height) queueMicrotask(() => this.dim.set({ width, height }));
            const g = ctx.chart.ctx.createLinearGradient(0, 0, width, 0);
            g.addColorStop(0, 'rgba(220, 38, 38, 1)');
            g.addColorStop(0.5, 'rgba(250, 204, 21, 1)');
            g.addColorStop(1, 'rgba(34, 197, 94, 1)');
            return [g, gray];
          },
          borderWidth: 0,
          borderRadius: 99,
          cutout: '88%',
          circumference: 180,
          rotation: 270,
        },
      ],
    };
  });
}

/* ------------------------------------------------------------------ */
/* Custom meter (MeterGroup + nhãn dưới thanh)                         */
/* ------------------------------------------------------------------ */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'custom-meter',
  standalone: true,
  imports: [MeterGroupModule],
  template: `
    @if (title()) {
      <div class="mb-2 body-xsmall text-left">{{ title() }}</div>
    }
    <p-meter-group [value]="processed()" labelPosition="end" [attr.aria-label]="title()">
      <ng-template #label let-items>
        <div class="flex flex-nowrap">
          @for (m of items; track m.label) {
            <div class="flex flex-col gap-1 min-w-[25%]! w-fit" [style.width.%]="m.value">
              <span class="body-xsmall text-left">{{ m.label }}</span>
              <span class="label-small text-left text-surface-950 dark:text-surface-0">{{ m.title }}</span>
            </div>
          }
        </div>
      </ng-template>
      <ng-template #meter let-m let-cls="class" let-size="size">
        <span [class]="cls + ' rounded-full! min-w-[25%]! w-fit ' + m.colorClass" [style.width]="size"></span>
      </ng-template>
    </p-meter-group>
  `,
})
export class CustomMeter {
  readonly title = input('');
  readonly value = input<MeterItem[]>([]);

  readonly processed = computed(() => {
    const total = this.value().reduce((s, v) => s + v.value, 0);
    return this.value().map((v) => ({ ...v, value: (v.value / total) * 100 }));
  });
}
