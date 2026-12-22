/** Mock trang User Management / List (1:1 với Diamond). */

export interface ManagedUser {
  id: number;
  name: string;
  avatar: string;
  role: string;
  department: string;
  joinDate: string;
  authorizationLevel: string;
  status: 'Active' | 'Deactive';
}

const AV = '/demo/images/avatar/';

export const MANAGED_USERS: ManagedUser[] = [
  {
    id: 1,
    name: 'Brook Simmons',
    avatar: AV + 'avatar-f-3.png',
    role: 'Admin',
    department: 'Sales',
    joinDate: 'Feb 5th, 2025',
    authorizationLevel: 'Full Access',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Dianne Russell',
    avatar: AV + 'avatar-f-5.png',
    role: 'Manager',
    department: 'HR',
    joinDate: 'Feb 24th, 2025',
    authorizationLevel: 'Viewing Only',
    status: 'Deactive',
  },
  {
    id: 3,
    name: 'Amy Elsner',
    avatar: AV + 'amyelsner.png',
    role: 'Admin',
    department: 'Marketing',
    joinDate: 'Feb 24th, 2025',
    authorizationLevel: 'Restricted',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Guy Hawkins',
    avatar: AV + 'avatar-m-2.png',
    role: 'Admin',
    department: 'Marketing',
    joinDate: 'Jan 28th, 2025',
    authorizationLevel: 'Restricted',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Darrell Steward',
    avatar: AV + 'avatar-m-4.png',
    role: 'Employee',
    department: 'Sales',
    joinDate: 'Jan 21th, 2025',
    authorizationLevel: 'Viewing Only',
    status: 'Deactive',
  },
  {
    id: 6,
    name: 'Onyama Limba',
    avatar: AV + 'onyamalimba.png',
    role: 'Manager',
    department: 'HR',
    joinDate: 'Jan 21th, 2025',
    authorizationLevel: 'Full Access',
    status: 'Deactive',
  },
  {
    id: 7,
    name: 'Arlene McCoy',
    avatar: AV + 'avatar-f-7.png',
    role: 'Manager',
    department: 'HR',
    joinDate: 'Jan 21th, 2025',
    authorizationLevel: 'Full Access',
    status: 'Deactive',
  },
  {
    id: 8,
    name: 'Annette Black',
    avatar: AV + 'annafali.png',
    role: 'Employee',
    department: 'Marketing',
    joinDate: 'Jan 28th, 2025',
    authorizationLevel: 'Full Access',
    status: 'Active',
  },
];

export const USER_ROLE_OPTIONS = ['Admin', 'Manager', 'Employee'];
export const USER_DEPARTMENT_OPTIONS = ['Sales', 'HR', 'Marketing'];
export const USER_AUTH_LEVEL_OPTIONS = [
  'Full Access',
  'Viewing Only',
  'Restricted',
];
export const USER_STATUS_OPTIONS = ['Active', 'Deactive'];
export const USER_LIST_ROWS = 8;
/** Avatar mặc định cho user mới tạo không có ảnh. */
export const DEFAULT_USER_AVATAR = AV + 'avatar-m-2.png';
