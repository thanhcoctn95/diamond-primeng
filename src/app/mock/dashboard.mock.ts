/** Mock dữ liệu trang Dashboard E-Commerce (1:1 với Diamond). */

export interface MeterColumn {
  label?: string;
  /** Chiều cao cột (% chiều cao rãnh) */
  height: number;
  /** Màu một khối; bỏ trống nếu dùng `segments` */
  color?: string;
  /** Các khối xếp chồng từ dưới lên (% chiều cao của cột) */
  segments?: { color: string; height: number }[];
}

export interface StatCard {
  title: string;
  value: string;
  growth: string;
  columns: MeterColumn[];
}

export interface OrderItem {
  image: string;
  name: string;
  date: string;
  status: 'Pending' | 'Sent';
  code: string;
}

export interface SocialRow {
  name: string;
  logo: string;
  value: string;
  color?: string;
}

export const PERIOD_OPTIONS = [
  { name: 'Hourly', code: 'hourly' },
  { name: 'Daily', code: 'daily' },
  { name: 'Weekly', code: 'weekly' },
  { name: 'Monthly', code: 'monthly' },
  { name: 'Yearly', code: 'yearly' },
];

/** Màu "đen" của thẻ Sales Rate đổi theo sáng/tối. */
export const INK = 'var(--meter-ink)';

const col = (color: string) => (height: number): MeterColumn => ({ height, color });

export const STAT_CARDS: StatCard[] = [
  {
    title: 'Sales Rate',
    value: '$256,137.48',
    growth: '+24%',
    columns: [80, 69.3622, 60.2382, 65.2903, 58.729, 72.0094, 68.6801].map(col(INK)),
  },
  {
    title: 'New Customer',
    value: '17.435',
    growth: '+12%',
    columns: [73.6556, 76.0053, 80, 79.6787, 78.9207, 74.8242, 75.9048].map(col('#a855f7')),
  },
  {
    title: 'AVG. Monthly Order',
    value: '32.048',
    growth: '+40%',
    columns: [29.8663, 55.6219, 25.2397, 70.0338, 80, 68.5614, 59.0341].map(col('#3b82f6')),
  },
];

/** Kỳ của biểu đồ Overview (Diamond: Weekly / Monthly / Quarter / Yearly). */
export const OVERVIEW_PERIODS = [
  { name: 'Weekly', code: 'weekly' },
  { name: 'Monthly', code: 'monthly' },
  { name: 'Quarter', code: 'quarter' },
  { name: 'Yearly', code: 'yearly' },
];

/** PRNG có seed: số liệu mock ổn định giữa các lần render. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Chiều cao cột của thẻ thống kê theo kỳ (Diamond gộp dữ liệu theo đơn vị kỳ, cột cao nhất = 80%).
 * Hourly giữ đúng số liệu chụp từ Diamond; các kỳ khác sinh ổn định theo seed.
 */
export function statColumnsFor(card: StatCard, cardIndex: number, periodIndex: number): MeterColumn[] {
  if (periodIndex === 0) return card.columns;
  const rand = seededRandom(1000 * (cardIndex + 1) + periodIndex);
  const raw = card.columns.map(() => 0.35 + rand() * 0.65);
  const max = Math.max(...raw);
  return card.columns.map((c, i) => ({ ...c, height: +((raw[i] / max) * 80).toFixed(4) }));
}

/** Dữ liệu Overview theo kỳ: Weekly giữ số liệu gốc; kỳ khác gộp tổng 3 kênh theo tháng / quý / năm. */
export function overviewFor(code: string): { labels: string[]; series: number[][] } {
  if (code === 'weekly') return { labels: OVERVIEW.labels, series: OVERVIEW.series };
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let labels: string[];
  let weeksPerBucket: number;
  if (code === 'monthly') {
    labels = Array.from({ length: 12 }, (_, i) => `${months[(10 + i) % 12]} ${i < 2 ? 2022 : 2023}`);
    weeksPerBucket = 4.3;
  } else if (code === 'quarter') {
    labels = ['Q4 2021', 'Q1 2022', 'Q2 2022', 'Q3 2022', 'Q4 2022', 'Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023'];
    weeksPerBucket = 13;
  } else {
    labels = ['2020', '2021', '2022', '2023'];
    weeksPerBucket = 52;
  }
  const rand = seededRandom(code.length * 7919);
  const series = OVERVIEW.series.map(() => labels.map(() => Math.round((55 + rand() * 40) * weeksPerBucket)));
  return { labels, series };
}

export const OVERVIEW = {
  title: 'E-Commerce Overview',
  subtitle: 'Trends summary, performance analysis',
  labels: ['Aug 17, 2023', 'Aug 24, 2023', 'Aug 31, 2023', 'Sep 7, 2023', 'Sep 14, 2023', 'Sep 21, 2023', 'Sep 28, 2023', 'Oct 5, 2023', 'Oct 12, 2023', 'Oct 19, 2023', 'Oct 26, 2023', 'Nov 2, 2023'],
  /** 3 lớp xếp chồng, từ dưới lên */
  series: [
    [62, 82, 82, 71, 83, 62, 76, 80, 94, 85, 80, 79],
    [53, 71, 76, 85, 78, 77, 74, 84, 89, 71, 73, 83],
    [53, 73, 77, 83, 75, 75, 64, 77, 75, 73, 77, 88],
  ],
};

