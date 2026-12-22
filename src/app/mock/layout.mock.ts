/** Mock dữ liệu cho khung layout (1:1 với Diamond): topbar, thông báo, menu tài khoản, panel bên phải. */

export interface MockNotification {
  id: number;
  name: string;
  image: string;
  text: string;
  time: string;
  /** Chấm xanh = chưa đọc */
  unread: boolean;
}

export type NotificationTab = 'inbox' | 'general' | 'archived';

export interface MockActivity {
  title: string;
  icon: string;
  color: string;
  /** Câu mô tả, phần trong `strong` được in đậm */
  before: string;
  strong: string;
  after: string;
}

export const MOCK_PROFILE_IMAGE = '/layout/images/profile.jpg';

export const MOCK_PROFILE_MENU = [
  { label: 'Profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Calendar', icon: 'pi pi-calendar' },
  { label: 'Inbox', icon: 'pi pi-inbox' },
  { label: 'Log out', icon: 'pi pi-power-off', logout: true },
];

const MICHAEL_SUPPORT: MockNotification = {
  id: 1,
  name: 'Michael Lee',
  image: '/demo/images/avatar/avatar-square-m-2.jpg',
  text: 'You have a new message from the support team regarding your recent inquiry.',
  time: '1 hour ago',
  unread: true,
};
const ALICE_REPORT: MockNotification = {
  id: 2,
  name: 'Alice Johnson',
  image: '/demo/images/avatar/avatar-square-f-1.jpg',
  text: 'Your report has been successfully submitted and is under review.',
  time: '10 minutes ago',
  unread: true,
};
const EMILY_DEADLINE: MockNotification = {
  id: 3,
  name: 'Emily Davis',
  image: '/demo/images/avatar/avatar-square-f-2.jpg',
  text: 'The project deadline has been updated to September 30th. Please check the details.',
  time: 'Yesterday at 4:35 PM',
  unread: false,
};

export const MOCK_NOTIFICATIONS: Record<NotificationTab, MockNotification[]> = {
  inbox: [MICHAEL_SUPPORT, ALICE_REPORT, EMILY_DEADLINE],
  general: [{ ...MICHAEL_SUPPORT, id: 11 }, { ...ALICE_REPORT, id: 12 }, { ...EMILY_DEADLINE, id: 13 }],
  archived: [
    {
      id: 21,
      name: 'Alice Johnson',
      image: '/demo/images/avatar/avatar-square-f-1.jpg',
      text: 'Reminder: Your subscription is about to expire in 3 days. Renew now to avoid interruption.',
      time: '30 minutes ago',
      unread: true,
    },
    {
      id: 22,
      name: 'Michael Lee',
      image: '/demo/images/avatar/avatar-square-m-2.jpg',
      text: 'The server maintenance has been completed successfully. No further downtime is expected.',
      time: 'Yesterday at 2:15 PM',
      unread: false,
    },
  ],
};

export const MOCK_NOTIFICATION_TABS: { key: NotificationTab; label: string }[] = [
  { key: 'inbox', label: 'Inbox' },
  { key: 'general', label: 'General' },
  { key: 'archived', label: 'Archived' },
];

export const MOCK_ACTIVITIES: MockActivity[] = [
  { title: 'New Sale', icon: 'pi pi-dollar', color: 'text-blue-600', before: 'Richard Jones has purchased a blue t-shirt for ', strong: '$79', after: '' },
  { title: 'Withdrawal Initiated', icon: 'pi pi-download', color: 'text-orange-600', before: 'Your request for withdrawal of ', strong: '$2500', after: ' has been initiated.' },
  { title: 'Question Received', icon: 'pi pi-question-circle', color: 'text-violet-600', before: 'Jane Davis has posted a ', strong: 'new question', after: ' about your product.' },
  { title: 'Comment Received', icon: 'pi pi-comment', color: 'text-blue-600', before: 'Claire Smith has upvoted your store along with a ', strong: 'comment.', after: '' },
];

export const MOCK_WITHDRAW_CARDS = [
  { label: '*****24', value: { id: 1, name: '*****24', code: 'A1' } },
  { label: '*****75', value: { id: 2, name: '*****75', code: 'A2' } },
];

export const MOCK_SHIPMENT = {
  title: 'Shipment Tracking',
  description: 'Track your ongoing shipments to customers.',
  image: '/layout/images/sidebar-right/staticmap.png',
};
