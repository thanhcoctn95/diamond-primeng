/** Mock trang User Management / Create (1:1 với Diamond). */

export interface CreateStep {
  label: string;
  shortLabel: string;
  icon: string;
  path: string;
  breadcrumb: string;
}

export const CREATE_STEPS: CreateStep[] = [
  {
    label: 'Basic Information',
    shortLabel: 'Basic',
    icon: 'pi pi-user',
    path: 'basic-information',
    breadcrumb: 'Basic Information',
  },
  {
    label: 'Business Information',
    shortLabel: 'Business',
    icon: 'pi pi-briefcase',
    path: 'business-information',
    breadcrumb: 'Business Information',
  },
  {
    label: 'Location Information',
    shortLabel: 'Location',
    icon: 'pi pi-map-marker',
    path: 'location-information',
    breadcrumb: 'Location Information',
  },
  {
    label: 'Authorization and Access',
    shortLabel: 'Access',
    icon: 'pi pi-key',
    path: 'authorization',
    breadcrumb: 'Authorization',
  },
  {
    label: 'Account Status',
    shortLabel: 'Status',
    icon: 'pi pi-shield',
    path: 'account-status',
    breadcrumb: 'Account Status',
  },
];

export interface UserFormState {
  profilePhotoUrl: string | null;
  name: string;
  email: string;
  phone: string;
  biography: string;
  department: string[];
  position: string;
  employed: boolean;
  hybridWork: boolean;
  officeLocation: string;
  salaryRange: number[];
  country: string | null;
  city: string;
  region: string;
  authorizationLevel: string;
  authorizations: string[];
  userManagement: boolean;
  salesManagement: boolean;
  financeDisplay: boolean;
  status: string;
  sendInvitation: boolean;
  notes: string;
}

export const USER_FORM_DEFAULT: UserFormState = {
  profilePhotoUrl: null,
  name: '',
  email: '',
  phone: '',
  biography: '',
  department: [],
  position: 'Admin',
  employed: false,
  hybridWork: false,
  officeLocation: '',
  salaryRange: [5000, 15000],
  country: null,
  city: '',
  region: '',
  authorizationLevel: 'member',
  authorizations: [],
  userManagement: false,
  salesManagement: false,
  financeDisplay: false,
  status: 'active',
  sendInvitation: false,
  notes: '',
};

export const CREATE_DEPARTMENT_OPTIONS = [
  { name: 'Sales', code: 'sales' },
  { name: 'HR', code: 'hr' },
  { name: 'Marketing', code: 'marketing' },
  { name: 'Engineering', code: 'engineering' },
  { name: 'Finance', code: 'finance' },
];

export const CREATE_POSITION_OPTIONS = ['Admin', 'Manager', 'Employee'];

export const SALARY_RANGE = { min: 0, max: 50000, step: 1000 };

export const CREATE_COUNTRY_OPTIONS = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'China',
  'India',
  'Brazil',
];

export const AUTHORIZATION_LEVELS = [
  { label: 'Full Access', value: 'Full Access', id: 'full-access' },
  {
    label: 'Restricted Access',
    value: 'Restricted Access',
    id: 'restricted-access',
  },
  { label: 'Viewing Only', value: 'Viewing Only', id: 'viewing-only' },
];

export const AUTHORIZATION_OPTIONS = [
  'Download Reports',
  'Export Data',
  'Edit Users',
  'Access Custom Reports',
  'Use API',
];

export const ACCESS_TOGGLES = [
  {
    key: 'userManagement',
    title: 'User Management',
    description: 'Enable or disable user management access',
  },
  {
    key: 'salesManagement',
    title: 'Sales Management',
    description: 'Enable or disable sales management access',
  },
  {
    key: 'financeDisplay',
    title: 'Finance Display',
    description: 'Enable or disable finance information visibility',
  },
] as const;
