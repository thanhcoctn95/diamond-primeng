/** Dữ liệu Marketing Dashboard (1:1 với diamond.primeng.dev/dashboard/marketing). */
import type { NameCell } from './banking.mock';

export type StatUnit = 'day' | 'week' | 'month' | 'year';
export type OverviewUnit = 'week' | 'month' | 'quarter' | 'year';

export interface MarketingStatCard {
  className: string;
  title: string;
  value: string;
  percent: string;
  positive: boolean;
  borderColor?: string;
  bgColor?: string[];
}

export interface OrderHistoryRow {
  id: string;
  date: string;
  name: NameCell;
  templateName: string;
  emailAddress: string;
  process: 'paid' | 'free';
  revenue: string | null;
}

export const STAT_RANGES: { name: string; unit: StatUnit }[] = [
  { name: 'Daily', unit: 'day' },
  { name: 'Weekly', unit: 'week' },
  { name: 'Monthly', unit: 'month' },
  { name: 'Yearly', unit: 'year' },
];

export const MARKETING_STAT_CARDS: MarketingStatCard[] = [
  { className: 'pb-6 xl:pb-0 xl:pr-6', title: 'Sales Revenue', value: '$7,460.47', percent: '64', positive: true },
  {
    className: 'py-6 xl:py-0 xl:px-6',
    title: 'AVG. order value',
    value: '$2,460.34',
    percent: '12',
    positive: false,
    borderColor: 'rgb(190,18,60)',
    bgColor: ['rgba(190,18,60,0.1)', 'rgba(190,18,60,0)'],
  },
  {
    className: 'pt-6 xl:pt-0 xl:pl-6',
    title: 'Total Visitor ',
    value: '27.329',
    percent: '32',
    positive: true,
    borderColor: 'rgb(21,128,61)',
    bgColor: ['rgba(21,128,61,0.1)', 'rgba(21,128,61,0)'],
  },
];

export const OVERVIEW_RANGES: { name: string; unit: OverviewUnit }[] = [
  { name: 'Weekly', unit: 'week' },
  { name: 'Monthly', unit: 'month' },
  { name: 'Quarter', unit: 'quarter' },
  { name: 'Yearly', unit: 'year' },
];

export const SALES_OVERVIEW = {
  title: 'Total Visitor ',
  description: 'Sales trends summary, performance analysis',
  labels: ['Income', 'Expenses'],
  bgColors: [undefined, ['rgba(165,243,252,0.4)', 'rgba(165,243,252,0)']] as (string[] | undefined)[],
  borderColors: [undefined, 'rgb(8,145,178)'] as (string | undefined)[],
};

export const FOLLOWER_RANGES = [
  { name: 'Weekly', code: 'wk' },
  { name: 'Monthly', code: 'mn' },
  { name: 'Yearly', code: 'yr' },
];

export const FOLLOWER_STATS: Record<string, { total: number; percent: number; period: string; followers: number; unfollows: number }> = {
  wk: { total: 273167, percent: 12, period: 'week', followers: 17243, unfollows: 2757 },
  mn: { total: 1185024, percent: 18, period: 'month', followers: 74682, unfollows: 11318 },
  yr: { total: 14208736, percent: 27, period: 'year', followers: 896184, unfollows: 135816 },
};

export const FOLLOWER_BRAND = { name: 'PrimeNG', subtitle: 'UI Library' };

export const ORDER_HISTORY: OrderHistoryRow[] = [
  { id: '#1260', date: 'May 5th, 2024', name: { value: 'Jerome Bell', bgColor: 'lime', capName: 'JB' }, templateName: 'Apollo', emailAddress: 'jeromebell@gmail.com', process: 'paid', revenue: '$59' },
  { id: '#1259', date: 'Mar 17th, 2024', name: { value: 'Annette Black', bgColor: 'indigo', capName: 'AB' }, templateName: 'Verona', emailAddress: 'hi@annetteblack.com', process: 'paid', revenue: '$59' },
  { id: '#1258', date: 'May 24th, 2024', name: { value: 'Onyama Limba', bgColor: 'rose', capName: 'OL' }, templateName: 'Freya', emailAddress: 'hi@onyamalimba.co', process: 'paid', revenue: '$59' },
  { id: '#1257', date: 'Jun 28th, 2024', name: { value: 'Courtney Henry', bgColor: 'violet', capName: 'CH' }, templateName: 'Sakai', emailAddress: 'hi@courtneyhenry.com', process: 'free', revenue: null },
  { id: '#1256', date: 'Jul 21th, 2024', name: { value: 'Dianne Russell', bgColor: 'cyan', capName: 'DR' }, templateName: 'Ultima', emailAddress: 'hi@diannerussell.com', process: 'paid', revenue: '$59' },
  { id: '#1255', date: 'Jul 21th, 2024', name: { value: 'Amy Elsner', bgColor: 'yellow', capName: 'AE' }, templateName: 'Sakai', emailAddress: 'hi@amyelsner.com', process: 'free', revenue: null },
  { id: '#1254', date: 'Jun 28th, 2024', name: { value: 'Arlene McCoy', bgColor: 'blue', capName: 'AM' }, templateName: 'Altantis', emailAddress: 'hi@arlenemccoy.com', process: 'paid', revenue: '$59' },
  { id: '#1298', date: 'Jul 21th, 2024', name: { value: 'Amy Elsner', bgColor: 'yellow', capName: 'AE' }, templateName: 'Sakai', emailAddress: 'hi@amyelsner.com', process: 'free', revenue: null },
  { id: '#1299', date: 'Jun 28th, 2024', name: { value: 'Arlene McCoy', bgColor: 'blue', capName: 'AM' }, templateName: 'Altantis', emailAddress: 'hi@arlenemccoy.com', process: 'paid', revenue: '$59' },
];
