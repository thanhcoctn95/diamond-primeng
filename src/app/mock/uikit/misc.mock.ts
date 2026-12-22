/** Mock dữ liệu trang UI Kit / Misc (1:1 với Diamond). */

type Severity = 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | undefined;

export interface SeverityItem {
  label: string;
  severity?: Severity;
  icon?: string;
}

/** Giá trị ProgressBar thứ hai (tĩnh). */
export const PROGRESS_STATIC_VALUE = 50;

export const BADGES: { value: string; severity?: Severity }[] = [
  { value: '2' },
  { value: '7', severity: 'secondary' },
  { value: '8', severity: 'success' },
  { value: '4', severity: 'info' },
  { value: '12', severity: 'warn' },
  { value: '3', severity: 'danger' },
  { value: '9', severity: 'contrast' },
];

export const OVERLAY_BADGES: { icon: string; value?: string; severity?: Severity }[] = [
  { icon: 'pi pi-bell', value: '2' },
  { icon: 'pi pi-calendar', value: '4', severity: 'danger' },
  { icon: 'pi pi-envelope', severity: 'danger' },
];

export const BADGE_BUTTONS = [
  { label: 'Emails', badge: '8' },
  { label: 'Messages', badge: '8', icon: 'pi pi-users', severity: 'warn' as const },
];

export const BADGE_SIZES: { value: string; size?: 'large' | 'xlarge'; severity?: Severity }[] = [
  { value: '2' },
  { value: '4', size: 'large', severity: 'warn' },
  { value: '6', size: 'xlarge', severity: 'success' },
];

export const AVATAR_GROUP = [
  { image: '/demo/images/avatar/amyelsner.png', name: 'Amy Elsner' },
  { image: '/demo/images/avatar/asiyajavayant.png', name: 'Asiya Javayant' },
  { image: '/demo/images/avatar/onyamalimba.png', name: 'Onyama Limba' },
  { image: '/demo/images/avatar/ionibowcher.png', name: 'Ioni Bowcher' },
  { image: '/demo/images/avatar/xuxuefeng.png', name: 'Xuxue Feng' },
];
export const AVATAR_GROUP_MORE = '+2';

export const AVATAR_LABELS: { label: string; size?: 'large' | 'xlarge'; style?: Record<string, string> }[] = [
  { label: 'P', size: 'xlarge' },
  { label: 'V', size: 'large', style: { 'background-color': '#2196F3', color: '#ffffff' } },
  { label: 'U', style: { 'background-color': '#9c27b0', color: '#ffffff' } },
];

export const AVATAR_BADGE = { label: 'U', value: '4' };

export const AUTOMOBILES: { label: string; value: string }[] = [
  { label: 'Audi', value: '200' },
  { label: 'BMW', value: '350' },
  { label: 'Mercedes-Benz', value: '420' },
  { label: 'Volkswagen', value: '510' },
  { label: 'Toyota', value: '610' },
  { label: 'Honda', value: '280' },
  { label: 'Hyundai', value: '390' },
  { label: 'Kia', value: '260' },
  { label: 'Ford', value: '470' },
  { label: 'Renault', value: '530' },
  { label: 'Peugeot', value: '410' },
  { label: 'Citroen', value: '190' },
  { label: 'Skoda', value: '360' },
  { label: 'Seat', value: '210' },
  { label: 'Opel', value: '440' },
  { label: 'Fiat', value: '620' },
  { label: 'Dacia', value: '380' },
  { label: 'Volvo', value: '140' },
  { label: 'Mazda', value: '120' },
  { label: 'Mitsubishi', value: '110' },
  { label: 'Nissan', value: '330' },
  { label: 'Subaru', value: '60' },
  { label: 'Suzuki', value: '170' },
  { label: 'Jeep', value: '95' },
  { label: 'Land Rover', value: '80' },
  { label: 'Porsche', value: '75' },
  { label: 'Ferrari', value: '12' },
  { label: 'Lamborghini', value: '9' },
  { label: 'Bentley', value: '15' },
  { label: 'Rolls-Royce', value: '6' },
  { label: 'Mini', value: '130' },
  { label: 'Tesla', value: '220' },
  { label: 'BYD', value: '55' },
  { label: 'Chery', value: '160' },
  { label: 'MG', value: '145' },
  { label: 'DS Automobiles', value: '40' },
  { label: 'Alfa Romeo', value: '50' },
  { label: 'Lancia', value: '8' },
  { label: 'Cadillac', value: '22' },
  { label: 'Chevrolet', value: '105' },
  { label: 'Dodge', value: '18' },
  { label: 'GMC', value: '14' },
  { label: 'Infiniti', value: '11' },
  { label: 'Acura', value: '7' },
  { label: 'Genesis', value: '35' },
  { label: 'Geely', value: '27' },
  { label: 'Proton', value: '19' },
  { label: 'Togg', value: '65' },
  { label: 'Rivian', value: '4' },
  { label: 'Lucid', value: '3' },
];

