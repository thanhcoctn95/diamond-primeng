/** Dữ liệu Banking Dashboard (1:1 với diamond.primeng.dev/dashboard/banking). */

export interface CurrencyCard {
  title: string;
  cardNumber: string;
  value: string;
  percent: string;
  data: number[];
  /** Màu đường (rgb); không có → đen/trắng theo theme */
  borderColor?: string;
  /** Gradient nền [trên, dưới]; không có → xám theo theme */
  bgColor?: string[];
}

export interface MeterItem {
  label: string;
  title: string;
  value: number;
  colorClass: string;
}

export interface NameCell {
  value: string;
  /** Tên bảng màu PrimeNG (lime, indigo…) → avatar nền -100, chữ -950 */
  bgColor: string;
  capName: string;
}

export interface Transaction {
  id: string;
  name: NameCell;
  date: string;
  amount: string;
  account: string;
}

export interface MonthOption {
  name: string;
  code: string;
}

export const CURRENCY_CARDS: CurrencyCard[] = [
  { title: 'USD', cardNumber: '**** **** 8234', value: '$12.030,23', percent: '64', data: [12030, 26045, 14560, 24075, 18789, 12000, 17012, 19023, 10245] },
  {
    title: 'GBP',
    cardNumber: '**** **** 8288',
    value: '£27.789,56',
    percent: '32',
    borderColor: 'rgb(234, 88, 12)',
    bgColor: ['rgba(234,88,12,0.3)', 'rgba(234,88,12,0)'],
    data: [22000, 29000, 18000, 6000, 29000, 12000, 30000, 24000, 31000],
  },
  {
    title: 'EUR',
    cardNumber: '**** **** 9284',
    value: '€17.864,12',
    percent: '24',
    borderColor: 'rgb(37, 99, 235)',
    bgColor: ['rgba(37,99,235,0.3)', 'rgba(37,99,235,0)'],
    data: [8000, 20000, 10000, 17000, 16001, 5001, 21000, 19000, 17500],
  },
  {
    title: 'TRY',
    cardNumber: '**** **** 2534',
    value: '₺142.847,23',
    percent: '17',
    borderColor: 'rgb(124, 58, 237)',
    bgColor: ['rgba(124,58,237,0.3)', 'rgba(124,58,237,0)'],
    data: [10000, 14000, 25000, 12500, 15500, 28000, 12000, 14500, 29500],
  },
];

export const INCOME_EXPENDITURE = {
  title: 'Income and Expenditure',
  labels: ['Income', 'Expenditure'],
  bgColors: [undefined, ['rgba(165,243,252,0.4)', 'rgba(165,243,252,0)']] as (string[] | undefined)[],
  borderColors: [undefined, 'rgb(8,145,178)'] as (string | undefined)[],
  options: [
    { name: 'Weekly', value: 'week' },
    { name: 'Monthly', value: 'month' },
    { name: 'Yearly', value: 'year' },
  ] as { name: string; value: 'week' | 'month' | 'year' }[],
};

export const MONTHS: MonthOption[] = [
  { name: 'January', code: 'Jan' },
  { name: 'February', code: 'Feb' },
  { name: 'March', code: 'Mar' },
  { name: 'April', code: 'Apr' },
  { name: 'May', code: 'May' },
  { name: 'June', code: 'Jun' },
  { name: 'July', code: 'Jul' },
  { name: 'August', code: 'Aug' },
  { name: 'September', code: 'Sep' },
  { name: 'October', code: 'Oct' },
  { name: 'November', code: 'Nov' },
  { name: 'December', code: 'Dec' },
];

/** Hạn mức chi tiêu tháng = 10.000 */
export const SPENDING_LIMIT = 10000;

export const SPENDINGS: Record<string, { spent: number; food: number; clothing: number; other: number }> = {
  Jan: { spent: 7243, food: 3243, clothing: 2111, other: 2485 },
  Feb: { spent: 6518, food: 2874, clothing: 1689, other: 1955 },
  Mar: { spent: 8127, food: 3518, clothing: 2246, other: 2363 },
  Apr: { spent: 5934, food: 2689, clothing: 1478, other: 1767 },
  May: { spent: 7685, food: 3362, clothing: 2027, other: 2296 },
  Jun: { spent: 8842, food: 3721, clothing: 2594, other: 2527 },
  Jul: { spent: 9315, food: 3984, clothing: 2763, other: 2568 },
  Aug: { spent: 8476, food: 3607, clothing: 2318, other: 2551 },
  Sep: { spent: 6893, food: 3015, clothing: 1874, other: 2004 },
  Oct: { spent: 7568, food: 3289, clothing: 2163, other: 2116 },
  Nov: { spent: 8264, food: 3446, clothing: 2389, other: 2429 },
  Dec: { spent: 9587, food: 4012, clothing: 3125, other: 2450 },
};

export const CREDIT_SCORE = {
  data: [850, 200],
  labels: ['Credit Score', 'Gray Area'],
  loan: [
    { label: 'Loan Amount', value: '$40.000' },
    { label: 'Interest Rate', value: '1.2%', badge: true },
    { label: 'Number of installments', value: '24' },
    { label: 'Amount to be repaid', value: '$44.000' },
  ],
};

export const TRANSACTIONS: Transaction[] = [
  { id: '1', name: { value: 'Jerome Bell', bgColor: 'lime', capName: 'JB' }, date: 'May 5th, 2024', amount: '+£12.875,98', account: '**** **** 8288' },
  { id: '2', name: { value: 'Annette Black', bgColor: 'indigo', capName: 'AB' }, date: 'Mar 17th, 2024', amount: '+€7.245,44', account: '**** **** 9284' },
  { id: '3', name: { value: 'Onyama Limba', bgColor: 'rose', capName: 'OL' }, date: 'May 24th, 2024', amount: '-₺76.276,90', account: '**** **** 2534' },
  { id: '4', name: { value: 'Courtney Henry', bgColor: 'violet', capName: 'CH' }, date: 'Jun 28th, 2024', amount: '-£2.875,98', account: '**** **** 8288' },
  { id: '5', name: { value: 'Dianne Russell', bgColor: 'cyan', capName: 'DR' }, date: 'Jul 21th, 2024', amount: '+$12.423,04', account: '**** **** 8234' },
  { id: '6', name: { value: 'Amy Elsner', bgColor: 'yellow', capName: 'AE' }, date: 'Jul 21th, 2024', amount: '+€17.876,24', account: '**** **** 9284' },
  { id: '7', name: { value: 'Arlene McCoy', bgColor: 'blue', capName: 'AM' }, date: 'Jun 28th, 2024', amount: '-$12.423,04', account: '**** **** 8234' },
  { id: '8', name: { value: 'Amy Elsner', bgColor: 'yellow', capName: 'AE' }, date: 'Jul 21th, 2024', amount: '+€17.876,24', account: '**** **** 9284' },
  { id: '9', name: { value: 'Arlene McCoy', bgColor: 'blue', capName: 'AM' }, date: 'Jun 28th, 2024', amount: '-$12.423,04', account: '**** **** 8234' },
];
