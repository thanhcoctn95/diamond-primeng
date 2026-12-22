/** Mock dữ liệu trang Apps / Files — 1:1 với Diamond. */

export interface FileComment {
  id: number;
  author: string;
  content: string;
  time: string;
}

export interface FileDocument {
  id: number;
  fileName: string;
  type: string;
  fileSize: string;
  size: string;
  uploadDate: string;
  editDate: string;
  owner: string;
  icon: string;
  comments: FileComment[];
}

export interface FileActivity {
  id: number;
  fileName: string;
  icon: string;
  description: string;
  author: string;
  time: string;
  /** class Tailwind cho chấm + viền */
  dot: string;
}

export interface FileStorageItem {
  type: string;
  count: number;
  color: string;
  shadow: string;
}

export interface FilePinned {
  id: number;
  name: string;
  type: string;
  size: string;
  icon: string;
}

/** Người dùng hiện tại (bình luận mới, "Uploaded by Me", chủ sở hữu mặc định) */
export const FILES_CURRENT_USER = 'Robert Fox';

export const FILES_FILTERS = ['All Files', 'Recently Uploaded', 'Large Files', 'Uploaded by Me'] as const;
export type FilesFilter = (typeof FILES_FILTERS)[number];

/** Ngưỡng "Large Files" (MB) */
export const FILES_LARGE_THRESHOLD_MB = 20;
export const FILES_ROWS = 5;

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.';

export const FILES_ACTIVITY: FileActivity[] = [
  { id: 1, fileName: 'Diamond.pdf', icon: 'pi-file-pdf', description: LOREM, author: 'Olivia Martinez', time: 'Today, 08:00 PM', dot: 'bg-primary-500 ring-primary-500' },
  { id: 2, fileName: 'Genesis.png', icon: 'pi-image', description: LOREM, author: 'Jessica Davis', time: 'Yesterday, 11:42 PM', dot: 'bg-green-500 ring-green-500' },
  { id: 3, fileName: 'Avalon.esp', icon: 'pi-file', description: LOREM, author: 'Robert Fox', time: 'Dec 11, 2025', dot: 'bg-cyan-500 ring-cyan-500' },
  { id: 4, fileName: 'Poseidon.zip', icon: 'pi-file-o', description: LOREM, author: 'Emily Johnson', time: 'Dec 10, 2025', dot: 'bg-yellow-500 ring-yellow-500' },
  {
    id: 5,
    fileName: 'Portfolio.pdf',
    icon: 'pi-file-pdf',
    description: 'Latest updates to the client portfolio with new design mockups and specifications.',
    author: 'Sarah Wilson',
    time: 'Dec 9, 2025',
    dot: 'bg-purple-500 ring-purple-500',
  },
  {
    id: 6,
    fileName: 'Database.sql',
    icon: 'pi-database',
    description: 'Database schema updates and new table structures for the project.',
    author: 'Benjamin Taylor',
    time: 'Dec 8, 2025',
    dot: 'bg-red-500 ring-red-500',
  },
];

export const FILES_STORAGE: FileStorageItem[] = [
  { type: 'PNG', count: 12762, color: 'bg-green-500', shadow: 'rgba(34,197,94,0.16)' },
  { type: 'CSS', count: 10824, color: 'bg-orange-500', shadow: 'rgba(249,115,22,0.16)' },
  { type: 'PDF', count: 8824, color: 'bg-primary-500', shadow: 'rgba(59,130,246,0.16)' },
  { type: 'DOCX', count: 7145, color: 'bg-violet-500', shadow: 'rgba(139,92,246,0.16)' },
  { type: 'EPS', count: 6802, color: 'bg-cyan-500', shadow: 'rgba(6,182,212,0.16)' },
  { type: 'ZIP', count: 5829, color: 'bg-yellow-500', shadow: 'rgba(234,179,8,0.16)' },
  { type: 'XLS', count: 5240, color: 'bg-rose-500', shadow: 'rgba(244,63,94,0.16)' },
];

export const FILES_PINNED: FilePinned[] = [
  { id: 1, name: 'Genesis', type: 'DOCX', size: '17.4 MB', icon: 'pi-file-word' },
  { id: 2, name: 'Avalon', type: 'XLS', size: '24 MB', icon: 'pi-file-excel' },
  { id: 3, name: 'Poseidon', type: 'EPS', size: '11.4 MB', icon: 'pi-image' },
  { id: 4, name: 'PrimeBlocks', type: 'ZIP', size: '32 MB', icon: 'pi-file-o' },
  { id: 5, name: 'PrimeOne', type: 'CSS', size: '23 MB', icon: 'pi-code' },
  { id: 6, name: 'Diamond', type: 'PDF', size: '24 MB', icon: 'pi-file-pdf' },
];

