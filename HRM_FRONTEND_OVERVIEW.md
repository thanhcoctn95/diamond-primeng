# HRM Mono Frontend - Comprehensive Overview

**Project:** hrm-mono-frontend  
**Version:** 20.0.0  
**Base URL:** `/Users/thanhtq/Documents/project/app-script/emb/hrm-system/hrm-mono/hrm-mono-frontend`

---

## 1. Framework & Tech Stack

### Core Framework
- **Framework:** Angular 20 (latest)
- **Language:** TypeScript 5.8.3 (strict mode)
- **Runtime:** Node.js >= 20.19.0
- **Build System:** Angular CLI v20 + tsdown
- **Port:** 4300 (dev), 8080 (production API)

### UI & Styling
- **Component Library:** PrimeNG v20 + PrimeIcons v7 + PrimeUX v1.2.1
- **CSS Framework:** Tailwind CSS v4.1.11 + tailwindcss-primeui v0.6.1
- **Theme:** Aura (dark mode support with `.app-dark` selector)
- **Animations:** @angular/animations v20 + Angular CDK v20.2.5

### HTTP & Communication
- **HTTP Client:** Axios v1.11.0 (custom wrapper)
- **Real-time:** WebSocket (@stomp/stompjs v7.3.0)
- **State Management:** RxJS v7.8.2 (observables + BehaviorSubject)

### File & Document Handling
- **Excel:** xlsx v0.18.5
- **PDF:** pdfjs-dist v5.6.205
- **Word Documents:** docx-preview v0.3.7
- **Charts:** chart.js v4.4.2

### Development Tools
- **Linting:** ESLint v9.30.1 + Prettier v3.6.2
- **Testing:** Karma v6.4.4 + Jasmine v5.8.0
- **Build Optimization:** Autoprefixer v10.4.20

---

## 2. Dependencies Summary

### Production Dependencies (13 packages)
```json
{
  "@angular/*": "^20",
  "@angular/cdk": "^20.2.5",
  "@primeuix/themes": "^1.2.1",
  "@stomp/stompjs": "^7.3.0",
  "@tailwindcss/postcss": "^4.1.11",
  "axios": "^1.11.0",
  "chart.js": "4.4.2",
  "docx-preview": "^0.3.7",
  "pdfjs-dist": "^5.6.205",
  "primeicons": "^7.0.0",
  "primeng": "^20",
  "primeclt": "^0.1.5",
  "rxjs": "~7.8.2",
  "tailwindcss-primeui": "^0.6.1",
  "tslib": "^2.8.1",
  "xlsx": "^0.18.5",
  "zone.js": "~0.15.1"
}
```

### Development Tools (9 packages)
- @angular-devkit, @angular/cli, @angular/compiler-cli
- TypeScript, ESLint, Prettier, Tailwind CSS
- Karma, Jasmine, Autoprefixer

---

## 3. Directory Structure (2-3 Levels Deep)