export const SCROLLTOP_TEXT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi. Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec.';

export const METER_GROUP = [
  { label: 'Apps', value: 16, color: 'var(--p-violet-500)', icon: 'pi pi-table' },
  { label: 'Messages', value: 8, color: 'var(--p-emerald-500)', icon: 'pi pi-inbox' },
  { label: 'Media', value: 24, color: 'var(--p-amber-500)', icon: 'pi pi-image' },
  { label: 'System', value: 10, color: 'var(--p-blue-500)', icon: 'pi pi-cog' },
];

const SEVERITIES: { label: string; severity?: Severity; icon: string }[] = [
  { label: 'Primary', icon: 'pi pi-user' },
  { label: 'Secondary', severity: 'secondary', icon: 'pi pi-tag' },
  { label: 'Success', severity: 'success', icon: 'pi pi-check' },
  { label: 'Info', severity: 'info', icon: 'pi pi-info-circle' },
  { label: 'Warn', severity: 'warn', icon: 'pi pi-exclamation-triangle' },
  { label: 'Danger', severity: 'danger', icon: 'pi pi-times' },
  { label: 'Contrast', severity: 'contrast', icon: 'pi pi-moon' },
];
export const TAGS = SEVERITIES;

export interface ChipMock {
  label: string;
  icon?: string;
  image?: string;
  removable?: boolean;
}

export const CHIP_GROUPS: { title: string; chips: ChipMock[] }[] = [
  {
    title: 'Basic',
    chips: [{ label: 'Action' }, { label: 'Comedy' }, { label: 'Mystery' }, { label: 'Thriller', removable: true }],
  },
  {
    title: 'Icon',
    chips: [
      { label: 'Apple', icon: 'pi pi-apple' },
      { label: 'Facebook', icon: 'pi pi-facebook' },
      { label: 'Google', icon: 'pi pi-google' },
      { label: 'Microsoft', icon: 'pi pi-microsoft', removable: true },
    ],
  },
  {
    title: 'Image',
    chips: [
      { label: 'Amy Elsner', image: '/demo/images/avatar/amyelsner.png' },
      { label: 'Asiya Javayant', image: '/demo/images/avatar/asiyajavayant.png' },
      { label: 'Xuxue Feng', image: '/demo/images/avatar/xuxuefeng.png', removable: true },
    ],
  },
];

export const INPLACE_PROFILE = {
  title: 'Profile',
  subtitle: 'Update your profile settings.',
  fields: [
    { key: 'name', label: 'Name', display: 'John Doe', placeholder: 'Enter name', type: 'text' },
    { key: 'email', label: 'Email', display: 'john.doe@example.com', placeholder: 'Enter email', type: 'text' },
    { key: 'password', label: 'Password', display: '********', placeholder: 'Enter password', type: 'password' },
  ],
};
