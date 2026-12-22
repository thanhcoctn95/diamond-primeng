import { _adapters, type TimeUnit } from 'chart.js';

/**
 * Date adapter tối giản cho trục `type: 'time'` của Chart.js (không cần thêm package).
 * Mô phỏng các định dạng mặc định của chartjs-adapter-date-fns mà Diamond dùng
 * (week → "Aug 13, 2023", month → "Dec 2022", year → "2023", day → "Oct 28").
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n: number, l = 2) => String(n).padStart(l, '0');
const MS: Partial<Record<TimeUnit, number>> = { millisecond: 1, second: 1e3, minute: 6e4, hour: 36e5, day: 864e5, week: 6048e5 };

function format(ts: number, fmt: string): string {
  const d = new Date(ts);
  const h = d.getHours();
  const h12 = h % 12 || 12;
  const ampm = h < 12 ? 'AM' : 'PM';
  const tokens: Record<string, () => string> = {
    PP: () => `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,
    yyyy: () => String(d.getFullYear()),
    qqq: () => `Q${Math.floor(d.getMonth() / 3) + 1}`,
    MMM: () => MONTHS[d.getMonth()],
    MM: () => pad(d.getMonth() + 1),
    dd: () => pad(d.getDate()),
    d: () => String(d.getDate()),
    HH: () => pad(h),
    h: () => String(h12),
    mm: () => pad(d.getMinutes()),
    ss: () => pad(d.getSeconds()),
    SSS: () => pad(d.getMilliseconds(), 3),
    aaaa: () => ampm.toLowerCase().split('').join('.') + '.',
    a: () => ampm,
  };
  return fmt.replace(/PP|yyyy|qqq|MMM|MM|dd|d|HH|h|mm|ss|SSS|aaaa|a/g, (t) => tokens[t]());
}

function addMonths(ts: number, amount: number): number {
  const d = new Date(ts);
  const day = d.getDate();
  const end = new Date(d.getTime());
  end.setMonth(d.getMonth() + amount + 1, 0);
  if (day >= end.getDate()) return end.getTime();
  d.setFullYear(end.getFullYear(), end.getMonth(), day);
  return d.getTime();
}

function monthDiff(a: number, b: number): number {
  const da = new Date(a);
  const db = new Date(b);
  let m = (da.getFullYear() - db.getFullYear()) * 12 + (da.getMonth() - db.getMonth());
  const sign = Math.sign(a - b);
  const shifted = addMonths(b, m);
  if (sign > 0 && shifted > a) m -= 1;
  if (sign < 0 && shifted < a) m += 1;
  return m;
}

function startOf(ts: number, unit: TimeUnit | 'isoWeek', weekday = 1): number {
  const d = new Date(ts);
  switch (unit) {
    case 'second':
      d.setMilliseconds(0);
      break;
    case 'minute':
      d.setSeconds(0, 0);
      break;
    case 'hour':
      d.setMinutes(0, 0, 0);
      break;
    case 'day':
      d.setHours(0, 0, 0, 0);
      break;
    case 'week':
    case 'isoWeek': {
      const start = unit === 'week' ? 0 : weekday % 7;
      const diff = (d.getDay() - start + 7) % 7;
      d.setDate(d.getDate() - diff);
      d.setHours(0, 0, 0, 0);
      break;
    }
    case 'month':
      d.setDate(1);
      d.setHours(0, 0, 0, 0);
      break;
    case 'quarter':
      d.setMonth(d.getMonth() - (d.getMonth() % 3), 1);
      d.setHours(0, 0, 0, 0);
      break;
    case 'year':
      d.setMonth(0, 1);
      d.setHours(0, 0, 0, 0);
      break;
  }
  return d.getTime();
}

function add(ts: number, amount: number, unit: TimeUnit): number {
  if (unit === 'month') return addMonths(ts, amount);
  if (unit === 'quarter') return addMonths(ts, amount * 3);
  if (unit === 'year') return addMonths(ts, amount * 12);
  if (unit === 'day' || unit === 'week') {
    const d = new Date(ts);
    d.setDate(d.getDate() + amount * (unit === 'week' ? 7 : 1));
    return d.getTime();
  }
  return ts + amount * (MS[unit] ?? 1);
}

let installed = false;

export function installChartTimeAdapter(): void {
  if (installed) return;
  installed = true;
  _adapters._date.override({
    formats: () => ({
      datetime: 'MMM d, yyyy, h:mm:ss aaaa',
      millisecond: 'h:mm:ss.SSS aaaa',
      second: 'h:mm:ss aaaa',
      minute: 'h:mm aaaa',
      hour: 'ha',
      day: 'MMM d',
      week: 'PP',
      month: 'MMM yyyy',
      quarter: 'qqq - yyyy',
      year: 'yyyy',
    }),
    parse: (value: unknown) => {
      if (value === null || value === undefined) return null;
      const t = value instanceof Date ? value.getTime() : typeof value === 'number' ? value : Date.parse(String(value));
      return isNaN(t) ? null : t;
    },
    format: (ts: number, fmt: string) => format(ts, fmt),
    add: (ts: number, amount: number, unit: TimeUnit) => add(ts, amount, unit),
    diff: (a: number, b: number, unit: TimeUnit) => {
      if (unit === 'month') return monthDiff(a, b);
      if (unit === 'quarter') return Math.trunc(monthDiff(a, b) / 3);
      if (unit === 'year') return Math.trunc(monthDiff(a, b) / 12);
      return Math.trunc((a - b) / (MS[unit] ?? 1));
    },
    startOf: (ts: number, unit: TimeUnit | 'isoWeek', weekday?: number) => startOf(ts, unit, weekday),
    endOf: (ts: number, unit: TimeUnit | 'isoWeek') => {
      const u = unit === 'isoWeek' ? 'week' : unit;
      return add(startOf(ts, unit), 1, u) - 1;
    },
  } as never);
}