```
/src
├── app/
│   ├── config/                    # Configuration files
│   │   └── auth.config.ts         # Auth endpoints & storage keys
│   ├── layout/                    # Main layout components
│   │   ├── component/             # Layout UI parts (10 files)
│   │   │   ├── app.layout.ts      # Main layout wrapper
│   │   │   ├── app.topbar.ts      # Header/topbar
│   │   │   ├── app.sidebar.ts     # Sidebar navigation
│   │   │   ├── app.menu.ts        # Menu definitions
│   │   │   ├── app.configurator.ts # Theme configurator
│   │   │   └── ...
│   │   └── service/               # Layout services (2 files)
│   │       ├── layout.service.ts
│   │       └── menu-state.service.ts
│   ├── pages/                     # Feature pages (11 modules)
│   │   ├── pages.routes.ts        # Pages routing
│   │   ├── auth/                  # Authentication
│   │   ├── branches/              # Company branches
│   │   ├── departments/           # Departments
│   │   ├── employees/             # Employee management
│   │   ├── positions/             # Job positions
│   │   ├── roles/                 # Role management
│   │   ├── categories/            # Document categories
│   │   ├── documents/             # Document management
│   │   ├── chat/                  # Real-time chat
│   │   ├── tasks/                 # Task assignment
│   │   ├── notifications/         # Notifications
│   │   └── audit-logs/            # System audit logs
│   ├── shared/                    # Shared utilities & components
│   │   ├── components/            # Reusable UI components (26 components)
│   │   │   ├── custom-table/
│   │   │   ├── custom-dialog/
│   │   │   ├── custom-input/
│   │   │   ├── custom-dropdown/
│   │   │   ├── custom-date/
│   │   │   ├── custom-checkbox/
│   │   │   ├── custom-radio-group/
│   │   │   ├── custom-toggle-switch/
│   │   │   ├── custom-button/
│   │   │   ├── custom-number-input/
│   │   │   ├── custom-file-upload/
│   │   │   ├── multi-image-upload/
│   │   │   ├── avatar-upload/
│   │   │   ├── image-preview/
│   │   │   ├── image-viewer/
│   │   │   ├── file-preview/
│   │   │   ├── custom-tree/
│   │   │   ├── custom-tree-select/
│   │   │   ├── table-filter/
│   │   │   ├── common-dialog/
│   │   │   ├── common-tabs/
│   │   │   ├── custom-panel/
│   │   │   ├── message-error/
│   │   │   ├── notification-toast/
│   │   │   ├── view-dialog/
│   │   │   └── list-detail-layout/
│   │   ├── services/              # Shared services (5 files)
│   │   │   ├── base.service.ts    # Base class for API services
│   │   │   ├── common-dialog.service.ts
│   │   │   ├── file.service.ts
│   │   │   ├── notification.service.ts
│   │   │   └── tree-node-transformer.service.ts
│   │   ├── http/                  # HTTP interceptor & config
│   │   │   └── axios-client.ts    # Axios instance + token refresh logic
│   │   ├── models/                # Type definitions
│   │   ├── utils/                 # Utility functions
│   │   ├── validators/            # Custom validators
│   │   └── base.component.ts      # Base component class
│   ├── services/                  # API services (14 files)
│   │   ├── auth.service.ts        # Authentication & token management
│   │   ├── branch.service.ts
│   │   ├── department.service.ts
│   │   ├── employee.service.ts
│   │   ├── position.service.ts
│   │   ├── role.service.ts
│   │   ├── category.service.ts
│   │   ├── document.service.ts
│   │   ├── chat.service.ts        # Real-time chat API
│   │   ├── notification.service.ts
│   │   ├── audit-log.service.ts
│   │   ├── file.service.ts
│   │   ├── websocket.service.ts   # WebSocket connection management
│   │   └── token-refresh.service.ts
│   ├── guards/                    # Route guards
│   │   └── auth.guard.ts          # Authentication guard
│   ├── models/                    # Application-wide type definitions
│   ├── components/                # Global components
│   ├── app.routes.ts              # Root routing config
│   ├── app.config.ts              # Application bootstrap config
│   └── app.component.ts           # Root component
├── assets/                        # Static files (styles, images, etc.)
├── environments/                  # Environment-specific configs
│   ├── environment.ts             # Dev (localhost:8080)
│   └── environment.prod.ts        # Production
├── main.ts                        # Entry point
├── index.html                     # HTML template
└── app.config.ts                  # Global providers config
```

---

## 4. All Pages & Routes

### Root Routes (`app.routes.ts`)
- **Protected Route:** `/` (guarded by `AuthGuard`)
  - Default redirect: `/pages/branches`
- **Auth Route:** `/auth/*` (lazy-loaded)
- **Fallback:** `**` → redirect to `/`

