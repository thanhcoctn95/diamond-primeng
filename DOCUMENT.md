# HRM Mono Frontend - System Documentation

## Mục lục

1. [Tổng quan kiến trúc](#1-tổng-quan-kiến-trúc)
2. [Tech Stack](#2-tech-stack)
3. [Cấu trúc dự án](#3-cấu-trúc-dự-án)
4. [Shared Components (Common)](#4-shared-components-common)
5. [Core Services](#5-core-services)
6. [Business Modules (5 Menus)](#6-business-modules-5-menus)
7. [Authentication & Authorization](#7-authentication--authorization)
8. [Data Models & Interfaces](#8-data-models--interfaces)
9. [Routing Configuration](#9-routing-configuration)
10. [Hướng dẫn Migration từ hệ thống cũ](#10-hướng-dẫn-migration-từ-hệ-thống-cũ)
11. [Build & Run](#11-build--run)

---

## 1. Tổng quan kiến trúc

### 1.1 Mục tiêu

Tách frontend từ hệ thống microservice cũ (`admin-ui/`) sang dự án mới (`hrm-mono-frontend/`) chỉ giữ lại:
- **Shared components** (27 components common)
- **5 business modules**: Chi nhánh, Nhân viên, Phòng ban, Chức vụ, Vai trò
- **Core services**: Auth, HTTP client, Notification, Dialog
- **Layout**: Sidebar, Menu, Header

### 1.2 Kiến trúc Frontend

```
┌────────────────────────────────────────────────────────────┐
│                    HRM Mono Frontend                        │
│                   (Angular 20 Standalone)                   │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    Layout Layer                       │  │
│  │  ┌────────┐ ┌──────────┐ ┌────────┐ ┌───────────┐  │  │
│  │  │ Header │ │ Sidebar  │ │  Menu  │ │  Content  │  │  │
│  │  └────────┘ └──────────┘ └────────┘ └───────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   Shared Layer                        │  │
│  │                                                       │  │
│  │  Form Components:                                     │  │
│  │  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ │  │
│  │  │  Input  │ │ Dropdown │ │DatePicker│ │Checkbox │ │  │
│  │  └─────────┘ └──────────┘ └──────────┘ └─────────┘ │  │
│  │  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ │  │
│  │  │  Radio  │ │  Toggle  │ │FileUpload│ │TreeSelect│ │  │
│  │  └─────────┘ └──────────┘ └──────────┘ └─────────┘ │  │
│  │                                                       │  │
│  │  Display Components:                                  │  │
│  │  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ │  │
│  │  │  Table  │ │  Dialog  │ │  Panel   │ │  Button │ │  │
│  │  └─────────┘ └──────────┘ └──────────┘ └─────────┘ │  │
│  │  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ │  │
│  │  │  Tabs   │ │   Tree   │ │ ImgView  │ │  Toast  │ │  │
│  │  └─────────┘ └──────────┘ └──────────┘ └─────────┘ │  │
│  │                                                       │  │
│  │  Layout Components:                                   │  │
│  │  ┌───────────────┐ ┌─────────────┐ ┌──────────────┐ │  │
│  │  │ListDetailLayout│ │ TableFilter │ │  CommonDialog│ │  │
│  │  └───────────────┘ └─────────────┘ └──────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  Business Layer                       │  │
│  │  ┌─────────┐ ┌──────────┐ ┌──────────────────────┐  │  │
│  │  │Branches │ │Employees │ │    Departments       │  │  │
│  │  └─────────┘ └──────────┘ └──────────────────────┘  │  │
│  │  ┌─────────┐ ┌──────────┐                           │  │
│  │  │Positions│ │  Roles   │                           │  │
│  │  └─────────┘ └──────────┘                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  Service Layer                        │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐            │  │
│  │  │  Auth    │ │AxiosClient│ │Notification│           │  │
│  │  └──────────┘ └──────────┘ └──────────┘            │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐            │  │
│  │  │ Branch   │ │Employee  │ │Department│            │  │
│  │  └──────────┘ └──────────┘ └──────────┘            │  │
│  │  ┌──────────┐ ┌──────────┐                          │  │
│  │  │ Position │ │  Role    │                          │  │
│  │  └──────────┘ └──────────┘                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│                    ↓ HTTP (axios)                           │
│              http://localhost:8080/api/v1                   │
└────────────────────────────────────────────────────────────┘
```

### 1.3 So sánh cũ vs mới

| Tiêu chí | Cũ (admin-ui) | Mới (hrm-mono-frontend) |
|-----------|---------------|-------------------------|
| API Base URL | `http://localhost:8000` (gateway) | `http://localhost:8080` (mono app) |
| Modules | 12+ pages (branches, employees, departments, positions, roles, work-shifts, attendance, zones, megabox, audit-logs, dashboard...) | 5 pages (branches, employees, departments, positions, roles) |
| Services | 19 business services | 6 services (auth + 5 business) |
| Shared Components | 27 components | 27 components (giữ nguyên) |

---

## 2. Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Angular | 20 |
| Language | TypeScript | 5.8.3 |
| UI Library | PrimeNG | 20 |
| CSS Framework | Tailwind CSS | 4.1.11 |
| HTTP Client | Axios | 1.11.0 |
| Reactive | RxJS | 7.8.2 |
| Icons | PrimeIcons | 7.0.0 |
| Theme | @primeuix/themes | 1.2.1 |
| State | Angular Signals | Built-in |

### Dependencies (package.json)

```json
{
  "dependencies": {
    "@angular/core": "^20",
    "@angular/common": "^20",
    "@angular/forms": "^20",
    "@angular/router": "^20",
    "@angular/animations": "^20",
    "primeng": "^20",
    "@primeuix/themes": "^1.2.1",
    "primeicons": "^7.0.0",
    "tailwindcss": "^4.1.11",
    "tailwindcss-primeui": "^0.6.1",
    "axios": "^1.11.0",
    "rxjs": "~7.8.2"
  }
}
```

---

## 3. Cấu trúc dự án

```
hrm-mono-frontend/
├── package.json
├── angular.json
├── tsconfig.json
├── tailwind.config.js
│
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.scss                          # Global styles
│   │
│   ├── environments/
│   │   ├── environment.ts                   # Dev config
│   │   └── environment.prod.ts              # Prod config
│   │
│   └── app/
│       ├── app.component.ts                 # Root component
│       ├── app.routes.ts                    # Root routing
│       │
│       ├── layout/                          # Layout components
│       │   ├── layout.component.ts          # Main layout wrapper
│       │   ├── sidebar/
│       │   │   └── sidebar.component.ts     # Sidebar navigation
│       │   ├── header/
│       │   │   └── header.component.ts      # Top header bar
│       │   └── menu/
│       │       └── menu.component.ts        # Menu items
│       │
│       ├── shared/                          # === SHARED/COMMON ===
│       │   ├── components/                  # 27 reusable components
│       │   │   ├── custom-input/
│       │   │   │   ├── custom-input.component.ts
│       │   │   │   ├── custom-input.component.html
│       │   │   │   └── custom-input.component.scss
│       │   │   ├── custom-date/
│       │   │   ├── custom-dropdown/
│       │   │   ├── custom-number-input/
│       │   │   ├── custom-checkbox/
│       │   │   ├── custom-radio-group/
│       │   │   ├── custom-toggle-switch/
│       │   │   ├── custom-file-upload/
│       │   │   ├── custom-tree-select/
│       │   │   ├── custom-table/
│       │   │   ├── custom-dialog/
│       │   │   ├── custom-panel/
│       │   │   ├── custom-button/
│       │   │   ├── custom-tabs/
│       │   │   ├── custom-tree/
│       │   │   ├── image-preview/
│       │   │   ├── image-viewer/
│       │   │   ├── multi-image-upload/
│       │   │   ├── avatar-upload/
│       │   │   ├── list-detail-layout/
│       │   │   ├── table-filter/
│       │   │   ├── message-error-custom/
│       │   │   ├── notification-toast/
│       │   │   ├── common-dialog/
│       │   │   ├── common-tabs/
│       │   │   └── view-dialog/
│       │   │
│       │   ├── services/
│       │   │   ├── notification.service.ts  # Toast notifications
│       │   │   └── common-dialog.service.ts # Confirm dialogs
│       │   │
│       │   ├── http/
│       │   │   └── axios-client.ts          # Axios + interceptors
│       │   │
│       │   ├── models/
│       │   │   └── api-response.model.ts    # ApiResponse, PageResponse
│       │   │
│       │   ├── utils/
│       │   │   ├── date.utils.ts            # Date formatting
│       │   │   ├── url.utils.ts             # URL helpers
│       │   │   └── validators.ts            # Custom validators
│       │   │
│       │   └── base.component.ts            # Base class for components
│       │
│       ├── services/                        # === BUSINESS SERVICES ===
│       │   ├── auth.service.ts
│       │   ├── branch.service.ts
│       │   ├── employee.service.ts
│       │   ├── department.service.ts
│       │   ├── position.service.ts
│       │   └── role.service.ts
│       │
│       ├── models/                          # === DATA MODELS ===
│       │   ├── branch.ts
│       │   ├── employee.ts
│       │   ├── department.ts
│       │   ├── position.ts
│       │   ├── role.ts
│       │   └── auth.ts
│       │
│       ├── guards/                          # === ROUTE GUARDS ===
│       │   └── auth.guard.ts
│       │
│       ├── config/
│       │   └── auth.config.ts               # Auth constants
│       │
│       └── pages/                           # === BUSINESS PAGES ===
│           ├── pages.routes.ts              # Feature routing
│           │
│           ├── branches/
│           │   ├── branches.component.ts
│           │   ├── branches.component.html
│           │   └── branches.component.scss
│           │
│           ├── employees/
│           │   ├── employees.component.ts
│           │   ├── employees.component.html
│           │   └── employees.component.scss
│           │
│           ├── departments/
│           │   ├── departments.component.ts
│           │   ├── departments.component.html
│           │   └── departments.component.scss
│           │
│           ├── positions/
│           │   ├── positions.component.ts
│           │   ├── positions.component.html
│           │   └── positions.component.scss
│           │
│           └── roles/
│               ├── roles.component.ts
│               ├── roles.component.html
│               └── roles.component.scss
```

---

## 4. Shared Components (Common)

### 4.1 Tổng quan 27 Components

#### Form Components (9)

| # | Component | Selector | Mô tả | Key Inputs |
|---|-----------|----------|--------|------------|
| 1 | **CustomInput** | `app-custom-input` | Text input wrapper | `label`, `required`, `placeholder`, `disabled`, `type`, `ngModel` |
| 2 | **CustomDate** | `app-custom-date` | Date picker (PrimeNG Calendar) | `label`, `format`, `showIcon`, `placeholder`, `ngModel` |
| 3 | **CustomDropdown** | `app-custom-dropdown` | Select dropdown | `options`, `optionLabel`, `optionValue`, `multiple`, `filter`, `ngModel` |
| 4 | **CustomNumberInput** | `app-custom-number-input` | Numeric input | `min`, `max`, `step`, `label`, `ngModel` |
| 5 | **CustomCheckbox** | `app-custom-checkbox` | Checkbox | `binary`, `label`, `ngModel` |
| 6 | **CustomRadioGroup** | `app-custom-radio-group` | Radio button group | `options`, `label`, `ngModel` |
| 7 | **CustomToggleSwitch** | `app-custom-toggle-switch` | Toggle switch | `title`, `ngModel` |
| 8 | **CustomFileUpload** | `app-custom-file-upload` | File upload | `accept`, `maxSize`, `showPreview` |
| 9 | **CustomTreeSelect** | `app-custom-tree-select` | Tree node selector | `options`, `selectionMode`, `ngModel` |

#### Display Components (10)

| # | Component | Selector | Mô tả | Key Features |
|---|-----------|----------|--------|-------------|
| 10 | **CustomTable** | `app-custom-table` | Data table | Lazy loading, sorting, selection, pagination, global filter |
| 11 | **CustomDialog** | `app-custom-dialog` | Modal dialog | Save/cancel buttons, width config, loading state |
| 12 | **CustomPanel** | `app-custom-panel` | Collapsible panel | Header, toggleable, custom content |
| 13 | **CustomButton** | `app-custom-button` | Styled button | Loading state, icon, severity, size |
| 14 | **CustomTabs** | `app-custom-tabs` | Tabbed interface | Dynamic tabs, lazy loading |
| 15 | **CustomTree** | `app-custom-tree` | Tree view | Selectable, expandable, drag-drop |
| 16 | **ImagePreview** | `app-image-preview` | Image thumbnail | Auto URL resolution, fallback |
| 17 | **ImageViewer** | `app-image-viewer` | Full-screen viewer | Zoom, pan, rotate |
| 18 | **MultiImageUpload** | `app-multi-image-upload` | Multiple image upload | Preview, validation |
| 19 | **AvatarUpload** | `app-avatar-upload` | Avatar with crop | Circular crop, preview |

#### Layout & Utility Components (8)

| # | Component | Selector | Mô tả | Key Features |
|---|-----------|----------|--------|-------------|
| 20 | **ListDetailLayout** | `app-list-detail-layout` | Two-column layout | Responsive, configurable column widths |
| 21 | **TableFilter** | `app-table-filter` | Dynamic filter panel | Auto-search, debounce, filter controls |
| 22 | **MessageErrorCustom** | `app-message-error` | Error message | Form validation display |
| 23 | **NotificationToast** | `app-notification-toast` | Toast notifications | Success, error, warn, info |
| 24 | **CommonDialog** | `app-common-dialog` | Confirmation dialog | Configurable title, message, buttons |
| 25 | **CommonTabs** | `app-common-tabs` | Shared tab variant | Alternative tab implementation |
| 26 | **ViewDialog** | `app-view-dialog` | Read-only dialog | View-only mode for data display |
| 27 | **NumberInput** | `app-number-input` | Number variant | Specialized number formatting |

### 4.2 Chi tiết Components quan trọng

#### 4.2.1 CustomInput

```typescript
@Component({
  selector: 'app-custom-input',
  standalone: true,
  imports: [CommonModule, FormsModule, InputTextModule],
  template: `
    <div class="flex flex-col gap-2">
      <label *ngIf="label" class="text-sm font-semibold text-gray-700">
        {{ label }}
        <span *ngIf="required" class="text-red-500">*</span>
      </label>
      <input
        pInputText
        [type]="type"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [(ngModel)]="ngModel"
        (ngModelChange)="ngModelChange.emit($event)"
        class="w-full"
      />
    </div>
  `
})
export class CustomInputComponent {
  @Input() label = '';
  @Input() required = false;
  @Input() placeholder = '';
  @Input() disabled = false;
  @Input() type = 'text';
  @Input() ngModel: string | number = '';
  @Output() ngModelChange = new EventEmitter<string | number>();
}
```

#### 4.2.2 CustomTable (Component quan trọng nhất)

```typescript
@Component({
  selector: 'app-custom-table',
  standalone: true,
  imports: [CommonModule, TableModule, PaginatorModule, ...],
})
export class CustomTableComponent {
  // === Data ===
  @Input() value: any[] = [];              // Dữ liệu hiển thị
  @Input() columns: ColumnConfig[] = [];   // Cấu hình cột
  @Input() totalRecords = 0;              // Tổng số records (server-side)
  @Input() loading = false;

  // === Pagination ===
  @Input() paginator = true;
  @Input() rows = 10;
  @Input() rowsPerPageOptions = [10, 50, 100];

  // === Selection ===
  @Input() selectionMode: 'single' | 'multiple' | null = null;
  @Input() selection: any;
  @Output() selectionChange = new EventEmitter<any>();

  // === Sorting ===
  @Input() sortField = '';
  @Input() sortOrder = 1;

  // === Lazy Loading (server-side) ===
  @Input() lazy = false;
  @Output() lazyLoad = new EventEmitter<any>();

  // === Global Filter ===
  @Input() globalFilterFields: string[] = [];

  // === Actions ===
  @ContentChild('actions') actionsTemplate: TemplateRef<any>;

  // === Custom Cell Templates ===
  @ContentChild('body') bodyTemplate: TemplateRef<any>;
}

// Column Configuration Interface
interface ColumnConfig {
  field: string;
  header: string;
  type: 'text' | 'date' | 'tag' | 'image' | 'template';
  sortable?: boolean;
  style?: { [key: string]: string };

  // For type='tag'
  tagValue?: (value: any) => string;
  tagSeverity?: (value: any) => string;

  // For type='image'
  imageSrc?: (row: any) => string;

  // For type='date'
  dateFormat?: string;
}
```

**Sử dụng trong component:**

```typescript
// Ví dụ: branches.component.ts
cols = [
  { field: 'code', header: 'Mã chi nhánh', type: 'text', sortable: true },
  { field: 'name', header: 'Tên chi nhánh', type: 'text', sortable: true },
  { field: 'address', header: 'Địa chỉ', type: 'text' },
  {
    field: 'status',
    header: 'Trạng thái',
    type: 'tag',
    tagValue: (v: string) => v === 'ACTIVE' ? 'Hoạt động' : 'Ngừng',
    tagSeverity: (v: string) => v === 'ACTIVE' ? 'success' : 'danger'
  },
  { field: 'createdAt', header: 'Ngày tạo', type: 'date' }
];
```

**Template:**

```html
<app-custom-table
  [value]="filteredBranches()"
  [columns]="cols"
  [loading]="loading()"
  [paginator]="true"
  [rows]="10"
  [globalFilterFields]="['code', 'name', 'address']"
>
  <ng-template #actions let-row>
    <app-custom-button icon="pi pi-pencil" (onClick)="edit(row)" />
    <app-custom-button icon="pi pi-trash" severity="danger" (onClick)="delete(row)" />
  </ng-template>
</app-custom-table>
```

#### 4.2.3 CustomDialog

```typescript
@Component({
  selector: 'app-custom-dialog',
  standalone: true,
})
export class CustomDialogComponent {
  @Input() header = '';
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Input() width = '500px';
  @Input() loading = false;
  @Input() showFooter = true;
  @Input() saveLabel = 'Lưu';
  @Input() cancelLabel = 'Hủy';

  @Output() onSave = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();
  @Output() onHide = new EventEmitter<void>();
}
```

**Sử dụng:**

```html
<app-custom-dialog
  header="Thêm chi nhánh"
  [(visible)]="dialogVisible"
  [loading]="saving()"
  (onSave)="save()"
  width="600px"
>
  <app-custom-input label="Mã chi nhánh" [(ngModel)]="form.code" [required]="true" />
  <app-custom-input label="Tên chi nhánh" [(ngModel)]="form.name" [required]="true" />
  <app-custom-input label="Địa chỉ" [(ngModel)]="form.address" />
</app-custom-dialog>
```

#### 4.2.4 ListDetailLayout

```typescript
@Component({
  selector: 'app-list-detail-layout',
  standalone: true,
  template: `
    <div class="grid grid-cols-12 gap-4">
      <div [class]="'col-span-' + leftCols()">
        <ng-content select="[slot=left]"></ng-content>
      </div>
      <div [class]="'col-span-' + rightCols()">
        <ng-content select="[slot=right]"></ng-content>
      </div>
    </div>
  `
})
export class ListDetailLayoutComponent {
  @Input() leftCols = signal(3);     // Default: 25% width
  @Input() rightCols = signal(9);    // Default: 75% width
}
```

#### 4.2.5 TableFilter

```typescript
@Component({
  selector: 'app-table-filter',
  standalone: true,
})
export class TableFilterComponent {
  @Input() filters: FilterConfig[] = [];
  @Input() autoSearch = true;
  @Input() autoSearchDebounce = 500;  // ms

  @Output() onSearch = new EventEmitter<FilterValues>();
  @Output() onReset = new EventEmitter<void>();
}

interface FilterConfig {
  field: string;
  label: string;
  type: 'text' | 'dropdown' | 'date' | 'dateRange' | 'multiSelect';
  options?: { label: string; value: any }[];
  placeholder?: string;
  defaultValue?: any;
}
```

#### 4.2.6 CustomTree

```typescript
@Component({
  selector: 'app-custom-tree',
  standalone: true,
})
export class CustomTreeComponent {
  @Input() value: TreeNode[] = [];
  @Input() selectionMode: 'single' | 'checkbox' | null = 'single';
  @Input() selection: TreeNode | TreeNode[] | null = null;
  @Output() selectionChange = new EventEmitter<any>();
  @Output() onNodeSelect = new EventEmitter<any>();
  @Output() onNodeUnselect = new EventEmitter<any>();
  @Input() filter = false;
  @Input() filterPlaceholder = 'Tìm kiếm...';
}

interface TreeNode {
  label: string;
  data?: any;
  icon?: string;
  expandedIcon?: string;
  collapsedIcon?: string;
  children?: TreeNode[];
  leaf?: boolean;
  expanded?: boolean;
  type?: string;
  parent?: TreeNode;
  selectable?: boolean;
  styleClass?: string;
}
```

---

## 5. Core Services

### 5.1 Auth Service

**File:** `services/auth.service.ts`

```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {

  // === Observable cho permissions (dùng trong guards, components) ===
  readonly permissions$ = new BehaviorSubject<string[]>(this.getStoredPermissions());

  // === Authentication ===

  /**
   * Đăng nhập
   * POST /api/v1/auth/login
   * 1. Gửi username/password
   * 2. Lưu accessToken, refreshToken vào localStorage
   * 3. Gọi fetchMe() để lấy permissions
   * 4. Navigate tới dashboard
   */
  login(username: string, password: string): Observable<ApiResponse<LoginResponse>>;

  /**
   * Đăng xuất
   * 1. Gọi POST /api/v1/auth/logout
   * 2. Xoá tokens khỏi localStorage
   * 3. Navigate tới login page
   */
  logout(): void;

  /**
   * Lấy thông tin user hiện tại + permissions
   * GET /api/v1/auth/me
   * Lưu permissions vào localStorage + cập nhật permissions$
   */
  fetchMe(): Promise<void>;

  // === Token Management ===

  getAccessToken(): string | null;
  getRefreshToken(): string | null;
  isTokenExpired(): boolean;

  /**
   * Lấy token hợp lệ (auto-refresh nếu sắp hết hạn)
   * Buffer: 60 giây trước khi hết hạn → tự refresh
   */
  getValidToken(): Observable<string>;

  // === User Info ===

  getUserInfo(): {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    name: string;
  } | null;

  getCurrentUserFromServer(): Observable<ApiResponse<UserDto>>;

  // === Profile ===

  updateProfile(request: UpdateProfileRequest): Observable<ApiResponse<UserResponse>>;
  changePassword(request: ChangePasswordRequest): Observable<ApiResponse<void>>;

  // === Helpers ===

  private getStoredPermissions(): string[];
  private refreshToken(): Observable<ApiResponse<TokenResponse>>;
}
```

### 5.2 Axios HTTP Client

**File:** `shared/http/axios-client.ts`

```typescript
import axios, { AxiosInstance } from 'axios';
import { environment } from '../../../environments/environment';

// === Axios Instance ===
const axiosClient: AxiosInstance = axios.create({
  baseURL: `${environment.apiBaseUrl}/api/v1`,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  },
  withCredentials: false
});

// === Request Interceptor ===
// Tự động gắn Authorization header cho mọi request (trừ login/refresh)
axiosClient.interceptors.request.use((config) => {
  const isAuthEndpoint = config.url?.includes('/auth/login')
    || config.url?.includes('/auth/refresh');

  if (!isAuthEndpoint) {
    const token = localStorage.getItem('access_token');
    if (token && token !== 'null' && token !== 'undefined' && token.length > 10) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return config;
});

// === Response Interceptor ===
// Auto-refresh token khi nhận 401/403
let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if ((error.response?.status === 401 || error.response?.status === 403)
        && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue request, chờ refresh xong
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers['Authorization'] = `Bearer ${token}`;
          return axiosClient(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(
          `${environment.apiBaseUrl}/api/v1/auth/refresh`,
          { refreshToken }
        );
        const newToken = response.data.data.accessToken;
        localStorage.setItem('access_token', newToken);

        // Process queued requests
        failedQueue.forEach(({ resolve }) => resolve(newToken));
        failedQueue = [];

        originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
        return axiosClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed → logout
        failedQueue.forEach(({ reject }) => reject(refreshError));
        failedQueue = [];
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
```

### 5.3 Notification Service

```typescript
@Injectable({ providedIn: 'root' })
export class NotificationService {

  // Sử dụng PrimeNG MessageService
  success(detail: string, summary = 'Thành công', life = 3000): void;
  error(detail: string, summary = 'Lỗi', life = 5000): void;
  warn(detail: string, summary = 'Cảnh báo', life = 4000): void;
  info(detail: string, summary = 'Thông tin', life = 3000): void;
  clear(key?: string): void;
}

// Sử dụng:
this.notificationService.success('Tạo chi nhánh thành công');
this.notificationService.error('Không thể xóa phòng ban: Còn nhân viên');
```

### 5.4 Common Dialog Service

```typescript
@Injectable({ providedIn: 'root' })
export class CommonDialogService {

  /**
   * Hiện dialog xác nhận xoá
   * @returns Promise<boolean> - true nếu user confirm
   */
  confirmDelete(options: {
    title: string;        // e.g., "Xác nhận xoá chi nhánh"
    message: string;      // e.g., "Bạn có chắc chắn muốn xoá chi nhánh Hà Nội?"
    confirmLabel?: string; // Default: "Xoá"
    cancelLabel?: string;  // Default: "Hủy"
  }): Promise<boolean>;
}

// Sử dụng:
const confirmed = await this.commonDialogService.confirmDelete({
  title: 'Xác nhận xoá nhân viên',
  message: `Bạn có chắc chắn muốn xoá ${employee.lastName} ${employee.firstName}?`
});
if (confirmed) {
  this.employeeService.delete(employee.id).subscribe(...);
}
```

### 5.5 Base Component

```typescript
export abstract class BaseComponent {

  /**
   * Cấu hình PrimeNG sang tiếng Việt
   * Gọi trong ngOnInit() của mọi component
   */
  protected configurePrimeNgVi(): void;

  /**
   * Format date cho API (LocalDate format)
   * "2026-04-09"
   */
  protected formatLocalDateForApi(date: Date): string;

  /**
   * Format date hiển thị
   * "09/04/2026 10:30"
   */
  protected formatDateTimeShort(date: Date): string;

  /**
   * Xử lý lỗi API chung
   * Parse error response → hiện notification
   */
  protected handleApiErrorCommon(
    error: any,
    form?: FormGroup,
    notification?: NotificationService,
    fallbackMessage?: string
  ): void;

  /**
   * Apply server validation errors vào FormGroup
   */
  public applyServerValidationErrors(form: FormGroup, errorBody: any): void;

  /**
   * Lấy server error message cho 1 field
   */
  public getServerError(form: FormGroup, controlName: string): string | null;
}
```

---

## 6. Business Modules (5 Menus)

### 6.1 Chi nhánh (Branches)

**Files:**
- `pages/branches/branches.component.ts`
- `pages/branches/branches.component.html`
- `services/branch.service.ts`
- `models/branch.ts`

#### Component State (Signals)

```typescript
@Component({ ... })
export class BranchesComponent extends BaseComponent {
  // Data
  branches = signal<BranchResponse[]>([]);
  filteredBranches = signal<BranchResponse[]>([]);

  // UI State
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);
  dialogVisible = false;
  isEditMode = false;

  // Form
  form: CreateBranchRequest | UpdateBranchRequest = {
    code: '', name: '', address: ''
  };
  selectedBranch: BranchResponse | null = null;

  // Filter
  searchText = '';
  filterStatus = 'ACTIVE';

  // Table columns
  cols: ColumnConfig[] = [
    { field: 'code', header: 'Mã chi nhánh', type: 'text', sortable: true },
    { field: 'name', header: 'Tên chi nhánh', type: 'text', sortable: true },
    { field: 'address', header: 'Địa chỉ', type: 'text' },
    {
      field: 'status', header: 'Trạng thái', type: 'tag',
      tagValue: (v) => v === 'ACTIVE' ? 'Hoạt động' : 'Ngừng hoạt động',
      tagSeverity: (v) => v === 'ACTIVE' ? 'success' : 'danger'
    },
    { field: 'createdAt', header: 'Ngày tạo', type: 'date' }
  ];
}
```

#### Service Methods

```typescript
@Injectable({ providedIn: 'root' })
export class BranchService {
  private baseUrl = '/branches';

  create(request: CreateBranchRequest): Observable<ApiResponse<BranchResponse>> {
    return new Observable(observer => {
      axiosClient.post(this.baseUrl, request)
        .then(res => { observer.next(res.data); observer.complete(); })
        .catch(err => observer.error(err));
    });
  }

  getAll(): Observable<ApiResponse<BranchResponse[]>> { ... }
  getById(id: string): Observable<ApiResponse<BranchResponse>> { ... }
  update(id: string, request: UpdateBranchRequest): Observable<ApiResponse<BranchResponse>> { ... }
  delete(id: string): Observable<ApiResponse<void>> { ... }
}
```

#### UI Layout

```html
<app-list-detail-layout [leftCols]="3" [rightCols]="9">
  <!-- LEFT: Filter Panel -->
  <div slot="left">
    <app-custom-panel header="Bộ lọc">
      <app-custom-input
        label="Tìm kiếm"
        placeholder="Mã, tên, địa chỉ..."
        [(ngModel)]="searchText"
        (ngModelChange)="filterTable()"
      />
      <app-custom-dropdown
        label="Trạng thái"
        [options]="statusOptions"
        [(ngModel)]="filterStatus"
        (ngModelChange)="filterTable()"
      />
    </app-custom-panel>
  </div>

  <!-- RIGHT: Data Table -->
  <div slot="right">
    <div class="flex justify-between mb-4">
      <h2>Danh sách chi nhánh</h2>
      <app-custom-button label="Thêm mới" icon="pi pi-plus" (onClick)="openCreate()" />
    </div>

    <app-custom-table
      [value]="filteredBranches()"
      [columns]="cols"
      [loading]="loading()"
    >
      <ng-template #actions let-row>
        <app-custom-button icon="pi pi-pencil" (onClick)="edit(row)" />
        <app-custom-toggle-switch
          [(ngModel)]="row.status"
          (ngModelChange)="toggleStatus(row)"
        />
        <app-custom-button icon="pi pi-trash" severity="danger" (onClick)="confirmDelete(row)" />
      </ng-template>
    </app-custom-table>
  </div>
</app-list-detail-layout>

<!-- CREATE/EDIT Dialog -->
<app-custom-dialog
  [header]="isEditMode ? 'Sửa chi nhánh' : 'Thêm chi nhánh'"
  [(visible)]="dialogVisible"
  [loading]="saving()"
  (onSave)="save()"
  width="600px"
>
  <app-custom-input
    label="Mã chi nhánh"
    [(ngModel)]="form.code"
    [required]="true"
    [disabled]="isEditMode"
  />
  <app-custom-input
    label="Tên chi nhánh"
    [(ngModel)]="form.name"
    [required]="true"
  />
  <app-custom-input
    label="Địa chỉ"
    [(ngModel)]="form.address"
  />
</app-custom-dialog>
```

---

### 6.2 Nhân viên (Employees)

**Files:**
- `pages/employees/employees.component.ts`
- `pages/employees/employees.component.html`
- `services/employee.service.ts`
- `models/employee.ts`

#### Component Features

- **Paginated list** (server-side) - 10, 50, 100 records/page
- **Multi-filter**: search keyword, branch, department, status
- **Create/Update dialog** với 5 sections:
  1. Thong tin co ban (Ma NV, Ho, Ten)
  2. Lien he & Ca nhan (email, phone, gender, DOB, address)
  3. Thong tin cong viec (department, position, hire date, status)
  4. Tai khoan & Phan quyen (password, roles multi-select)
  5. Khuon mat (face image upload)
- **Face image upload** (5MB max, jpg/png)
- **Role assignment** (multi-select dropdown)
- **Status management**: ACTIVE → ON_LEAVE → TERMINATED

#### Component State

```typescript
@Component({ ... })
export class EmployeesComponent extends BaseComponent {
  // Data
  employees = signal<EmployeeResponse[]>([]);
  branches = signal<BranchResponse[]>([]);
  departments = signal<DepartmentResponse[]>([]);
  positions = signal<PositionResponse[]>([]);
  roles = signal<RoleResponse[]>([]);

  // Pagination (server-side)
  totalRecords = 0;
  currentPage = 0;
  pageSize = 10;

  // UI State
  loading = signal(false);
  saving = signal(false);
  dialogVisible = false;
  isEditMode = false;

  // Filter
  searchText = '';
  filterStatus = '';
  filterBranchId = '';
  filterDepartmentId = '';

  // Form
  form: CreateEmployeeRequest = { ... };
  selectedEmployee: EmployeeResponse | null = null;
  faceImageFile: File | null = null;
  selectedRoleCodes: string[] = [];

  // Table columns
  cols = [
    { field: 'faceImagePath', header: 'Ảnh', type: 'image',
      imageSrc: (row) => row.faceImagePath
        ? `/files/${row.id}/employee/${row.faceImagePath}`
        : null,
      style: { width: '60px' }
    },
    { field: 'employeeCode', header: 'Mã NV', type: 'text', sortable: true },
    { field: 'fullName', header: 'Họ và tên', type: 'text',
      // Custom computed field
    },
    { field: 'email', header: 'Email', type: 'text', sortable: true },
    { field: 'phone', header: 'SĐT', type: 'text' },
    { field: 'departmentName', header: 'Phòng ban', type: 'text' },
    { field: 'positionName', header: 'Chức vụ', type: 'text' },
    { field: 'status', header: 'Trạng thái', type: 'tag',
      tagValue: (v) => ({ ACTIVE: 'Hoạt động', ON_LEAVE: 'Nghỉ phép', TERMINATED: 'Đã nghỉ' }[v]),
      tagSeverity: (v) => ({ ACTIVE: 'success', ON_LEAVE: 'warn', TERMINATED: 'danger' }[v])
    },
    { field: 'hireDate', header: 'Ngày vào', type: 'date' }
  ];
}
```

#### Service Methods

```typescript
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private baseUrl = '/employees';

  create(request: CreateEmployeeRequest): Observable<ApiResponse<EmployeeResponse>> { ... }

  createWithFace(request: CreateEmployeeRequest, faceImage?: File):
    Observable<ApiResponse<EmployeeResponse>> {
    // Sử dụng FormData cho multipart upload
    const formData = new FormData();
    formData.append('data', new Blob([JSON.stringify(request)], { type: 'application/json' }));
    if (faceImage) {
      formData.append('faceImage', faceImage);
    }
    return new Observable(observer => {
      axiosClient.post(`${this.baseUrl}/with-face`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      .then(res => { observer.next(res.data); observer.complete(); })
      .catch(err => observer.error(err));
    });
  }

  search(params: EmployeeSearchRequest): Observable<ApiResponse<PageResponse<EmployeeResponse>>> {
    return new Observable(observer => {
      axiosClient.get(`${this.baseUrl}/search`, { params })
        .then(res => { observer.next(res.data); observer.complete(); })
        .catch(err => observer.error(err));
    });
  }

  getById(id: string): Observable<ApiResponse<EmployeeResponse>> { ... }
  getByDepartment(departmentId: string): Observable<ApiResponse<EmployeeResponse[]>> { ... }
  update(id: string, request: UpdateEmployeeRequest): Observable<ApiResponse<EmployeeResponse>> { ... }
  delete(id: string): Observable<ApiResponse<void>> { ... }
  uploadFace(id: string, faceImage: File): Observable<ApiResponse<EmployeeResponse>> { ... }
  removeDepartment(id: string): Observable<ApiResponse<EmployeeResponse>> { ... }
}
```

#### Dialog Layout (5 sections)

```html
<app-custom-dialog header="Thêm nhân viên" width="960px" [(visible)]="dialogVisible">

  <!-- Section 1: Thông tin cơ bản -->
  <div class="section-header">Thông tin cơ bản</div>
  <div class="grid grid-cols-3 gap-4">
    <app-custom-input label="Mã nhân viên" [(ngModel)]="form.employeeCode" [required]="true" />
    <app-custom-input label="Họ" [(ngModel)]="form.lastName" [required]="true" />
    <app-custom-input label="Tên" [(ngModel)]="form.firstName" [required]="true" />
  </div>

  <!-- Section 2: Liên hệ & Cá nhân -->
  <div class="section-header">Liên hệ & Cá nhân</div>
  <div class="grid grid-cols-3 gap-4">
    <app-custom-input label="Email" type="email" [(ngModel)]="form.email" [required]="true" />
    <app-custom-input label="Số điện thoại" [(ngModel)]="form.phone" />
    <app-custom-dropdown label="Giới tính" [options]="genderOptions" [(ngModel)]="form.gender" />
    <app-custom-date label="Ngày sinh" [(ngModel)]="form.dateOfBirth" />
    <app-custom-input label="Địa chỉ" [(ngModel)]="form.address" class="col-span-2" />
  </div>

  <!-- Section 3: Thông tin công việc -->
  <div class="section-header">Thông tin công việc</div>
  <div class="grid grid-cols-3 gap-4">
    <app-custom-dropdown
      label="Phòng ban"
      [options]="departments()"
      optionLabel="name"
      optionValue="id"
      [(ngModel)]="form.departmentId"
      [filter]="true"
    />
    <app-custom-dropdown
      label="Chức vụ"
      [options]="filteredPositions()"
      optionLabel="name"
      optionValue="id"
      [(ngModel)]="form.positionId"
    />
    <app-custom-date label="Ngày vào làm" [(ngModel)]="form.hireDate" [required]="true" />
    <!-- Status chỉ hiện khi edit -->
    @if (isEditMode) {
      <app-custom-dropdown
        label="Trạng thái"
        [options]="statusOptions"
        [(ngModel)]="form.status"
      />
    }
  </div>

  <!-- Section 4: Tài khoản & Phân quyền -->
  <div class="section-header">Tài khoản & Phân quyền</div>
  <div class="grid grid-cols-2 gap-4">
    <app-custom-input
      label="Mật khẩu"
      type="password"
      [(ngModel)]="form.password"
      [required]="!isEditMode"
    />
    <app-custom-dropdown
      label="Vai trò"
      [options]="roles()"
      optionLabel="name"
      optionValue="code"
      [(ngModel)]="selectedRoleCodes"
      [multiple]="true"
      [filter]="true"
    />
  </div>

  <!-- Section 5: Ảnh khuôn mặt -->
  <div class="section-header">Nhận diện khuôn mặt</div>
  <div class="grid grid-cols-2 gap-4">
    <app-custom-file-upload
      label="Ảnh khuôn mặt"
      accept="image/jpeg,image/png"
      [maxSize]="5242880"
      [showPreview]="true"
      (onSelect)="onFaceImageSelect($event)"
    />
    @if (isEditMode && selectedEmployee?.faceImagePath) {
      <app-image-preview [src]="getFaceImageUrl(selectedEmployee)" />
    }
  </div>

</app-custom-dialog>
```

---

### 6.3 Phòng ban (Departments)

**Files:**
- `pages/departments/departments.component.ts`
- `pages/departments/departments.component.html`
- `services/department.service.ts`
- `models/department.ts`

#### Component Features

- **Tree view** hiển thị cấu trúc tổ chức:
  - Root: Branches (chi nhánh)
  - Level 1: Departments (phòng ban)
  - Level 2+: Sub-departments (phòng ban con)
  - Special: "Chưa phân chi nhánh" node
- **Two-panel layout**: Tree (left) + Employee list (right)
- **Actions**: Create/Edit/Delete department, Toggle status
- **Employee management**: Add/Remove employees from department

#### Component State

```typescript
@Component({ ... })
export class DepartmentsComponent extends BaseComponent {
  // Tree data
  orgTree = signal<TreeNode[]>([]);
  selectedNode = signal<TreeNode | null>(null);

  // Data
  departments = signal<DepartmentResponse[]>([]);
  branches = signal<BranchResponse[]>([]);
  employees = signal<EmployeeResponse[]>([]);  // Employees of selected dept
  allEmployees = signal<EmployeeResponse[]>([]); // For add-employee dialog

  // UI State
  loading = signal(false);
  dialogVisible = false;
  addEmployeeDialogVisible = false;
  isEditMode = false;

  // Form
  form: CreateDepartmentRequest = {
    code: '', name: '', branchId: undefined, parentId: undefined, managerId: undefined
  };
}
```

#### Tree Building Logic

```typescript
/**
 * Build organizational tree from flat data:
 * 
 * TreeNode structure:
 * ├── Chi nhánh Hà Nội (type: 'branch')
 * │   ├── Phòng Kỹ thuật (type: 'department')
 * │   │   ├── Nhóm Frontend (type: 'department', parentId = PB KT)
 * │   │   └── Nhóm Backend (type: 'department', parentId = PB KT)
 * │   └── Phòng Nhân sự (type: 'department')
 * ├── Chi nhánh HCM (type: 'branch')
 * │   └── ...
 * └── Chưa phân chi nhánh (type: 'unassigned')
 *     └── Phòng ban X (branchId = null)
 */
private buildOrgTree(branches: BranchResponse[], departments: DepartmentResponse[]): TreeNode[] {
  const tree: TreeNode[] = [];

  // 1. Group departments by branchId
  const deptByBranch = new Map<string, DepartmentResponse[]>();
  const unassigned: DepartmentResponse[] = [];

  for (const dept of departments) {
    if (dept.branchId) {
      const list = deptByBranch.get(dept.branchId) || [];
      list.push(dept);
      deptByBranch.set(dept.branchId, list);
    } else {
      unassigned.push(dept);
    }
  }

  // 2. Create branch nodes
  for (const branch of branches) {
    const branchDepts = deptByBranch.get(branch.id) || [];
    tree.push({
      label: branch.name,
      data: { id: branch.id, type: 'branch', ...branch },
      icon: 'pi pi-building',
      expanded: true,
      children: this.buildDeptNodes(branchDepts),
      selectable: true
    });
  }

  // 3. Add unassigned departments
  if (unassigned.length > 0) {
    tree.push({
      label: 'Chưa phân chi nhánh',
      data: { type: 'unassigned' },
      icon: 'pi pi-question-circle',
      children: this.buildDeptNodes(unassigned),
      selectable: false,
      styleClass: 'text-gray-400'
    });
  }

  return tree;
}

/**
 * Build hierarchical department nodes (recursive)
 */
private buildDeptNodes(departments: DepartmentResponse[]): TreeNode[] {
  const rootDepts = departments.filter(d => !d.parentId);
  const childMap = new Map<string, DepartmentResponse[]>();

  departments.filter(d => d.parentId).forEach(d => {
    const list = childMap.get(d.parentId!) || [];
    list.push(d);
    childMap.set(d.parentId!, list);
  });

  const buildNode = (dept: DepartmentResponse): TreeNode => ({
    label: dept.name,
    data: { id: dept.id, type: 'department', ...dept },
    icon: dept.status === 'ACTIVE' ? 'pi pi-sitemap' : 'pi pi-ban',
    children: (childMap.get(dept.id) || []).map(buildNode),
    selectable: true,
    styleClass: dept.status === 'INACTIVE' ? 'text-gray-400 line-through' : ''
  });

  return rootDepts.map(buildNode);
}
```

#### UI Layout

```html
<app-list-detail-layout [leftCols]="3" [rightCols]="9">
  <!-- LEFT: Organization Tree -->
  <div slot="left">
    <div class="flex justify-between items-center mb-4">
      <h3>Cơ cấu tổ chức</h3>
      <app-custom-button icon="pi pi-plus" (onClick)="openCreateDepartment()" />
    </div>

    <app-custom-tree
      [value]="orgTree()"
      selectionMode="single"
      [selection]="selectedNode()"
      (onNodeSelect)="onNodeSelected($event)"
    />
  </div>

  <!-- RIGHT: Selected Node Details + Employees -->
  <div slot="right">
    @if (selectedNode()) {
      <div class="flex justify-between items-center mb-4">
        <div>
          <h2>{{ selectedNode()?.label }}</h2>
          <span class="text-sm text-gray-500">
            {{ selectedNode()?.data?.type === 'branch' ? 'Chi nhánh' : 'Phòng ban' }}
          </span>
        </div>
        <div class="flex gap-2">
          @if (selectedNode()?.data?.type === 'department') {
            <app-custom-button label="Sửa" icon="pi pi-pencil" (onClick)="editDepartment()" />
            <app-custom-toggle-switch
              [(ngModel)]="selectedNode().data.status"
              (ngModelChange)="toggleDepartmentStatus()"
            />
          }
          <app-custom-button label="Thêm NV" icon="pi pi-user-plus"
            (onClick)="openAddEmployee()" />
        </div>
      </div>

      <!-- Employees in this department/branch -->
      <app-custom-table
        [value]="employees()"
        [columns]="employeeCols"
        [loading]="loading()"
      >
        <ng-template #actions let-row>
          <app-custom-button
            icon="pi pi-user-minus"
            severity="warn"
            (onClick)="removeFromDepartment(row)"
            title="Xoá khỏi phòng ban"
          />
        </ng-template>
      </app-custom-table>
    } @else {
      <div class="text-center text-gray-400 py-20">
        <i class="pi pi-sitemap text-4xl mb-4"></i>
        <p>Chọn chi nhánh hoặc phòng ban để xem chi tiết</p>
      </div>
    }
  </div>
</app-list-detail-layout>

<!-- Department Create/Edit Dialog -->
<app-custom-dialog
  [header]="isEditMode ? 'Sửa phòng ban' : 'Thêm phòng ban'"
  [(visible)]="dialogVisible"
  width="600px"
>
  <app-custom-input label="Mã phòng ban" [(ngModel)]="form.code" [required]="true" />
  <app-custom-input label="Tên phòng ban" [(ngModel)]="form.name" [required]="true" />
  <app-custom-dropdown
    label="Chi nhánh"
    [options]="branches()"
    optionLabel="name" optionValue="id"
    [(ngModel)]="form.branchId"
    placeholder="Chọn chi nhánh"
  />
  <app-custom-tree-select
    label="Phòng ban cha"
    [options]="deptTreeOptions()"
    [(ngModel)]="form.parentId"
    placeholder="Không có (phòng ban gốc)"
  />
</app-custom-dialog>

<!-- Add Employee Dialog -->
<app-custom-dialog
  header="Thêm nhân viên vào phòng ban"
  [(visible)]="addEmployeeDialogVisible"
  width="700px"
>
  <app-custom-dropdown
    label="Chọn nhân viên"
    [options]="availableEmployees()"
    optionLabel="fullName"
    optionValue="id"
    [multiple]="true"
    [filter]="true"
    [(ngModel)]="selectedEmployeeIds"
  />
</app-custom-dialog>
```

---

### 6.4 Chức vụ (Positions)

**Files:**
- `pages/positions/positions.component.ts`
- `pages/positions/positions.component.html`
- `services/position.service.ts`
- `models/position.ts`

#### Component State

```typescript
@Component({ ... })
export class PositionsComponent extends BaseComponent {
  positions = signal<PositionResponse[]>([]);
  filteredPositions = signal<PositionResponse[]>([]);
  departments = signal<DepartmentResponse[]>([]);

  loading = signal(false);
  saving = signal(false);
  dialogVisible = false;
  isEditMode = false;

  // Filter
  searchText = '';
  filterDepartmentId = '';
  filterStatus = 'ACTIVE';

  // Form
  form: CreatePositionRequest = {
    code: '', name: '', level: 1, departmentId: ''
  };

  // Table columns
  cols = [
    { field: 'code', header: 'Mã chức vụ', type: 'text', sortable: true },
    { field: 'name', header: 'Tên chức vụ', type: 'text', sortable: true },
    { field: 'level', header: 'Cấp bậc', type: 'text' },
    { field: 'departmentName', header: 'Phòng ban', type: 'text' },
    {
      field: 'status', header: 'Trạng thái', type: 'tag',
      tagValue: (v) => v === 'ACTIVE' ? 'Hoạt động' : 'Ngừng',
      tagSeverity: (v) => v === 'ACTIVE' ? 'success' : 'danger'
    },
    { field: 'createdAt', header: 'Ngày tạo', type: 'date' }
  ];

  levelOptions = [
    { label: 'Cấp 1 (Cao nhất)', value: 1 },
    { label: 'Cấp 2', value: 2 },
    { label: 'Cấp 3', value: 3 },
    { label: 'Cấp 4', value: 4 },
    { label: 'Cấp 5', value: 5 }
  ];
}
```

#### UI Layout

```html
<app-list-detail-layout [leftCols]="3" [rightCols]="9">
  <div slot="left">
    <app-custom-panel header="Bộ lọc">
      <app-custom-input label="Tìm kiếm" [(ngModel)]="searchText"
        placeholder="Mã, tên chức vụ..." (ngModelChange)="filterTable()" />
      <app-custom-dropdown label="Phòng ban" [options]="departments()"
        optionLabel="name" optionValue="id"
        [(ngModel)]="filterDepartmentId" (ngModelChange)="filterTable()"
        placeholder="Tất cả" [showClear]="true" />
      <app-custom-dropdown label="Trạng thái" [options]="statusOptions"
        [(ngModel)]="filterStatus" (ngModelChange)="filterTable()" />
    </app-custom-panel>
  </div>

  <div slot="right">
    <div class="flex justify-between mb-4">
      <h2>Danh sách chức vụ</h2>
      <app-custom-button label="Thêm mới" icon="pi pi-plus" (onClick)="openCreate()" />
    </div>

    <app-custom-table [value]="filteredPositions()" [columns]="cols" [loading]="loading()">
      <ng-template #actions let-row>
        <app-custom-button icon="pi pi-pencil" (onClick)="edit(row)" />
        <app-custom-button icon="pi pi-trash" severity="danger" (onClick)="confirmDelete(row)" />
      </ng-template>
    </app-custom-table>
  </div>
</app-list-detail-layout>

<app-custom-dialog [header]="isEditMode ? 'Sửa chức vụ' : 'Thêm chức vụ'"
  [(visible)]="dialogVisible" [loading]="saving()" (onSave)="save()" width="600px">
  <app-custom-input label="Mã chức vụ" [(ngModel)]="form.code"
    [required]="true" [disabled]="isEditMode" />
  <app-custom-input label="Tên chức vụ" [(ngModel)]="form.name" [required]="true" />
  <app-custom-dropdown label="Cấp bậc" [options]="levelOptions"
    [(ngModel)]="form.level" [required]="true" />
  <app-custom-dropdown label="Phòng ban" [options]="departments()"
    optionLabel="name" optionValue="id"
    [(ngModel)]="form.departmentId" [required]="true" [filter]="true" />
</app-custom-dialog>
```

---

### 6.5 Vai trò (Roles)

**Files:**
- `pages/roles/roles.component.ts`
- `pages/roles/roles.component.html`
- `services/role.service.ts`
- `models/role.ts`

#### Component Features

- **Paginated list** (server-side lazy loading)
- **Create/Update dialog** with permission selector
- **Permission selector**: Hierarchical by resource group
  - Grouped by resource (EMPLOYEE, BRANCH, DEPARTMENT, POSITION, ROLE)
  - Each resource has action checkboxes (CREATE, READ, UPDATE, DELETE, LIST...)
  - Select all / deselect all per resource group
  - Search filter for permissions
- **Status toggle** (ACTIVE ↔ INACTIVE)

#### Component State

```typescript
@Component({ ... })
export class RolesComponent extends BaseComponent {
  // Data
  roles = signal<RoleResponse[]>([]);
  permissions = signal<PermissionResponse[]>([]);

  // Pagination
  totalRecords = 0;
  currentPage = 0;
  pageSize = 10;

  // UI State
  loading = signal(false);
  saving = signal(false);
  dialogVisible = false;
  isEditMode = false;

  // Form
  form: CreateRoleRequest = {
    code: '', name: '', description: '', permissionIds: []
  };
  selectedPermissionIds = new Set<string>();

  // Permission grouping
  groupedPermissions = signal<PermissionGroup[]>([]);
  filteredGroupedPermissions = signal<PermissionGroup[]>([]);
  permissionSearch = '';

  // Labels
  RESOURCE_LABELS: Record<string, string> = {
    EMPLOYEE: 'Nhân viên',
    ROLE: 'Vai trò',
    DEPARTMENT: 'Phòng ban',
    POSITION: 'Chức vụ',
    BRANCH: 'Chi nhánh'
  };

  ACTION_LABELS: Record<string, string> = {
    CREATE: 'Tạo mới',
    READ: 'Xem',
    UPDATE: 'Cập nhật',
    DELETE: 'Xóa',
    LIST: 'Danh sách',
    EXPORT: 'Xuất',
    IMPORT: 'Nhập'
  };
}

interface PermissionGroup {
  resource: string;
  label: string;
  permissions: PermissionResponse[];
}
```

#### Permission Grouping Logic

```typescript
/**
 * Group permissions by resource for UI display
 * 
 * Input:  flat list of PermissionResponse[]
 * Output: PermissionGroup[] sorted by resource
 * 
 * Example:
 * [
 *   { resource: 'EMPLOYEE', label: 'Nhân viên', permissions: [CREATE, READ, UPDATE, DELETE, LIST] },
 *   { resource: 'BRANCH', label: 'Chi nhánh', permissions: [CREATE, READ, UPDATE, DELETE] },
 *   { resource: 'DEPARTMENT', label: 'Phòng ban', permissions: [...] },
 *   ...
 * ]
 */
private buildPermissionGroups(permissions: PermissionResponse[]): PermissionGroup[] {
  const groupMap = new Map<string, PermissionResponse[]>();

  for (const perm of permissions) {
    const list = groupMap.get(perm.resource) || [];
    list.push(perm);
    groupMap.set(perm.resource, list);
  }

  return Array.from(groupMap.entries()).map(([resource, perms]) => ({
    resource,
    label: this.RESOURCE_LABELS[resource] || resource,
    permissions: perms.sort((a, b) => a.action.localeCompare(b.action))
  }));
}

// Toggle all permissions in a resource group
toggleGroup(resource: string): void {
  const group = this.groupedPermissions().find(g => g.resource === resource);
  if (!group) return;

  const allSelected = this.isGroupSelected(resource);
  for (const perm of group.permissions) {
    if (allSelected) {
      this.selectedPermissionIds.delete(perm.id);
    } else {
      this.selectedPermissionIds.add(perm.id);
    }
  }
}

isGroupSelected(resource: string): boolean {
  const group = this.groupedPermissions().find(g => g.resource === resource);
  return group?.permissions.every(p => this.selectedPermissionIds.has(p.id)) ?? false;
}
```

#### UI Layout - Permission Selector

```html
<!-- Role dialog with permission management -->
<app-custom-dialog
  [header]="isEditMode ? 'Sửa vai trò' : 'Thêm vai trò'"
  [(visible)]="dialogVisible"
  [loading]="saving()"
  (onSave)="save()"
  width="860px"
>
  <div class="grid grid-cols-2 gap-4 mb-6">
    <app-custom-input label="Mã vai trò" [(ngModel)]="form.code"
      [required]="true" [disabled]="isEditMode" />
    <app-custom-input label="Tên vai trò" [(ngModel)]="form.name" [required]="true" />
    <app-custom-input label="Mô tả" [(ngModel)]="form.description" class="col-span-2" />
  </div>

  <!-- Permission Selector -->
  <div class="border rounded-lg">
    <div class="p-3 bg-gray-50 border-b flex justify-between items-center">
      <h4 class="font-semibold">Phân quyền</h4>
      <app-custom-input
        placeholder="Tìm kiếm quyền..."
        [(ngModel)]="permissionSearch"
        (ngModelChange)="filterPermissions()"
        class="w-64"
      />
    </div>

    <div class="max-h-[400px] overflow-y-auto">
      @for (group of filteredGroupedPermissions(); track group.resource) {
        <div class="border-b last:border-b-0">
          <!-- Resource Header -->
          <div class="flex items-center gap-3 px-4 py-2 bg-gray-50/50 hover:bg-gray-100">
            <app-custom-checkbox
              [ngModel]="isGroupSelected(group.resource)"
              (ngModelChange)="toggleGroup(group.resource)"
            />
            <span class="font-medium">{{ group.label }}</span>
            <span class="text-xs text-gray-500">
              ({{ getGroupSelectedCount(group.resource) }}/{{ group.permissions.length }})
            </span>
          </div>

          <!-- Permission Checkboxes -->
          <div class="flex flex-wrap gap-6 px-4 py-3 pl-10">
            @for (perm of group.permissions; track perm.id) {
              <label class="flex items-center gap-2 cursor-pointer">
                <app-custom-checkbox
                  [ngModel]="isSelected(perm.id)"
                  (ngModelChange)="togglePermission(perm.id)"
                />
                <span class="text-sm">{{ getActionLabel(perm.action) }}</span>
              </label>
            }
          </div>
        </div>
      }
    </div>
  </div>
</app-custom-dialog>
```

---

## 7. Authentication & Authorization

### 7.1 Login Flow

```
1. User truy cập /login
   └── LoginComponent hiển thị form

2. User submit username/password
   └── AuthService.login(username, password)
       └── POST /api/v1/auth/login

3. Server trả về:
   {
     accessToken: "eyJhbGciOi...",
     refreshToken: "eyJhbGciOi...",
     user: { id, username, email, roles, permissions }
   }

4. Frontend lưu:
   localStorage.set('access_token', accessToken)
   localStorage.set('refresh_token', refreshToken)
   localStorage.set('user_info', JSON.stringify(user))

5. AuthService.fetchMe()
   └── GET /api/v1/auth/me
   └── Lưu permissions vào localStorage + BehaviorSubject

6. Router.navigate(['/'])
   └── AuthGuard kiểm tra token → cho phép truy cập
```

### 7.2 Auto Token Refresh

```
1. Mọi HTTP request qua axios interceptor
   └── Gắn header: Authorization: Bearer <accessToken>

2. Nếu server trả 401/403:
   └── Kiểm tra: đã đang refresh chưa?
       ├── Đang refresh → Queue request, chờ
       └── Chưa refresh:
           ├── isRefreshing = true
           ├── POST /api/v1/auth/refresh { refreshToken }
           ├── Thành công:
           │   ├── Lưu token mới
           │   ├── Retry tất cả queued requests
           │   └── Retry request gốc
           └── Thất bại:
               ├── Xoá localStorage
               └── Redirect → /login
```

### 7.3 Route Guard

```typescript
// guards/auth.guard.ts
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getAccessToken();
  if (token && !authService.isTokenExpired()) {
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};
```

### 7.4 Permission Check trong Component

```typescript
// Kiểm tra quyền trước khi hiển thị button/action
hasPermission(permission: string): boolean {
  const permissions = this.authService.permissions$.value;
  return permissions.includes(permission);
}

// Trong template:
@if (hasPermission('BRANCH_CREATE')) {
  <app-custom-button label="Thêm mới" (onClick)="openCreate()" />
}

@if (hasPermission('BRANCH_DELETE')) {
  <app-custom-button icon="pi pi-trash" severity="danger" (onClick)="delete(row)" />
}
```

---

## 8. Data Models & Interfaces

### 8.1 Common Models

```typescript
// shared/models/api-response.model.ts

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: ErrorDetail | null;
  traceId: string;
  timestamp: string;
}

export interface ErrorDetail {
  code: string;
  message: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}
```

### 8.2 Branch Models

```typescript
// models/branch.ts

export interface BranchResponse {
  id: string;
  code: string;
  name: string;
  address: string;
  status: string;          // "ACTIVE" | "INACTIVE"
  createdAt: string;
  updatedAt: string;
}

export interface CreateBranchRequest {
  code: string;
  name: string;
  address?: string;
}

export interface UpdateBranchRequest {
  name?: string;
  address?: string;
  status?: string;
}
```

### 8.3 Employee Models

```typescript
// models/employee.ts

export enum EmployeeStatus {
  ACTIVE = 'ACTIVE',
  ON_LEAVE = 'ON_LEAVE',
  TERMINATED = 'TERMINATED'
}

export interface EmployeeResponse {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;              // "MALE" | "FEMALE" | "OTHER"
  address: string;
  branchId: string;
  branchName: string;
  departmentId: string;
  departmentName: string;
  positionId: string;
  positionName: string;
  managerId: string;
  hireDate: string;
  terminationDate: string;
  status: EmployeeStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
  faceImagePath: string;
}

export interface CreateEmployeeRequest {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  departmentId?: string;
  positionId?: string;
  managerId?: string;
  hireDate: string;
  password: string;
  roleCodes?: string[];
}

export interface UpdateEmployeeRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  departmentId?: string;
  positionId?: string;
  managerId?: string;
  hireDate?: string;
  status?: string;
  password?: string;
  roleCodes?: string[];
}

export interface EmployeeSearchRequest {
  status?: string;
  branchId?: string;
  departmentId?: string;
  search?: string;
  page?: number;
  size?: number;
}
```

### 8.4 Department Models

```typescript
// models/department.ts

export interface DepartmentResponse {
  id: string;
  code: string;
  name: string;
  branchId: string;
  branchName: string;
  parentId: string;
  managerId: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDepartmentRequest {
  code: string;
  name: string;
  branchId?: string;
  parentId?: string;
  managerId?: string;
}

export interface UpdateDepartmentRequest {
  name?: string;
  branchId?: string;
  parentId?: string;
  managerId?: string;
  status?: string;
}
```

### 8.5 Position Models

```typescript
// models/position.ts

export interface PositionResponse {
  id: string;
  code: string;
  name: string;
  level: number;
  departmentId: string;
  departmentName: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePositionRequest {
  code: string;
  name: string;
  level: number;
  departmentId: string;
}

export interface UpdatePositionRequest {
  name?: string;
  level?: number;
  departmentId?: string;
  status?: string;
}
```

### 8.6 Role & Auth Models

```typescript
// models/role.ts

export interface RoleResponse {
  id: string;
  code: string;
  name: string;
  description: string;
  status: string;
  permissions: PermissionResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface PermissionResponse {
  id: string;
  code: string;
  name: string;
  resource: string;       // EMPLOYEE, BRANCH, DEPARTMENT, POSITION, ROLE
  action: string;         // CREATE, READ, UPDATE, DELETE, LIST, EXPORT, IMPORT
}

export interface CreateRoleRequest {
  code: string;
  name: string;
  description?: string;
  permissionIds?: string[];
}

export type UpdateRoleRequest = CreateRoleRequest;

// models/auth.ts

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserResponse;
}

export interface UserResponse {
  id: string;
  username: string;
  email: string;
  status: string;
  roles: string[];
  permissions: string[];
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
```

---

## 9. Routing Configuration

### 9.1 Root Routes

```typescript
// app.routes.ts
export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login.component') },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'branches', pathMatch: 'full' },
      ...pagesRoutes
    ]
  },
  { path: '**', redirectTo: '' }
];
```

### 9.2 Pages Routes (5 Menus)

```typescript
// pages/pages.routes.ts
export const pagesRoutes: Routes = [
  {
    path: 'branches',
    loadComponent: () => import('./branches/branches.component')
      .then(m => m.BranchesComponent),
    data: { title: 'Chi nhánh', icon: 'pi pi-building' }
  },
  {
    path: 'employees',
    loadComponent: () => import('./employees/employees.component')
      .then(m => m.EmployeesComponent),
    data: { title: 'Nhân viên', icon: 'pi pi-users' }
  },
  {
    path: 'departments',
    loadComponent: () => import('./departments/departments.component')
      .then(m => m.DepartmentsComponent),
    data: { title: 'Phòng ban', icon: 'pi pi-sitemap' }
  },
  {
    path: 'positions',
    loadComponent: () => import('./positions/positions.component')
      .then(m => m.PositionsComponent),
    data: { title: 'Chức vụ', icon: 'pi pi-id-card' }
  },
  {
    path: 'roles',
    loadComponent: () => import('./roles/roles.component')
      .then(m => m.RolesComponent),
    data: { title: 'Vai trò', icon: 'pi pi-shield' }
  }
];
```

### 9.3 Menu Configuration

```typescript
// layout/menu/menu.component.ts
export const menuItems = [
  {
    label: 'Nhân sự',
    icon: 'pi pi-users',
    items: [
      { label: 'Chi nhánh', icon: 'pi pi-building', routerLink: '/branches' },
      { label: 'Nhân viên', icon: 'pi pi-users', routerLink: '/employees' },
      { label: 'Phòng ban', icon: 'pi pi-sitemap', routerLink: '/departments' },
      { label: 'Chức vụ', icon: 'pi pi-id-card', routerLink: '/positions' },
      { label: 'Vai trò', icon: 'pi pi-shield', routerLink: '/roles' }
    ]
  }
];
```

---

## 10. Hướng dẫn Migration từ hệ thống cũ

### 10.1 Files cần copy từ admin-ui/

#### Shared Components (copy nguyên thư mục)

```
admin-ui/src/app/shared/components/     →  hrm-mono-frontend/src/app/shared/components/
  ├── custom-input/                         (copy toàn bộ)
  ├── custom-date/
  ├── custom-dropdown/
  ├── custom-number-input/
  ├── custom-checkbox/
  ├── custom-radio-group/
  ├── custom-toggle-switch/
  ├── custom-file-upload/
  ├── custom-tree-select/
  ├── custom-table/
  ├── custom-dialog/
  ├── custom-panel/
  ├── custom-button/
  ├── custom-tabs/
  ├── custom-tree/
  ├── image-preview/
  ├── image-viewer/
  ├── multi-image-upload/
  ├── avatar-upload/
  ├── list-detail-layout/
  ├── table-filter/
  ├── message-error-custom/
  ├── notification-toast/
  ├── common-dialog/
  ├── common-tabs/
  └── view-dialog/
```

#### Core Services & Utils

```
admin-ui/src/app/shared/services/       →  hrm-mono-frontend/src/app/shared/services/
admin-ui/src/app/shared/http/           →  hrm-mono-frontend/src/app/shared/http/
admin-ui/src/app/shared/utils/          →  hrm-mono-frontend/src/app/shared/utils/
admin-ui/src/app/shared/models/         →  hrm-mono-frontend/src/app/shared/models/
admin-ui/src/app/shared/base.component.ts → hrm-mono-frontend/src/app/shared/base.component.ts
```

#### Business Services (chỉ 6 files)

```
admin-ui/src/app/services/auth.service.ts      →  hrm-mono-frontend/src/app/services/
admin-ui/src/app/services/branch.service.ts     →  hrm-mono-frontend/src/app/services/
admin-ui/src/app/services/employee.service.ts   →  hrm-mono-frontend/src/app/services/
admin-ui/src/app/services/department.service.ts →  hrm-mono-frontend/src/app/services/
admin-ui/src/app/services/position.service.ts   →  hrm-mono-frontend/src/app/services/
admin-ui/src/app/services/role.service.ts       →  hrm-mono-frontend/src/app/services/
```

#### Business Models (chỉ 6 files)

```
admin-ui/src/app/models/branch.ts      →  hrm-mono-frontend/src/app/models/
admin-ui/src/app/models/employee.ts     →  hrm-mono-frontend/src/app/models/
admin-ui/src/app/models/department.ts   →  hrm-mono-frontend/src/app/models/
admin-ui/src/app/models/position.ts     →  hrm-mono-frontend/src/app/models/
admin-ui/src/app/models/role.ts         →  hrm-mono-frontend/src/app/models/
admin-ui/src/app/models/auth.ts (nếu có) → hrm-mono-frontend/src/app/models/
```

#### Business Pages (chỉ 5 thư mục)

```
admin-ui/src/app/pages/branches/       →  hrm-mono-frontend/src/app/pages/branches/
admin-ui/src/app/pages/employees/      →  hrm-mono-frontend/src/app/pages/employees/
admin-ui/src/app/pages/departments/    →  hrm-mono-frontend/src/app/pages/departments/
admin-ui/src/app/pages/positions/      →  hrm-mono-frontend/src/app/pages/positions/
admin-ui/src/app/pages/roles/          →  hrm-mono-frontend/src/app/pages/roles/
```

#### Layout

```
admin-ui/src/app/layout/               →  hrm-mono-frontend/src/app/layout/
admin-ui/src/app/guards/               →  hrm-mono-frontend/src/app/guards/
admin-ui/src/app/config/               →  hrm-mono-frontend/src/app/config/
```

#### Config & Styles

```
admin-ui/src/styles.scss               →  hrm-mono-frontend/src/styles.scss
admin-ui/src/environments/             →  hrm-mono-frontend/src/environments/
admin-ui/angular.json                  →  hrm-mono-frontend/angular.json (sửa project name)
admin-ui/tsconfig.json                 →  hrm-mono-frontend/tsconfig.json
admin-ui/tailwind.config.js            →  hrm-mono-frontend/tailwind.config.js
admin-ui/package.json                  →  hrm-mono-frontend/package.json (loại bỏ deps không cần)
```

### 10.2 Thay đổi cần thực hiện sau khi copy

#### 1. Environment Config

```typescript
// environments/environment.ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080'  // Đổi từ 8000 (gateway) → 8080 (mono)
};

// environments/environment.prod.ts
export const environment = {
  production: true,
  apiBaseUrl: '/api'  // Reverse proxy
};
```

#### 2. Routing (pages.routes.ts)

- Xoá tất cả routes không cần: work-shifts, attendance, zones, megabox, audit-logs, dashboard
- Chỉ giữ 5 routes: branches, employees, departments, positions, roles

#### 3. Menu Configuration

- Xoá menu items không cần (MegaBox, Chấm công, Dashboard...)
- Chỉ giữ menu "Nhân sự" với 5 items

#### 4. Services (loại bỏ không cần)

Xoá các service files:
- `work-shift.service.ts`
- `attendance.service.ts`
- `zone.service.ts`
- `megabox-*.service.ts`
- `audit-log.service.ts`
- `dashboard.service.ts`
- Bất kỳ service nào không thuộc 5 module chính

#### 5. Package.json

Loại bỏ dependencies không cần:
- `chart.js` (dashboard charts)
- Bất kỳ dependency nào chỉ dùng cho modules bị loại bỏ

### 10.3 Checklist Migration

- [ ] Khởi tạo Angular project mới (`ng new hrm-mono-frontend`)
- [ ] Copy package.json dependencies (loại bỏ không cần)
- [ ] Copy & cấu hình angular.json, tsconfig.json, tailwind.config.js
- [ ] Copy shared/components/ (27 components)
- [ ] Copy shared/services/, shared/http/, shared/utils/, shared/models/
- [ ] Copy shared/base.component.ts
- [ ] Copy services/ (6 files: auth, branch, employee, department, position, role)
- [ ] Copy models/ (6 files)
- [ ] Copy pages/ (5 thư mục)
- [ ] Copy layout/ (sidebar, header, menu)
- [ ] Copy guards/ & config/
- [ ] Cập nhật environment.ts (apiBaseUrl → http://localhost:8080)
- [ ] Cập nhật pages.routes.ts (chỉ 5 routes)
- [ ] Cập nhật menu config (chỉ 5 items)
- [ ] Copy styles.scss
- [ ] Xoá services/models/pages không cần
- [ ] `npm install`
- [ ] `ng serve` → test trên browser
- [ ] Kiểm tra tất cả 5 modules hoạt động đúng

---

## 11. Build & Run

### 11.1 Development

```bash
cd hrm-mono-frontend
npm install
npm start
# → http://localhost:4300
```

### 11.2 Production Build

```bash
npm run build
# Output: dist/hrm-mono-frontend/
```

### 11.3 Environment Variables

| Variable | Dev | Prod |
|----------|-----|------|
| `apiBaseUrl` | `http://localhost:8080` | `/api` (reverse proxy) |
| `production` | `false` | `true` |

### 11.4 Docker

```dockerfile
# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve stage
FROM nginx:alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist/hrm-mono-frontend/browser /usr/share/nginx/html
EXPOSE 80
```

```nginx
# nginx.conf
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Angular routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API reverse proxy
    location /api/ {
        proxy_pass http://backend:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## Appendix: File Count Summary

| Category | Số files từ hệ thống cũ | Số files giữ lại |
|----------|--------------------------|-------------------|
| Shared Components | 27 folders (~81 files) | 27 folders (~81 files) |
| Business Services | 19 files | 6 files |
| Business Models | ~15 files | 6 files |
| Business Pages | 12 folders (~36 files) | 5 folders (~15 files) |
| Core (auth, http, guards) | ~10 files | ~10 files |
| Layout | ~5 files | ~5 files |
| **Tổng** | **~186 files** | **~123 files** |

Giảm khoảng **34%** số files, tập trung vào 5 module chính.
