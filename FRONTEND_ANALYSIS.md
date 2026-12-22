# HRM Frontend Application - Comprehensive Analysis

**Project Location:** `/Users/thanhtq/Documents/project/app-script/emb/hrm-system/admin-ui`

---

## 1. FRONTEND FRAMEWORK & STRUCTURE

### 1.1 Framework & Technologies
- **Framework:** Angular 20 (Standalone Components)
- **Language:** TypeScript 5.8.3
- **Package Manager:** npm/node_modules
- **Build Tool:** Angular CLI 20
- **Port:** 4300 (dev server)

### 1.2 Key Dependencies
```json
{
  "@angular/core": "^20",
  "@angular/common": "^20",
  "@angular/forms": "^20",
  "@angular/router": "^20",
  "primeng": "^20",
  "@primeuix/themes": "^1.2.1",
  "tailwindcss": "^4.1.11",
  "axios": "^1.11.0",
  "rxjs": "~7.8.2",
  "chart.js": "4.4.2",
  "primeicons": "^7.0.0"
}
```

### 1.3 Project Structure
```
admin-ui/
├── src/
│   ├── app/
│   │   ├── app.component.ts              # Root component
│   │   ├── pages/                        # Page components (modules)
│   │   │   ├── branches/                 # Chi nhánh
│   │   │   ├── employees/                # Nhân viên
│   │   │   ├── departments/              # Phòng ban
│   │   │   ├── positions/                # Chức vụ
│   │   │   ├── roles/                    # Vai trò
│   │   │   ├── work-shifts/
│   │   │   ├── shift-assignments/
│   │   │   ├── attendance/
│   │   │   ├── zones/
│   │   │   ├── megabox/
│   │   │   ├── dashboard/
│   │   │   ├── audit-logs/
│   │   │   └── pages.routes.ts           # Routing config
│   │   ├── shared/                       # Shared utilities
│   │   │   ├── components/               # 27 reusable components
│   │   │   ├── services/
│   │   │   ├── http/                     # axios-client (interceptors)
│   │   │   ├── models/
│   │   │   ├── utils/                    # Date, URL, validators
│   │   │   └── base.component.ts         # Base class
│   │   ├── services/                     # Business services
│   │   │   ├── auth.service.ts
│   │   │   ├── branch.service.ts
│   │   │   ├── employee.service.ts
│   │   │   ├── department.service.ts
│   │   │   ├── position.service.ts
│   │   │   ├── role.service.ts
│   │   │   └── 13 more services
│   │   ├── models/                       # Data models/interfaces
│   │   ├── guards/                       # Route guards
│   │   ├── layout/                       # Layout components (menu, sidebar)
│   │   ├── config/                       # Auth configuration
│   │   └── components/                   # Layout components
│   ├── assets/                           # Static resources
│   ├── environments/                     # Environment configs
│   │   ├── environment.ts                # Dev
│   │   └── environment.prod.ts           # Prod
│   └── index.html
├── angular.json                          # Angular CLI config
├── tsconfig.json                         # TypeScript config
├── tailwind.config.js                    # Tailwind CSS config
└── package.json
```

### 1.4 Routing Configuration
**File:** `/src/app/pages/pages.routes.ts`

Routes organized by feature:
- **HR Management:** branches, employees, departments, positions, zones
- **Attendance:** work-shifts, shift-assignments, attendance, attendance-calendar, attendance-report
- **Admin:** roles, audit-logs
- **MegaBox (Device Management):** megabox/devices, megabox/groups, megabox/alarms, megabox/entry-exit, megabox/device-zones
- **Other:** departure-alerts, employee-files, dashboard

### 1.5 State Management & Build
- **State Management:** Angular Signals (Angular 20 native reactivity)
- **Build:** 
  - Dev: `npm start` → `ng serve --port 4300`
  - Prod: `npm run build` → `ng build`
  - Docker: Nginx + `nginx.conf`

---

## 2. SHARED/COMMON COMPONENTS (27 Total)

**Location:** `/src/app/shared/components/`

All components are **standalone** and use **Angular 20 Signals** for reactivity.