### Pages Routes (`app/pages/pages.routes.ts`)
| Route | Component | Title (VI) | Purpose |
|-------|-----------|-----------|---------|
| `/pages/branches` | BranchesComponent | Chi nhánh | Company branch management |
| `/pages/employees` | EmployeesComponent | Nhân viên | Employee directory & management |
| `/pages/departments` | DepartmentsComponent | Phòng ban | Department organization |
| `/pages/positions` | PositionsComponent | Chức vụ | Job positions configuration |
| `/pages/categories` | CategoriesComponent | Danh mục | Document category management |
| `/pages/roles` | RolesComponent | Vai trò | Role & permission management |
| `/pages/documents` | DocumentsComponent | Tài liệu | Document management system |
| `/pages/audit-logs` | AuditLogsComponent | Nhật ký hệ thống | System audit trail |
| `/pages/chat` | ChatComponent | Tin nhắn | Real-time messaging (WebSocket) |
| `/pages/tasks` | TasksComponent | Giao việc | Task assignment & tracking |
| `/pages/notifications` | NotificationsComponent | Thông báo | System notifications |
| `/pages/` | (redirect) | — | → `/pages/branches` |

### Auth Routes (`app/pages/auth/auth.routes.ts`)
- `/auth/login` - Login page
- `/auth/logout` - Logout handler

---

## 5. Key Components

### Page Components (11 total)
1. **BranchesComponent** - Branch CRUD operations
2. **EmployeesComponent** - Employee management with filters
3. **DepartmentsComponent** - Department hierarchy
4. **PositionsComponent** - Position/job role management
5. **RolesComponent** - Role-based access control (RBAC)
6. **CategoriesComponent** - Document categorization
7. **DocumentsComponent** - Document upload, preview, download
8. **ChatComponent** - WebSocket-based real-time messaging
9. **TasksComponent** - Task creation & assignment
10. **AuditLogsComponent** - System event logging
11. **NotificationsComponent** - User notifications display

### Shared Components (26 reusable UI components)

#### Form Controls
- `CustomInputComponent` - Text input wrapper
- `CustomDropdownComponent` - Dropdown/select wrapper
- `CustomCheckboxComponent` - Checkbox wrapper
- `CustomRadioGroupComponent` - Radio button group
- `CustomToggleSwitchComponent` - Toggle switch
- `CustomDateComponent` - Date picker wrapper
- `CustomNumberInputComponent` - Number input wrapper

#### Data Display & Tables
- `CustomTableComponent` - Advanced data table with sorting, pagination, filters
- `TableFilterComponent` - Filter UI for tables
- `CustomTreeComponent` - Tree view with selection
- `CustomTreeSelectComponent` - Tree-based dropdown selector

#### File & Image Handling
- `CustomFileUploadComponent` - File upload with validation
- `MultiImageUploadComponent` - Multiple image upload
- `AvatarUploadComponent` - Profile picture upload
- `ImagePreviewComponent` - Image preview modal
- `ImageViewerComponent` - Full-screen image viewer
- `FilePreviewComponent` - Document preview (PDF, DOCX, etc.)

#### Dialogs & Modals
- `CommonDialogComponent` - Reusable dialog/modal
- `CustomDialogComponent` - Alternative dialog implementation
- `ViewDialogComponent` - Read-only view modal
- `MessageErrorComponent` - Error message display

#### Layout & Organization
- `CommonTabsComponent` - Tab container
- `CustomPanelComponent` - Collapsible panel
- `ListDetailLayoutComponent` - Master-detail layout pattern
- `NotificationToastComponent` - Toast notifications

---

## 6. Services & API Integration

### Core Services

#### Authentication (`auth.service.ts`)
- **Methods:**
  - `login(credentials: LoginRequest): Observable<LoginResponse>` - User login
  - `logout()` - Clear tokens & navigate to login
  - `refreshToken(): Observable<TokenResponse>` - Refresh expired token
  - `getAccessToken(): string | null` - Retrieve stored access token
  - `isTokenExpired(): boolean` - Check token expiration
  - `permissions$: BehaviorSubject<string[]>` - Permission list observable
- **Token Storage Keys:** `access_token`, `refresh_token`, `permissions`, `roles`, `menu`
- **Token Refresh Config:**
  - Expiry buffer: 60 seconds
  - Refresh interval: 5 minutes