const DAYS = ['Su', 'Mn', 'Tu', 'Wd', 'Th', 'Fr', 'St'];
const PRIMARY = 'var(--p-primary-color)';

const USERS_RAW: [number, number[]][] = [
  [80, [29.8742, 25.0524, 15.7233, 29.3501]],
  [76.5339, [20.9094, 22.9091, 29.3554, 26.8262]],
  [72.1104, [21.1164, 24.45, 28.7528, 25.6808]],
  [64.731, [23.6748, 25.7368, 22.1311, 28.4573]],
  [61.8728, [28.3036, 21.5496, 24.136, 26.0108]],
  [54.9126, [26.0372, 24.1665, 32.8201, 16.9763]],
  [67.2704, [25.0561, 22.4882, 22.7998, 29.6559]],
];

export const SOCIAL_USERS = {
  title: 'Social media users',
  value: '72.742,74',
  growth: '12%',
  columns: USERS_RAW.map(([height, segs], i) => ({
    label: DAYS[i],
    height,
    segments: segs.map((h) => ({ color: PRIMARY, height: h })),
  })) as MeterColumn[],
  rows: [
    { name: 'Facebook', logo: '/demo/images/dashboard/logo-facebook.svg', value: '2841' },
    { name: 'Instagram', logo: '/demo/images/dashboard/logo-instagram.svg', value: '2709' },
    { name: 'X.com', logo: '/demo/images/dashboard/logo-x.svg', value: '2824' },
    { name: 'Reddit', logo: '/demo/images/dashboard/logo-reddit.svg', value: '3013' },
  ] as SocialRow[],
};

const REV_COLORS = ['#0ea5e9', '#eab308', '#a855f7', '#f97316'];
const REVENUE_RAW: [number, number[]][] = [
  [80, [12.9515, 20.3818, 32.4561, 34.2105]],
  [59.1606, [18.1882, 23.2585, 27.352, 31.2013]],
  [66.6804, [24.7524, 25.8461, 27.1151, 22.2864]],
  [64.9467, [23.0508, 30.5614, 28.4322, 17.9555]],
  [63.5982, [23.3449, 28.386, 26.7849, 21.4842]],
  [54.0695, [21.135, 23.0691, 33.2103, 22.5856]],
  [61.3251, [20.5708, 28.0156, 30.385, 21.0285]],
];

export const SOCIAL_REVENUE = {
  title: 'Social media revenue',
  value: '$192.742,74',
  growth: '27%',
  yLabels: ['1.9K', '1.3K', '0.6K', '0'],
  columns: REVENUE_RAW.map(([height, segs], i) => ({
    label: DAYS[i],
    height,
    segments: segs.map((h, j) => ({ color: REV_COLORS[j], height: h })),
  })) as MeterColumn[],
  rows: [
    { name: 'Facebook', logo: '/demo/images/dashboard/logo-facebook.svg', value: '$2216.27', color: REV_COLORS[0] },
    { name: 'Instagram', logo: '/demo/images/dashboard/logo-instagram.svg', value: '$2782.37', color: REV_COLORS[1] },
    { name: 'X.com', logo: '/demo/images/dashboard/logo-x.svg', value: '$3205.40', color: REV_COLORS[2] },
    { name: 'Reddit', logo: '/demo/images/dashboard/logo-reddit.svg', value: '$2691.90', color: REV_COLORS[3] },
  ] as SocialRow[],
};

export const ORDERS: OrderItem[] = [
  { image: '/demo/images/dashboard/order-1.png', name: 'iPhone 15 Pro 1T', date: 'Feb 20, 2024', status: 'Pending', code: '3543867' },
  { image: '/demo/images/dashboard/order-2.png', name: 'iPhone 13 Pro 256GB', date: 'Feb 16, 2024', status: 'Pending', code: '6243789' },
  { image: '/demo/images/dashboard/order-3.png', name: 'Apple Watch 7 41mm', date: 'Feb 11, 2024', status: 'Sent', code: '9763474' },
  { image: '/demo/images/dashboard/order-4.png', name: 'AirPods Pro', date: 'Feb 09, 2024', status: 'Sent', code: '2538268' },
  { image: '/demo/images/dashboard/order-5.png', name: 'Apple Watch 8 44mm', date: 'Feb 08, 2024', status: 'Sent', code: '9572345' },
  { image: '/demo/images/dashboard/order-6.png', name: 'iPhone 13 Pro 128GB', date: 'Feb 07, 2024', status: 'Sent', code: '12471247' },
];