### 2.1 Form Components
| Component | Purpose | Inputs | Outputs |
|-----------|---------|--------|---------|
| **custom-input** | Text input wrapper | `label`, `required`, `placeholder`, `disabled`, `type` | `ngModel` change |
| **custom-date** | Date picker | `label`, `format`, `showIcon`, `placeholder` | Date value |
| **custom-dropdown** | Select dropdown | `options`, `optionLabel`, `optionValue`, `multiple`, `filter` | Selected value |
| **custom-number-input** | Numeric input | `min`, `max`, `step`, `label` | Numeric value |
| **custom-checkbox** | Checkbox | `binary`, `label` | Boolean state |
| **custom-radio-group** | Radio button group | `options`, `label` | Selected option |
| **custom-toggle-switch** | Toggle switch | `title` | Boolean state |
| **custom-file-upload** | File upload | `accept`, `maxSize`, `showPreview` | File object |
| **custom-tree-select** | Tree node selector | `options`, `selectionMode` | Selected node |

### 2.2 Display Components
| Component | Purpose |
|-----------|---------|
| **custom-table** | Data table with pagination, sorting, selection, lazy loading |
| **custom-panel** | Container with collapsible header |
| **custom-button** | Styled button with loading state, icons |
| **custom-dialog** | Modal dialog with save/cancel buttons |
| **custom-tabs** | Tabbed interface |
| **custom-tree** | Hierarchical tree view |
| **image-preview** | Image thumbnail display |
| **image-viewer** | Full-screen image viewer |
| **multi-image-upload** | Upload multiple images |
| **avatar-upload** | Avatar upload with crop |

### 2.3 Layout Components
| Component | Purpose |
|-----------|---------|
| **list-detail-layout** | Two-column responsive layout (filter + content) |
| **table-filter** | Dynamic filter panel with controls |
| **message-error-custom** | Error message display |
| **notification-toast** | Toast notifications (success, error, warn, info) |
| **common-dialog** | Reusable dialog service |
| **common-tabs** | Shared tab component |
| **view-dialog** | View-only dialog |

### 2.4 Custom Input Component Example
**File:** `/src/app/shared/components/custom-input/custom-input.component.ts`
```typescript
@Component({
  selector: 'app-custom-input',
  imports: [CommonModule, FormsModule, InputTextModule]
})
export class CustomInputComponent {
  @Input() label: string = '';
  @Input() required: boolean = false;
  @Input() placeholder: string = '';
  @Input() disabled: boolean = false;
  @Input() type: string = 'text';
  @Input() ngModel: string | number = '';
  
  @Output() ngModelChange = new EventEmitter<string | number>();
}
```

### 2.5 Custom Table Component
**File:** `/src/app/shared/components/custom-table/custom-table.component.ts`

Features:
- **Lazy loading** via `@Output() lazyLoad` event
- **Selection:** single/multiple row selection
- **Columns:** dynamic, sortable, with custom renderers
- **Image support:** automatic URL resolution
- **Pagination:** configurable page size
- **Global filter:** search across columns
- **Actions template:** custom action buttons per row

Example Column Configuration:
```typescript
cols = [
  {
    field: "code",
    header: "Mã",
    type: "text",
    sortable: true,
    style: { minWidth: "10rem" }
  },
  {
    field: "status",
    header: "Trạng thái",
    type: "tag",
    tagValue: (v: string) => this.getStatusLabel(v),
    tagSeverity: (v: string) => this.getStatusSeverity(v),
  },
  {
    field: "faceImagePath",
    header: "Ảnh",
    type: "image",
    imageSrc: (row: any) => `/files/${row.id}/employee/${row.faceImagePath}`
  }
];
```

---

## 3. BUSINESS MODULES - 5 NHÂN SỰ MENUS

### 3.1 CHI NHÁNH (Branches)

**Component:** `/src/app/pages/branches/branches.component.ts`  
**Template:** `/src/app/pages/branches/branches.component.html`  
**Service:** `/src/app/services/branch.service.ts`  
**Model:** `/src/app/models/branch.ts`

#### Data Models
```typescript
interface BranchResponse {
  id: string;
  code: string;
  name: string;
  address: string;
  status: string;        // "ACTIVE" | "INACTIVE"
  createdAt: string;
  updatedAt: string;
}

interface CreateBranchRequest {
  code: string;
  name: string;
  address?: string;
}

interface UpdateBranchRequest {
  name?: string;
  address?: string;
  status?: string;
}
```

#### Component Features
- **List view** with filtering (code, name, address, status)
- **Status toggle switch** (ACTIVE ↔ INACTIVE)
- **Create/Update dialog**
- **Signals-based state:**
  - `branches = signal<BranchResponse[]>([])`
  - `filteredBranches = signal<BranchResponse[]>([])`
  - `loading = signal<boolean>(false)`
  - `saving = signal<boolean>(false)`