export const FILES_DOCUMENTS: FileDocument[] = [
  {
    id: 1, fileName: 'Diamond', type: 'PDF', fileSize: '24 MB', size: '-', uploadDate: 'Jan 11, 2025', editDate: 'Jan 22, 2025', owner: 'Robert Fox', icon: 'pi-file-pdf',
    comments: [
      { id: 1, author: 'Olivia Martinez', content: LOREM, time: 'Today, 08:00 PM' },
      { id: 2, author: 'Jessica Davis', content: 'Great work on this document! The formatting looks perfect.', time: 'Yesterday, 10:30 AM' },
    ],
  },
  {
    id: 2, fileName: 'Genesis', type: 'DOCX', fileSize: '17.4 MB', size: '-', uploadDate: 'Jan 7, 2025', editDate: 'Jan 14, 2025', owner: 'Emily Johnson', icon: 'pi-file-word',
    comments: [{ id: 1, author: 'Robert Fox', content: 'Please review the final draft before publishing.', time: 'Today, 02:15 PM' }],
  },
  { id: 3, fileName: 'Mountain', type: 'PNG', fileSize: '8.3 MB', size: '2880x1440', uploadDate: 'Jan 2, 2025', editDate: 'Jan 14, 2025', owner: 'David Smith', icon: 'pi-image', comments: [] },
  {
    id: 4, fileName: 'Avalon', type: 'XLS', fileSize: '21 MB', size: '-', uploadDate: 'Jan 1, 2025', editDate: 'Jan 12, 2025', owner: 'Jessica Davis', icon: 'pi-file-excel',
    comments: [{ id: 1, author: 'Benjamin Taylor', content: 'The calculations look accurate. Ready for client presentation.', time: 'Jan 12, 2025' }],
  },
  { id: 5, fileName: 'Poseidon', type: 'EPS', fileSize: '11.4 MB', size: '-', uploadDate: 'Jan 2, 2025', editDate: 'Jan 11, 2025', owner: 'Robert Fox', icon: 'pi-image', comments: [] },
  { id: 6, fileName: 'PrimeBlocks', type: 'ZIP', fileSize: '32 MB', size: '-', uploadDate: 'Jan 2, 2025', editDate: 'Jan 16, 2025', owner: 'James Anderson', icon: 'pi-file-o', comments: [] },
  { id: 7, fileName: 'PrimeOne', type: 'CSS', fileSize: '23.3 MB', size: '-', uploadDate: 'Feb 27, 2025', editDate: 'Feb 28, 2025', owner: 'Benjamin Taylor', icon: 'pi-code', comments: [] },
  { id: 8, fileName: 'Portfolio', type: 'PDF', fileSize: '15.2 MB', size: '-', uploadDate: 'Dec 28, 2024', editDate: 'Jan 5, 2025', owner: 'Robert Fox', icon: 'pi-file-pdf', comments: [] },
  { id: 9, fileName: 'Presentation', type: 'PPTX', fileSize: '45.7 MB', size: '-', uploadDate: 'Jan 15, 2025', editDate: 'Jan 20, 2025', owner: 'Sarah Wilson', icon: 'pi-file', comments: [] },
  { id: 10, fileName: 'Spreadsheet', type: 'XLS', fileSize: '6.8 MB', size: '-', uploadDate: 'Jan 18, 2025', editDate: 'Jan 25, 2025', owner: 'Robert Fox', icon: 'pi-file-excel', comments: [] },
  { id: 11, fileName: 'Logo', type: 'SVG', fileSize: '2.1 MB', size: '1024x1024', uploadDate: 'Jan 22, 2025', editDate: 'Jan 24, 2025', owner: 'Alex Brown', icon: 'pi-image', comments: [] },
  { id: 12, fileName: 'Database', type: 'SQL', fileSize: '128 MB', size: '-', uploadDate: 'Jan 5, 2025', editDate: 'Jan 26, 2025', owner: 'Robert Fox', icon: 'pi-database', comments: [] },
  { id: 13, fileName: 'Report', type: 'DOCX', fileSize: '3.2 MB', size: '-', uploadDate: 'Jan 28, 2025', editDate: 'Jan 29, 2025', owner: 'Lisa Chen', icon: 'pi-file-word', comments: [] },
];

export type TagSeverity = 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | undefined;

/** Màu tag theo loại file */
export const FILES_TYPE_SEVERITY: Record<string, TagSeverity> = {
  PDF: 'info',
  DOCX: 'secondary',
  PNG: 'success',
  XLS: 'warn',
  EPS: undefined,
  ZIP: 'warn',
  CSS: 'info',
  PPTX: 'secondary',
  SVG: 'success',
  SQL: 'contrast',
};

/** Icon theo loại file */
export const FILES_TYPE_ICON: Record<string, string> = {
  PDF: 'pi-file-pdf',
  DOCX: 'pi-file-word',
  PNG: 'pi-image',
  JPG: 'pi-image',
  SVG: 'pi-image',
  XLS: 'pi-file-excel',
  EPS: 'pi-image',
  ZIP: 'pi-file-o',
  CSS: 'pi-code',
  PPTX: 'pi-file',
  SQL: 'pi-database',
};

export const FILES_FEED_MENU = [
  { label: 'Open', icon: 'pi pi-external-link' },
  { label: 'Share', icon: 'pi pi-share-alt' },
  { label: 'Download', icon: 'pi pi-download' },
  { label: 'Delete', icon: 'pi pi-trash' },
];

export const FILES_PINNED_MENU = [
  { label: 'Open', icon: 'pi pi-external-link' },
  { label: 'Unpin', icon: 'pi pi-times' },
  { label: 'Share', icon: 'pi pi-share-alt' },
  { label: 'Delete', icon: 'pi pi-trash' },
];

export const FILES_TEXT = {
  title: 'Overview',
  addNew: 'Add New',
  activity: 'Activity Feed',
  storage: 'Storage',
  totalFiles: 'Total Files',
  pinned: 'Pinned',
  documents: 'Documents',
  pageReport: 'Shows {first} to {last} of {totalRecords} results',
  uploadTitle: 'Click to upload file',
  uploadSubtitle: 'Select a file to upload',
  commentPlaceholder: 'Write your comment here...',
  deleteHeader: 'Delete Document',
  deleteMessage: (name: string) => `Are you sure you want to delete "${name}"? This action cannot be undone.`,
  trashHeader: 'Move to Trash',
  trashMessage: (name: string) => `Are you sure you want to move "${name}" to trash? This action cannot be undone.`,
};
