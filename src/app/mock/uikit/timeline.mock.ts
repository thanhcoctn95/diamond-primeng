/** Mock dữ liệu trang UI Kit / Timeline (1:1 với Diamond). */

export interface TimelineEventMock {
  status: string;
  date: string;
}

export const TIMELINE_EVENTS: TimelineEventMock[] = [
  { status: 'Order Placed', date: 'Oct 15, 2026' },
  { status: 'Payment Confirmed', date: 'Oct 15, 2026' },
  { status: 'Shipped', date: 'Oct 16, 2026' },
  { status: 'Delivered', date: 'Oct 18, 2026' },
];

export interface TimelineRichEvent {
  status: string;
  date: string;
  time: string;
  icon: string;
  /** Lớp Tailwind nền marker */
  color: string;
  initials: string;
  description: string;
  items?: string[];
  tracking?: string;
}

export const TIMELINE_RICH_EVENTS: TimelineRichEvent[] = [
  {
    status: 'Order Placed',
    date: 'Oct 15, 2026',
    time: '10:30 AM',
    icon: 'pi pi-shopping-cart',
    color: 'bg-blue-500',
    initials: 'JD',
    description: 'Your order #12345 has been confirmed and is being prepared for processing.',
    items: ['2x Wireless Headphones', '1x Phone Case', '1x USB-C Cable'],
  },
  {
    status: 'Payment Confirmed',
    date: 'Oct 15, 2026',
    time: '10:32 AM',
    icon: 'pi pi-credit-card',
    color: 'bg-green-500',
    initials: 'SY',
    description: 'Payment of $149.99 was successfully processed via Credit Card ending in 4242.',
  },
  {
    status: 'Shipped',
    date: 'Oct 16, 2026',
    time: '02:15 PM',
    icon: 'pi pi-truck',
    color: 'bg-orange-500',
    initials: 'MK',
    description: 'Package has been handed to the carrier and is on its way.',
    tracking: 'TRK-892374651',
  },
  {
    status: 'Delivered',
    date: 'Oct 18, 2026',
    time: '11:20 AM',
    icon: 'pi pi-check-circle',
    color: 'bg-lime-500',
    initials: 'JD',
    description: 'Package was delivered and signed for at the front door.',
  },
];

export const TIMELINE_TRACK_LABEL = 'Track';

export const TIMELINE_YEARS: string[] = ['2020', '2021', '2022', '2023'];