#### Service API Endpoints
```typescript
// Branch Service methods
create(request: CreateBranchRequest): Observable<ApiResponse<BranchResponse>>
getById(id: string): Observable<ApiResponse<BranchResponse>>
getAll(): Observable<ApiResponse<BranchResponse[]>>
update(id: string, request: UpdateBranchRequest): Observable<ApiResponse<BranchResponse>>
delete(id: string): Observable<ApiResponse<void>>
```

#### Table Columns
| Field | Header | Type | Sortable |
|-------|--------|------|----------|
| code | Mã chi nhánh | text | ✓ |
| name | Tên chi nhánh | text | ✓ |
| address | Địa chỉ | text | ✗ |
| status | Trạng thái | tag | ✗ |
| createdAt | Ngày tạo | date | ✗ |

#### UI Layout
```html
<app-list-detail-layout [leftCols]="3" [rightCols]="9">
  <div slot="left">
    <!-- Filter Panel: search + status filter -->
  </div>
  <div slot="right">
    <!-- Data Table + Add button -->
  </div>
</app-list-detail-layout>

<!-- Dialog for Create/Update -->
<app-custom-dialog>
  - Mã chi nhánh (read-only on edit)
  - Tên chi nhánh
  - Địa chỉ
  - Trạng thái (only on edit)
</app-custom-dialog>
```

---

### 3.2 NHÂN VIÊN (Employees)

**Component:** `/src/app/pages/employees/employees.component.ts`  
**Template:** `/src/app/pages/employees/employees.component.html`  
**Service:** `/src/app/services/employee.service.ts`  
**Model:** `/src/app/models/employee.ts`

#### Data Models
```typescript
export enum EmployeeStatus {
  ACTIVE = 'ACTIVE',
  ON_LEAVE = 'ON_LEAVE',
  TERMINATED = 'TERMINATED'
}

export enum AiboxSyncStatus {
  NONE = 'NONE',
  SYNCED = 'SYNCED',
  PENDING = 'PENDING',
  FAILED = 'FAILED'
}

interface EmployeeResponse {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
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
  aiboxPersonId: string;
  aiboxGroupId: string;
  faceImagePath: string;
  aiboxSyncStatus: AiboxSyncStatus;
}

interface CreateEmployeeRequest {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  departmentId: string;
  positionId: string;
  hireDate: string;
  password: string;
  roleCodes?: string[];
  aiboxGroupId?: string;
}

interface UpdateEmployeeRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  departmentId?: string;
  positionId?: string;
  hireDate?: string;
  status?: string;
  password?: string;
  roleCodes?: string[];
  aiboxGroupId?: string;
}

interface EmployeeSearchRequest {
  status?: string;
  branchId?: string;
  departmentId?: string;
  search?: string;
  page?: number;
  size?: number;
}
```

#### Component Features
- **Paginated list** (10, 50, 100 records/page)
- **Multi-filter:** search, branch, department, status
- **Create/Update dialog** with 5 sections:
  1. **Thông tin cơ bản** (mã, họ, tên)
  2. **Liên hệ & Cá nhân** (email, phone, gender, DOB, address)
  3. **Thông tin công việc** (department, position, hire date, status)
  4. **Tài khoản & Phân quyền** (password, roles)
  5. **Nhận diện khuôn mặt** (MegaBox group, face image upload, sync button)
- **Face image upload** (5MB max, jpg/png)
- **Role assignment** (multi-select)
- **Status management** (ACTIVE → ON_LEAVE → TERMINATED)
- **Employee deletion**
- **Query parameters support** (e.g., `?status=ACTIVE&search=EMP001`)

#### Service API Endpoints
```typescript
create(request: CreateEmployeeRequest): Observable<ApiResponse<EmployeeResponse>>
createWithFace(request: CreateEmployeeRequest, faceImage?: File): Observable<ApiResponse<EmployeeResponse>>
getById(id: string): Observable<ApiResponse<EmployeeResponse>>
search(params: EmployeeSearchRequest): Observable<ApiResponse<PageResponse<EmployeeResponse>>>
getByDepartment(departmentId: string): Observable<ApiResponse<EmployeeResponse[]>>
update(id: string, request: UpdateEmployeeRequest): Observable<ApiResponse<EmployeeResponse>>
delete(id: string): Observable<ApiResponse<void>>
uploadFace(id: string, faceImage: File): Observable<ApiResponse<EmployeeResponse>>
removeDepartment(id: string): Observable<ApiResponse<EmployeeResponse>>
```

