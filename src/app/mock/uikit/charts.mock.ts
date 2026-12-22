/** Mock dữ liệu trang UI Kit / Charts (1:1 với Diamond). Màu là tên CSS variable của theme. */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

export interface ChartSeriesMock {
  label: string;
  data: number[];
  /** CSS variable của màu (vd. --p-primary-500) */
  color: string;
}

export const LINE_CHART = {
  labels: MONTHS,
  series: [
    { label: 'First Dataset', data: [65, 59, 80, 81, 56, 55, 40], color: '--p-primary-500' },
    { label: 'Second Dataset', data: [28, 48, 40, 19, 86, 27, 90], color: '--p-primary-200' },
  ] as ChartSeriesMock[],
};

export const BAR_CHART = {
  labels: MONTHS,
  series: [
    { label: 'My First dataset', data: [65, 59, 80, 81, 56, 55, 40], color: '--p-primary-500' },
    { label: 'My Second dataset', data: [28, 48, 40, 19, 86, 27, 90], color: '--p-primary-200' },
  ] as ChartSeriesMock[],
};

/** Dùng chung cho Pie và Doughnut. */
export const PIE_CHART = {
  labels: ['A', 'B', 'C'],
  data: [540, 325, 702],
  colors: ['--p-indigo-500', '--p-purple-500', '--p-teal-500'],
  hoverColors: ['--p-indigo-400', '--p-purple-400', '--p-teal-400'],
};

export const POLAR_CHART = {
  label: 'My dataset',
  labels: ['Indigo', 'Purple', 'Teal', 'Orange'],
  data: [11, 16, 7, 3],
  colors: ['--p-indigo-500', '--p-purple-500', '--p-teal-500', '--p-orange-500'],
};

export const RADAR_CHART = {
  labels: ['Eating', 'Drinking', 'Sleeping', 'Designing', 'Coding', 'Cycling', 'Running'],
  series: [
    { label: 'My First dataset', data: [65, 59, 90, 81, 56, 55, 40], color: '--p-indigo-400' },
    { label: 'My Second dataset', data: [28, 48, 40, 19, 96, 27, 100], color: '--p-purple-400' },
  ] as ChartSeriesMock[],
};