#### Entity Services (11 total)
| Service | Endpoints | Purpose |
|---------|-----------|---------|
| `branch.service.ts` | `/branches` | Branch CRUD |
| `employee.service.ts` | `/employees` | Employee management |
| `department.service.ts` | `/departments` | Department CRUD |
| `position.service.ts` | `/positions` | Position management |
| `role.service.ts` | `/roles` | Role management |
| `category.service.ts` | `/categories` | Category CRUD |
| `document.service.ts` | `/documents` | Document upload/download |
| `chat.service.ts` | `/messages` | Chat API + WebSocket |
| `notification.service.ts` | `/notifications` | User notifications |
| `audit-log.service.ts` | `/audit-logs` | System audit trail |
| `file.service.ts` | `/files` | File upload/download utility |

#### Utility Services
- **BaseService** (`base.service.ts`) - Base class with URL param builder
- **CommonDialogService** (`common-dialog.service.ts`) - Dialog creation helper
- **NotificationService** (`notification.service.ts`) - Toast notifications
- **TreeNodeTransformerService** - Tree structure transformation
- **WebSocketService** - WebSocket connection management
- **TokenRefreshService** - Token auto-refresh logic

### HTTP Client Configuration

#### Axios Client (`axios-client.ts`)
- **Base URL:** `{apiBaseUrl}/api/v1` (from environment)
- **Default Headers:**
  ```
  Accept: application/json
  Content-Type: application/json
  ```
- **Features:**
  - Token injection in request interceptor
  - Automatic token refresh on 401 response
  - Failed request queue during token refresh
  - No credentials in CORS requests (`withCredentials: false`)

#### Request/Response Handling
```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  error: unknown;
  traceId: string;
  timestamp: string;
}
```

#### Token Refresh Flow
1. Request fails with 401
2. If not already refreshing, initiate refresh request
3. Queue subsequent failed requests
4. On successful refresh, retry queued requests with new token
5. On refresh failure, redirect to login

---

## 7. Authentication & Security

### Auth Guard (`auth.guard.ts`)
- Checks for valid access token before route activation
- Auto-refreshes expired tokens if possible
- Redirects to `/auth/login` if token invalid/expired

### Auth Configuration (`auth.config.ts`)
```typescript
{
  endpoints: {
    login: '/auth/login',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
    me: '/auth/me'
  },
  storage: {
    accessToken: 'access_token',
    refreshToken: 'refresh_token',
    permissions: 'permissions',
    roles: 'roles',
    menu: 'menu'
  },
  tokenRefresh: {
    expiryBufferSeconds: 60,
    refreshIntervalMs: 300000  // 5 minutes
  }
}
```

### Permission System
- Permissions stored in localStorage as JSON array
- Accessible via `AuthService.permissions$` observable
- Used for feature-flag and UI element visibility

---

## 8. Environment Configuration

### Development (`environment.ts`)
```typescript
{
  production: false,
  apiBaseUrl: "http://localhost:8080"
}
```

### Production (`environment.prod.ts`)
```typescript
{
  production: true,
  apiBaseUrl: ""  // Relative to hosting origin
}
```

### Build Configuration (`angular.json`)
- **Output Path:** `dist/hrm-mono-frontend`
- **Entry Point:** `src/index.html`
- **Main Bundle:** `src/main.ts`
- **Styles:** 
  - `src/assets/tailwind.css`
  - `src/assets/styles.scss`
- **Inline Styles Language:** SCSS
- **Scripts:** None (all JS bundled)

---

## 9. Application Bootstrap (`app.config.ts`)

```typescript
appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes, ...),     // Routing with scroll restoration
    provideAnimationsAsync(),           // Async animations
    provideHttpClient(...),             // HTTP client with interceptors
    providePrimeNG({
      theme: { 
        preset: Aura, 
        options: { 
          darkModeSelector: '.app-dark' 
        } 
      }
    }),
    MessageService,                     // Toast notifications
    DialogService                       // Dynamic dialog creation
  ]
}
```

---

## 10. Available Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| `npm start` | `ng serve --port 4300` | Start dev server on port 4300 |
| `npm run build` | `ng build` | Production build |
| `npm run watch` | `ng build --watch --configuration development` | Development watch build |
| `npm run test` | `ng test` | Run Karma tests |
| `npm run format` | `prettier --write ...` | Format code with Prettier |

---

## 11. Build Output