#### Table Columns
| Field | Header | Type | Display Logic |
|-------|--------|------|----------------|
| faceImagePath | Ảnh | image | 50x50 circular thumbnail |
| employeeCode | Mã NV | text | Sortable |
| fullName | Họ và tên | text | `${lastName} ${firstName}` |
| email | Email | text | Sortable |
| phone | SĐT | text | Plain |
| departmentName | Phòng ban | text | Plain |
| positionName | Chức vụ | text | Plain |
| status | Trạng thái | tag | Color-coded |
| hireDate | Ngày vào | date | DD/MM/YYYY |

---

### 3.3 PHÒNG BAN (Departments)

**Component:** `/src/app/pages/departments/departments.component.ts`  
**Service:** `/src/app/services/department.service.ts`  
**Model:** `/src/app/models/department.ts`

#### Data Models
```typescript
interface DepartmentResponse {
  id: string;
  code: string;
  name: string;
  branchId: string;
  branchName: string;
  zoneId: string;
  zoneName: string;
  parentId: string;        // For sub-departments
  managerId: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface CreateDepartmentRequest {
  code: string;
  name: string;
  branchId?: string;
  zoneId?: string;
  parentId?: string;
  managerId?: string;
}

interface UpdateDepartmentRequest {
  name?: string;
  branchId?: string;
  zoneId?: string;
  parentId?: string;
  managerId?: string;
  status?: string;
}
```

#### Component Features
- **Tree view** showing organizational hierarchy:
  - Branches (root)
    - Departments (grouped by branch)
      - Sub-departments (nested)
  - Unassigned departments (separate node)
- **Two-panel layout:**
  - **Left:** Tree navigation
  - **Right:** Employee list for selected node
- **Actions on department selection:**
  - Edit department
  - Add department
  - Change status (toggle switch)
- **Employee management:**
  - Add employees to department (multi-select)
  - Remove employees from department
  - View employees in department
- **Signals-based state:**
  - `departments = signal<DepartmentResponse[]>([])`
  - `branches = signal<BranchResponse[]>([])`
  - `selectedNode = signal<TreeNode | null>(null)`
  - `employees = signal<EmployeeResponse[]>([])`

#### Service API Endpoints
```typescript
create(request: CreateDepartmentRequest): Observable<ApiResponse<DepartmentResponse>>
getById(id: string): Observable<ApiResponse<DepartmentResponse>>
getAll(): Observable<ApiResponse<DepartmentResponse[]>>
getByBranch(branchId: string): Observable<ApiResponse<DepartmentResponse[]>>
getChildren(id: string): Observable<ApiResponse<DepartmentResponse[]>>
getTree(id: string): Observable<ApiResponse<DepartmentResponse[]>>
update(id: string, request: UpdateDepartmentRequest): Observable<ApiResponse<DepartmentResponse>>
delete(id: string): Observable<ApiResponse<void>>
```

#### Tree Building Logic
```typescript
private buildOrgTree(branches, departments) {
  // 1. Group departments by branchId
  // 2. Create branch nodes with children
  // 3. Build department hierarchy (parent-child relationships)
  // 4. Add unassigned departments node
  return TreeNode[] with nested structure
}

private buildDeptNodes(departments) {
  // Separate root departments (no parentId) from sub-departments
  // Build recursive tree structure
  // Mark inactive as disabled/grayed
}
```

#### UI Layout
```html
<!-- Two-column layout -->
<app-list-detail-layout [leftCols]="3" [rightCols]="9">
  <div slot="left">
    <!-- Tree View with branch/department hierarchy -->
    <app-custom-tree 
      [value]="orgTree()" 
      (onNodeSelect)="onNodeSelected($event)"
    />
  </div>
  <div slot="right">
    <!-- Employee table for selected department/branch -->
  </div>
</app-list-detail-layout>

<!-- Department Dialog: code, name, branch, zone, parent, status -->
<!-- Add Employee Dialog: multi-select employees -->
```

---

### 3.4 CHỨC VỤ (Positions)

**Component:** `/src/app/pages/positions/positions.component.ts`  
**Service:** `/src/app/services/position.service.ts`  
**Model:** `/src/app/models/position.ts`

#### Data Models
```typescript
interface PositionResponse {
  id: string;
  code: string;
  name: string;
  level: number;            // Hierarchy level
  departmentId: string;
  departmentName: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface CreatePositionRequest {
  code: string;
  name: string;
  level: number;
  departmentId: string;
}

interface UpdatePositionRequest {
  name?: string;
  level?: number;
  departmentId?: string;
  status?: string;
}
```

