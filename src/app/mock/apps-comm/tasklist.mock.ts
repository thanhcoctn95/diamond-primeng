/** Mock trang Apps / Task List (1:1 với Diamond). */

export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export interface TaskMember {
  name: string;
  image: string;
}

export interface TaskItem {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  completed: boolean;
  /** dd.mm.yyyy */
  startDate: string | null;
  /** dd.mm.yyyy */
  endDate: string | null;
  members: TaskMember[];
}

export type TaskFilterKey = 'All Tasks' | 'Pending' | 'In Progress' | 'Completed';

export interface TaskFilterOption {
  key: TaskFilterKey;
  label: string;
  fullLabel: string;
  icon: string;
  countKey: 'all' | 'inbox' | 'inProgress' | 'completed';
}

export const TASK_FILTER_OPTIONS: TaskFilterOption[] = [
  { key: 'All Tasks', label: 'All', fullLabel: 'All Tasks', icon: 'pi pi-list', countKey: 'all' },
  { key: 'Pending', label: 'Pending', fullLabel: 'Pending', icon: 'pi pi-inbox', countKey: 'inbox' },
  { key: 'In Progress', label: 'In Progress', fullLabel: 'In Progress', icon: 'pi pi-clock', countKey: 'inProgress' },
  { key: 'Completed', label: 'Completed', fullLabel: 'Completed', icon: 'pi pi-check-circle', countKey: 'completed' },
];

export const TASK_STATUS_OPTIONS: { label: string; value: TaskStatus }[] = [
  { label: 'Pending', value: 'pending' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Completed', value: 'completed' },
];

const AV = '/demo/images/avatar/';
const AMY: TaskMember = { name: 'Amy Elsner', image: AV + 'amyelsner.png' };
const ANNA: TaskMember = { name: 'Anna Fali', image: AV + 'annafali.png' };
const ASIYA: TaskMember = { name: 'Asiya Javayant', image: AV + 'asiyajavayant.png' };
const BERNARDO: TaskMember = { name: 'Bernardo Dominic', image: AV + 'bernardodominic.png' };

export const TASK_AVAILABLE_MEMBERS: TaskMember[] = [AMY, ANNA, ASIYA, BERNARDO];

export const TASKS: TaskItem[] = [
  { id: 1, title: 'Design a SaaS Platform UI', description: null, status: 'pending', completed: false, startDate: '12.01.2025', endDate: '24.01.2025', members: [AMY, ANNA] },
  { id: 2, title: 'Create an E-Commerce Landing Page', description: null, status: 'pending', completed: false, startDate: '02.01.2025', endDate: '28.01.2025', members: [AMY, ANNA] },
  {
    id: 3,
    title: 'Build an Educational Website UI',
    description: 'A clean, professional and fast information access interface will be designed for an education-oriented website.',
    status: 'pending',
    completed: false,
    startDate: '02.02.2025',
    endDate: '06.02.2025',
    members: [AMY, ANNA, ASIYA, BERNARDO],
  },
  { id: 4, title: 'Develop a Tech Startup Landing Page', description: null, status: 'pending', completed: false, startDate: '12.02.2025', endDate: '27.02.2025', members: [AMY, ANNA] },
  { id: 5, title: 'Design a Healthcare Landing Page', description: null, status: 'pending', completed: false, startDate: '09.02.2025', endDate: '17.02.2025', members: [AMY, ANNA] },
  { id: 6, title: 'Create a Finance Dashboard UI', description: null, status: 'in-progress', completed: false, startDate: '15.02.2025', endDate: '28.03.2025', members: [AMY, ANNA] },
  { id: 7, title: 'Design a Fashion Landing Page', description: null, status: 'in-progress', completed: false, startDate: '12.02.2025', endDate: '19.02.2025', members: [AMY, ANNA] },
  { id: 8, title: 'Develop a Gaming Platform UI', description: null, status: 'completed', completed: true, startDate: '02.02.2025', endDate: '06.02.2025', members: [AMY, ANNA, ASIYA, BERNARDO] },
  { id: 9, title: 'Create a Corporate Website Landing Page', description: null, status: 'completed', completed: true, startDate: '12.02.2025', endDate: '27.02.2025', members: [AMY, ANNA] },
  { id: 10, title: 'Design a Personal Blog Landing Page', description: null, status: 'completed', completed: true, startDate: '12.01.2025', endDate: '24.01.2025', members: [AMY, ANNA] },
];