- **Output Directory:** `dist/hrm-mono-frontend/`
- **Build Features:**
  - Output hashing for cache busting (production)
  - Source maps in development
  - Minification & optimization in production
- **Build Command:** `npm run build`

---

## 12. Key Architectural Patterns

### 1. **Standalone Components** (Angular 20 feature)
All components use `standalone: true` — no NgModules required

### 2. **Lazy Loading**
- Pages route lazy-loaded via `loadChildren`
- Auth routes lazy-loaded separately
- Reduces initial bundle size

### 3. **Observable Patterns**
- RxJS `BehaviorSubject` for state management
- `switchMap`, `catchError` for async operations
- Automatic subscription management with `async` pipe

### 4. **Service Layer**
- **BaseService** provides shared URL parameter building
- Each entity (branch, employee, etc.) has dedicated service
- Services extend `BaseService` for consistency

### 5. **Component Reusability**
- 26 shared components in `shared/components/`
- Consistent props interface across custom components
- Dialog/modal service for dynamic component rendering

### 6. **Interceptor Pattern**
- Axios request/response interceptors for auth handling
- Automatic token refresh without component code
- Queue management for concurrent requests during refresh

---

## 13. Form Controls & Validation

### Custom Form Components
All custom form controls wrap PrimeNG components with consistent API:
- **Inputs:** text, number, date, dropdown, checkbox, radio, toggle
- **File Handling:** file upload, multi-image, avatar
- **Advanced:** tree select, date range, number spinner

### Validation
- Custom validators in `shared/validators/`
- Reactive Forms approach (TypeScript-first)
- Form validation before API submission

---

## 14. File & Document Support

### Supported File Types
- **Excel:** `.xlsx` (read/write via `xlsx` library)
- **PDF:** `.pdf` (preview via `pdfjs-dist`)
- **Word:** `.docx` (preview via `docx-preview`)
- **Charts:** Data visualization via `chart.js`

### File Services
- **File Upload/Download:** `file.service.ts`
- **Document Management:** `document.service.ts`
- **Preview System:** `FilePreviewComponent`, `ImageViewerComponent`

---

## 15. Real-time Features

### WebSocket Integration
- **Library:** `@stomp/stompjs` v7.3.0
- **Use Cases:**
  - Real-time chat messaging (`ChatComponent`)
  - Live notifications
  - System event broadcasting

### Services
- `websocket.service.ts` - Connection management
- `chat.service.ts` - Chat API + WebSocket
- `notification.service.ts` - Notification handling

---

## 16. Deployment

### Docker Support
- `Dockerfile` present for containerization
- `nginx.conf` for reverse proxy configuration
- Relative API base URL for flexible deployment

### Build Command
```bash
npm run build
```

### Output
- Static files in `dist/hrm-mono-frontend/`
- Ready for Nginx/Apache/CDN deployment

---

## 17. Quick Links to Key Files

| Component | File Path |
|-----------|-----------|
| Root Routes | `/src/app.routes.ts` |
| Pages Routes | `/src/app/pages/pages.routes.ts` |
| Auth Config | `/src/app/config/auth.config.ts` |
| Auth Service | `/src/app/services/auth.service.ts` |
| HTTP Client | `/src/app/shared/http/axios-client.ts` |
| Auth Guard | `/src/app/guards/auth.guard.ts` |
| Base Service | `/src/app/shared/services/base.service.ts` |
| Environment (Dev) | `/src/environments/environment.ts` |
| Environment (Prod) | `/src/environments/environment.prod.ts` |
| App Config | `/src/app.config.ts` |
| Angular Config | `/angular.json` |
| Package Config | `/package.json` |

---

## 18. Summary Statistics

| Metric | Count |
|--------|-------|
| Page Components | 11 |
| Shared UI Components | 26 |
| API Services | 14 |
| Utility Services | 5 |
| Route Groups | 2 (main + auth) |
| Production Dependencies | 13 |
| Dev Dependencies | 9 |
| Total Shared Models | 18 types |
| Layout Components | 10 |

---

**Generated:** 2025-04-14  
**Framework Version:** Angular 20  
**Status:** Production-Ready