#### Component Features
- **List view** with filtering (search, department, status)
- **Create/Update dialog**
- **Level dropdown** (1-10 or custom)
- **Status toggle**
- **Signals-based state:**
  - `positions = signal<PositionResponse[]>([])`
  - `filteredPositions = signal<PositionResponse[]>([])`
  - `departments = signal<DepartmentResponse[]>([])`

#### Service API Endpoints
```typescript
create(request: CreatePositionRequest): Observable<ApiResponse<PositionResponse>>
getById(id: string): Observable<ApiResponse<PositionResponse>>
getAll(): Observable<ApiResponse<PositionResponse[]>>
getByDepartment(departmentId: string): Observable<ApiResponse<PositionResponse[]>>
update(id: string, request: UpdatePositionRequest): Observable<ApiResponse<PositionResponse>>
delete(id: string): Observable<ApiResponse<void>>
```

#### Table Columns
| Field | Header | Type | Transform |
|-------|--------|------|-----------|
| code | Mã chức vụ | text | Plain |
| name | Tên chức vụ | text | Plain |
| level | Cấp bậc | text | Number → Label |
| departmentName | Phòng ban | text | Plain |
| status | Trạng thái | tag | Color-coded |
| createdAt | Ngày tạo | text | Format date |

---

### 3.5 VAI TRÒ (Roles)

**Component:** `/src/app/pages/roles/roles.component.ts`  
**Service:** `/src/app/services/role.service.ts`  
**Model:** `/src/app/models/role.ts`

#### Data Models
```typescript
interface RoleResponse {
  id: string;
  code: string;
  name: string;
  description: string;
  status: string;
  permissions: PermissionResponse[];
  createdAt: string;
  updatedAt: string;
}

interface PermissionResponse {
  id: string;
  code: string;
  name: string;
  resource: string;        // EMPLOYEE, BRANCH, DEPARTMENT, etc.
  action: string;          // CREATE, READ, UPDATE, DELETE, etc.
}

interface CreateRoleRequest {
  code: string;
  name: string;
  description?: string;
  permissionIds?: string[];
}

type UpdateRoleRequest = CreateRoleRequest;
```

#### Component Features
- **Paginated list** (lazy loaded)
- **Create/Update dialog**
- **Permission selector** (hierarchical by resource):
  - Grouped by resource (EMPLOYEE, BRANCH, DEPARTMENT, etc.)
  - Each resource has actions (CREATE, READ, UPDATE, DELETE, LIST, EXPORT, IMPORT, APPROVE, REJECT, MANAGE)
  - Select all/deselect for resource group
  - Search filter for permissions
- **Status toggle**
- **Signals-based state:**
  - `roles = signal<RoleResponse[]>([])`
  - `permissions = signal<PermissionResponse[]>([])`
  - `selectedPermissionIds = new Set<string>()`

#### Permission Structure
```typescript
const RESOURCE_LABELS: Record<string, string> = {
  EMPLOYEE: "Nhân viên",
  ROLE: "Vai trò",
  DEPARTMENT: "Phòng ban",
  POSITION: "Chức vụ",
  BRANCH: "Chi nhánh",
  WORK_SHIFT: "Ca làm việc",
  SHIFT_ASSIGNMENT: "Phân ca",
  ATTENDANCE: "Chấm công",
  DEVICE: "Thiết bị",
  DEVICE_GROUP: "Nhóm thiết bị",
  ZONE: "Khu vực",
  DEVICE_ZONE: "Gán khu vực",
  ALARM: "Lịch sử ra vào",
  ENTRY_EXIT: "Lượt ra/vào",
  DEPARTURE_ALERT: "Giám sát rời vị trí",
  AUDIT: "Nhật ký hoạt động",
  EMPLOYEE_FILE: "Tài liệu"
};

const ACTION_LABELS: Record<string, string> = {
  CREATE: "Tạo mới",
  READ: "Xem",
  UPDATE: "Cập nhật",
  DELETE: "Xóa",
  LIST: "Danh sách",
  EXPORT: "Xuất",
  IMPORT: "Nhập",
  APPROVE: "Duyệt",
  REJECT: "Từ chối",
  MANAGE: "Quản lý"
};
```

#### Service API Endpoints
```typescript
create(request: CreateRoleRequest): Observable<ApiResponse<RoleResponse>>
getById(id: string): Observable<ApiResponse<RoleResponse>>
getList(page: number, size: number): Observable<ApiResponse<PageResponse<RoleResponse>>>
search(params): Observable<ApiResponse<PageResponse<RoleResponse>>>
update(id: string, request: UpdateRoleRequest): Observable<ApiResponse<RoleResponse>>
delete(id: string): Observable<ApiResponse<void>>
changeStatus(id: string, status: string): Observable<ApiResponse<RoleResponse>>
```

#### UI Layout - Permission Selection
```html
<!-- Grouped permission checkboxes with collapsible sections -->
<div class="permission-list">
  @for (group of filteredGroupedPermissions(); track group.resource) {
    <div class="border-b">
      <!-- Resource header with select-all checkbox -->
      <div class="flex items-center gap-2 px-4 py-2 bg-emphasis">
        <app-custom-checkbox 
          [ngModel]="isGroupSelected(group.resource)"
          (ngModelChange)="toggleGroup(group.resource)"
        />
        <span>{{ group.label }}</span>
        <span>({{ getGroupSelectedCount(group.resource) }}/{{ group.permissions.length }})</span>
      </div>
      
      <!-- Individual permission checkboxes -->
      <div class="flex flex-wrap gap-6 px-4 py-3 pl-10">
        @for (perm of group.permissions; track perm.id) {
          <label>
            <app-custom-checkbox 
              [ngModel]="isSelected(perm.id)"
              (ngModelChange)="togglePermission(perm.id)"
            />
            <span>{{ getActionLabel(perm.action) }}</span>
          </label>
        }
      </div>
    </div>
  }
</div>
```

---

## 4. CORE SERVICES

### 4.1 Authentication Service
**File:** `/src/app/services/auth.service.ts`

```typescript
export class AuthService {
  readonly permissions$ = new BehaviorSubject<string[]>(this.getStoredPermissions());

  login(username: string, password: string): Observable<ApiResponse<LoginResponse>>
  logout(): void
  fetchMe(): Promise<void>  // Get current user roles/permissions
  
  getAccessToken(): string | null
  getRefreshToken(): string | null
  getUserInfo(): { username, email, firstName, lastName, name } | null
  isTokenExpired(): boolean
  getValidToken(): Observable<string>
  
  getCurrentUserFromServer(): Observable<ApiResponse<UserDto>>
  updateProfile(request: UpdateProfileRequest): Observable<ApiResponse<UserResponse>>
  changePassword(request: ChangePasswordRequest): Observable<ApiResponse<void>>
  uploadAvatar(file: File): Observable<ApiResponse<UserResponse>>
  deleteAvatar(): Observable<ApiResponse<UserResponse>>

  private refreshToken(): Observable<ApiResponse<TokenResponse>>
  private base64UrlDecode(input: string): string
}
```

**Key Features:**
- JWT token management
- Auto token refresh (60-second buffer before expiry)
- Permissions caching in localStorage
- User profile updates
- Avatar management

---

### 4.2 HTTP Client (axios + Interceptors)
**File:** `/src/app/shared/http/axios-client.ts`

#### Interceptor Features
1. **Request Interceptor:**
   - Automatically adds `Authorization: Bearer {token}` header
   - Skips token for `/auth/login` and `/auth/refresh` endpoints
   - Validates token (not "null", "undefined", empty, or < 10 chars)

2. **Response Interceptor:**
   - Auto-refresh on 401/403 errors
   - Queue failed requests during token refresh
   - Retry requests with new token
   - Redirect to login on refresh failure

```typescript
const axiosClient: AxiosInstance = axios.create({
  baseURL: `${environment.apiBaseUrl}/api/v1`,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  },
  withCredentials: false
});

// Request interceptor: attach token
axiosClient.interceptors.request.use((config) => {
  if (!isAuthEndpoint(config.url)) {
    const token = localStorage.getItem('access_token');
    if (isValidToken(token)) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor: refresh token on 401
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Refresh token and retry
    }
  }
);
```

#### Environment Configuration
**File:** `/src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8000'
};
```

---

### 4.3 Notification Service
**File:** `/src/app/shared/services/notification.service.ts`

```typescript
export class NotificationService {
  success(detail: string, summary?: string, life?: number): void
  error(detail: string, summary?: string, life?: number): void
  warn(detail: string, summary?: string, life?: number): void
  info(detail: string, summary?: string, life?: number): void
  show(message: any): void
  clear(key?: string): void
}

// Usage in components
this.notificationService.success("Tạo chi nhánh thành công");
this.notificationService.error("Lỗi: Không thể cập nhật");
this.notificationService.warn("Vui lòng chọn ít nhất một mục");
```

---

### 4.4 Common Dialog Service
**File:** `/src/app/shared/services/common-dialog.service.ts`

```typescript
export class CommonDialogService {
  confirmDelete(options: {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
  }): Promise<boolean>
}

// Usage
const confirmed = await this.commonDialogService.confirmDelete({
  title: "Xác nhận xoá nhân viên",
  message: `Bạn có chắc chắn muốn xoá ${fullName}?`
});
if (confirmed) {
  // Proceed with deletion
}
```

---

### 4.5 Base Component
**File:** `/src/app/shared/base.component.ts`

```typescript
export abstract class BaseComponent {
  protected configurePrimeNgVi(): void  // Configure Vietnamese localization
  protected getDefaultTableConfig(options?): any  // Table config with defaults
  protected formatLocalDateForApi(date: Date): string  // Format for API
  protected formatDateTimeShort(date: Date): string  // DD/MM/YYYY HH:mm
  
  public static normalizeIconClass(icon?: string): string
  public applyServerValidationErrors(form: FormGroup, errBody): void
  public getServerError(form: FormGroup, controlName: string): string | null
  protected handleApiErrorCommon(error: any, form?, notification?, fallback?)
}
```

---

## 5. STYLING & DESIGN SYSTEM

### 5.1 CSS Framework Stack
- **Tailwind CSS 4.1.11** - Utility-first CSS
- **PrimeNG 20** - UI component library
- **PrimeIcons 7.0.0** - Icon library (pi pi-*)
- **PrimeUI Themes 1.2.1** - Theming system
- **tailwindcss-primeui 0.6.1** - Tailwind + PrimeUI integration

### 5.2 Global Styles
**File:** `/src/styles.scss`

Custom CSS for:
- `.section-header` - Section titles in dialogs
- Form layouts and spacing
- Table and panel customizations
- Responsive breakpoints

### 5.3 Component Styling Approach
Each component has local `.scss` file:
```scss
// custom-input.component.scss
.input-wrapper {
  @apply flex flex-col gap-2;
}

.input-label {
  @apply text-sm font-semibold text-gray-700;
}

.input-field {
  @apply px-3 py-2 border border-gray-300 rounded-md;
}
```

### 5.4 Layout Grid System
- **Responsive columns:** Tailwind's `grid` + `md:` breakpoints
- **Two-column layout:**
  ```html
  <app-list-detail-layout [leftCols]="3" [rightCols]="9">
    <!-- Left: 25% width, Right: 75% width -->
  </app-list-detail-layout>
  ```
- **Dialog widths:** `500px`, `860px`, `960px`

### 5.5 Color Scheme (PrimeNG)
- **Status colors:**
  - `success` (green) - ACTIVE
  - `warn` (yellow) - ON_LEAVE/WARNING
  - `danger` (red) - INACTIVE/TERMINATED
  - `info` (blue) - Informational

---

## 6. DATA FLOW PATTERNS

### 6.1 Component → Service → API Flow

```
Component (BranchesComponent)
  ↓ (calls)
Service (BranchService)
  ↓ (uses)
axiosClient (with interceptors)
  ↓ (HTTP request)
Backend API (http://localhost:8000/api/v1/branches)
  ↓ (response)
Observable<ApiResponse<T>>
  ↓ (subscribe in component)
Update Signals
  ↓ (triggers re-render)
Template with change detection
```

### 6.2 Example Flow: Create Branch
```typescript
// 1. Component calls service
this.branchService.create(request).subscribe({
  next: (response) => {
    // 2. Service wraps axios promise in Observable
    // 3. Response: { success: true, data: BranchResponse, error: null, traceId, timestamp }
    this.notificationService.success("Tạo chi nhánh thành công");
    this.dialogVisible = false;
    this.loadData();  // Reload
  },
  error: (error) => {
    // error.response.data.message or error.response.data.error.message
    this.notificationService.error("Tạo chi nhánh thất bại");
  }
});

// 4. Service code (axios wrapped in Observable)
@Injectable({ providedIn: 'root' })
export class BranchService {
  create(request: CreateBranchRequest): Observable<ApiResponse<BranchResponse>> {
    return new Observable((observer) => {
      axiosClient.post<ApiResponse<BranchResponse>>('/branches', request)
        .then((response) => {
          observer.next(response.data);
          observer.complete();
        })
        .catch((error) => observer.error(error));
    });
  }
}
```

### 6.3 Filter + Table Pattern
```typescript
// Component has filter and table signals
@Component({...})
export class BranchesComponent {
  branches = signal<BranchResponse[]>([]);
  filteredBranches = signal<BranchResponse[]>([]);
  filterStatus = "ACTIVE";
  searchText = "";

  // 1. Load all data
  loadData() {
    this.branchService.getAll().subscribe(response => {
      this.branches.set(response.data || []);
      this.filterTable();  // Apply current filters
    });
  }

  // 2. Filter in-memory (client-side)
  filterTable() {
    const keyword = this.searchText.toLowerCase();
    const result = this.branches().filter(b => {
      return b.name.includes(keyword) && b.status === this.filterStatus;
    });
    this.filteredBranches.set(result);  // Signal update triggers re-render
  }

  // 3. Debounced search via table-filter component
  setupFilterConfig() {
    this.filterConfig = {
      autoSearch: true,
      autoSearchDebounce: 500  // Debounce 500ms
    };
  }
}
```

---

## 7. AUTHENTICATION & AUTHORIZATION FLOW

### 7.1 Login Flow
1. User enters username/password
2. `AuthService.login()` calls `/auth/login`
3. Backend returns: `{ accessToken, refreshToken, user }`
4. Store tokens in localStorage
5. Call `/auth/me` to get permissions
6. Store permissions in localStorage + update `permissions$` BehaviorSubject
7. Navigate to dashboard

### 7.2 Token Refresh Flow
1. Component calls protected API
2. Request interceptor adds `Authorization: Bearer {token}`
3. If 401/403 response:
   - Check if already refreshing (queue if yes)
   - If not, call `/auth/refresh` with refresh token
   - Get new access token
   - Process queued requests with new token
   - Retry original request
4. If refresh fails → logout and redirect to login

### 7.3 Authorization Check
- **Permissions stored in localStorage** as JSON array
- **Component-level guards** check permissions
- **API enforces permissions** server-side (403 if unauthorized)

---

## 8. KEY FILES REFERENCE

| File Path | Purpose |
|-----------|---------|
| `/src/app/app.component.ts` | Root component + token refresh init |
| `/src/app/pages/pages.routes.ts` | Feature routing config |
| `/src/app/config/auth.config.ts` | Auth endpoints + storage keys |
| `/src/app/shared/http/axios-client.ts` | HTTP client + interceptors |
| `/src/app/services/auth.service.ts` | Auth logic |
| `/src/app/services/branch.service.ts` | Branch CRUD API calls |
| `/src/app/services/employee.service.ts` | Employee CRUD + face upload |
| `/src/app/services/department.service.ts` | Department CRUD + tree |
| `/src/app/services/position.service.ts` | Position CRUD |
| `/src/app/services/role.service.ts` | Role CRUD + permissions |
| `/src/app/shared/base.component.ts` | Base class for components |
| `/src/app/shared/services/notification.service.ts` | Toast notifications |
| `/src/app/shared/components/custom-table/` | Data table component |
| `/src/app/shared/components/custom-dialog/` | Modal dialog component |
| `/src/app/shared/components/table-filter/` | Dynamic filter panel |
| `/src/environments/environment.ts` | API base URL config |

---

## 9. BUILD & DEPLOYMENT

### 9.1 Development
```bash
npm install
npm start
# Runs on http://localhost:4300
```

### 9.2 Production Build
```bash
npm run build
# Output: dist/admin-ui (Angular-compiled + bundled)
```

### 9.3 Docker
```dockerfile
FROM node:20
WORKDIR /app
COPY . .
RUN npm install && npm run build
FROM nginx:latest
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/dist/admin-ui /usr/share/nginx/html
EXPOSE 80
```

---

## 10. SUMMARY

### Frontend Stack
- **Angular 20** with standalone components and signals
- **Tailwind CSS 4** + **PrimeNG 20** for UI
- **Axios** for HTTP (custom client with interceptors)
- **RxJS Observables** for async operations

### Business Modules (Nhân Sự)
1. **Chi Nhánh** - Branch management (CRUD + status toggle)
2. **Nhân Viên** - Employee management (CRUD + face recognition + role assignment)
3. **Phòng Ban** - Department hierarchy (tree view + employee assignment)
4. **Chức Vụ** - Position management (CRUD + level + department link)
5. **Vai Trò** - Role & permission management (CRUD + resource-based permissions)

### Shared Architecture
- 27 reusable components for forms, tables, dialogs, layout
- Base component with common utilities
- Service layer with Observable-wrapped axios calls
- Custom HTTP interceptors for token management
- Notification service for toast messages
- Dynamic filter/search system

### State Management
- **Angular Signals** for reactive state (no NgRx needed for this scale)
- **BehaviorSubject** for auth permissions stream
- **localStorage** for token + permissions persistence

### Authentication
- JWT-based with automatic token refresh
- Permission-based authorization
- User profile + avatar management
