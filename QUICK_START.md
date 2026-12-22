# HRM Frontend - Quick Start Guide

## Project Overview
- **Framework:** Angular 20 (Standalone Components + Signals)
- **Package Manager:** npm
- **Development Port:** 4300
- **Backend URL:** http://localhost:8000

---

## Quick Setup

```bash
# Install dependencies
npm install

# Start development server
npm start
# Runs on http://localhost:4300

# Build for production
npm run build

# Run tests
npm test

# Format code
npm run format

# Lint code
npx eslint .
```

---

## Project Structure

```
admin-ui/
├── src/app/
│   ├── pages/              # Feature modules
│   │   ├── branches/
│   │   ├── employees/
│   │   ├── departments/
│   │   ├── positions/
│   │   ├── roles/
│   │   └── pages.routes.ts
│   ├── services/           # API services (19 files)
│   ├── shared/             # Shared components, services, utilities
│   │   ├── components/     # 27 reusable UI components
│   │   ├── services/       # NotificationService, CommonDialogService, etc.
│   │   ├── http/           # Axios client with interceptors
│   │   └── utils/          # Helpers (date, validators, etc.)
│   ├── models/             # Data interfaces
│   ├── guards/             # Route guards
│   └── config/             # Configuration (auth.config.ts)
├── src/environments/       # Environment configs
└── src/assets/            # Static resources
```

---

## The 5 Key Modules (Nhân Sự)

### 1. Chi Nhánh (Branches)
- **URL:** `/pages/branches`
- **Component:** `src/app/pages/branches/`
- **Service:** `BranchService`
- **Features:** CRUD + Status toggle
- **API:** `GET/POST/PUT/DELETE /branches`

### 2. Nhân Viên (Employees)
- **URL:** `/pages/employees`
- **Component:** `src/app/pages/employees/`
- **Service:** `EmployeeService`
- **Features:** CRUD + Face recognition + Role assignment + Pagination
- **API:** `GET/POST/PUT/DELETE /employees`, `POST /employees/with-face`, `POST /employees/{id}/face`

### 3. Phòng Ban (Departments)
- **URL:** `/pages/departments`
- **Component:** `src/app/pages/departments/`
- **Service:** `DepartmentService`
- **Features:** Tree view + Employee assignment + Sub-departments
- **API:** `GET/POST/PUT/DELETE /departments`, `GET /departments/{id}/tree`, `GET /departments/branch/{branchId}`

### 4. Chức Vụ (Positions)
- **URL:** `/pages/positions`
- **Component:** `src/app/pages/positions/`
- **Service:** `PositionService`
- **Features:** CRUD + Level + Department link
- **API:** `GET/POST/PUT/DELETE /positions`

### 5. Vai Trò (Roles)
- **URL:** `/pages/roles`
- **Component:** `src/app/pages/roles/`
- **Service:** `RoleService`
- **Features:** CRUD + Permission management (hierarchical by resource)
- **API:** `GET/POST/PUT/DELETE /roles`

---

## Key Components to Know

### Shared Form Components
- `custom-input` - Text field
- `custom-date` - Date picker
- `custom-dropdown` - Select dropdown
- `custom-checkbox` - Checkbox
- `custom-toggle-switch` - Toggle
- `custom-file-upload` - File uploader
- `custom-number-input` - Number field
- `custom-radio-group` - Radio buttons

### Shared Display Components
- `custom-table` - Data table with lazy loading, pagination, sorting
- `custom-dialog` - Modal dialog
- `custom-panel` - Container with collapsible header
- `custom-button` - Styled button
- `custom-tree` - Tree view
- `table-filter` - Dynamic filter panel

### Layout Components
- `list-detail-layout` - Two-column responsive layout

---

## Common Tasks

### Add a Filter to a Table
```typescript
// In component ngOnInit()
this.filterConfig = {
  filters: [
    {
      key: 'search',
      label: 'Từ khoá',
      type: 'text',
      placeholder: 'Nhập...',
      onChange: (value) => this.filterSearch = value
    }
  ],
  controls: [COMMON_CONTROLS.RESET(), COMMON_CONTROLS.SEARCH()],
  search: () => this.loadData(),
  reset: () => this.onReset()
};
```

### Load Data with Pagination
```typescript
this.service.search({
  search: this.filterSearch,
  page: this.currentPage,
  size: this.pageSize
}).subscribe({
  next: (response) => {
    this.data.set(response.data?.content || []);
    this.totalRecords = response.data?.totalElements || 0;
  }
});
```

### Show Notification
```typescript
this.notificationService.success('Thành công!');
this.notificationService.error('Lỗi!');
this.notificationService.warn('Cảnh báo!');
this.notificationService.info('Thông báo!');
```

### Confirm Action Before Delete
```typescript
const confirmed = await this.commonDialogService.confirmDelete({
  title: 'Xác nhận xoá',
  message: 'Bạn có chắc chắn muốn xoá?'
});
if (confirmed) {
  // Proceed with deletion
}
```

### Toggle Status
```typescript
async toggleStatus(item: any) {
  const newStatus = item.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
  const confirmed = await this.commonDialogService.confirmDelete({
    title: 'Xác nhận',
    message: `Thay đổi trạng thái thành "${newStatus}"?`
  });
  if (confirmed) {
    this.service.update(item.id, { status: newStatus }).subscribe(...);
  }
}
```

---

## Authentication Flow

### Login Page
- User enters username/password
- Submits to `/auth/login`
- Returns `{ accessToken, refreshToken }`
- Auto-refresh on 401/403 errors

### Token Refresh
- Automatic via interceptor
- 60-second buffer before expiry
- Queues failed requests during refresh
- Redirects to login on refresh failure

### Authorization
- Permissions stored in localStorage
- Component-level checks
- API enforces server-side

---

## API Response Format

All API responses follow this format:

```typescript
{
  "success": true,
  "data": { /* actual data */ },
  "error": null,
  "traceId": "abc-123",
  "timestamp": "2024-04-09T..."
}
```

For paginated responses:

```typescript
{
  "success": true,
  "data": {
    "content": [...],
    "page": 0,
    "size": 10,
    "totalElements": 100,
    "totalPages": 10,
    "first": true,
    "last": false
  }
}
```

---

## Environmental Variables

**Development:** `/src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8000'
};
```

**Production:** `/src/environments/environment.prod.ts`
```typescript
export const environment = {
  production: true,
  apiBaseUrl: 'https://api.production.com'
};
```

---

## Styling

- **Tailwind CSS 4** for utilities
- **PrimeNG 20** for components
- **PrimeIcons** for icons (`pi pi-*`)
- Each component has local `.scss` file

### Common Tailwind Classes
- Spacing: `gap-2`, `p-4`, `m-2`
- Layout: `flex`, `grid`, `md:grid-cols-2`
- Text: `text-sm`, `font-semibold`, `text-gray-700`
- Colors: `text-primary`, `bg-success`, `border-danger`

---

## Debugging Tips

1. **Check Network Tab** - Verify API calls and responses
2. **Browser Console** - Look for errors
3. **Angular DevTools** - Check component state (Signals)
4. **localStorage** - View stored tokens/permissions
5. **Network Interceptor** - All requests logged in axios

---

## Common Issues

### Token Not Being Sent
- Check localStorage for `access_token`
- Verify token is not "null" or "undefined"
- Check request headers in Network tab

### 401/403 Errors
- Token may be expired
- Refresh token might be invalid
- Check `/auth/refresh` endpoint

### CORS Errors
- Verify backend is running
- Check `apiBaseUrl` in environment config
- Ensure backend CORS is configured

### Component Not Updating
- Make sure Signal is updated: `signal.set(newValue)`
- Check if subscription is active
- Verify change detection is triggered

---

## File Locations

| Feature | Component | Service | Model | Route |
|---------|-----------|---------|-------|-------|
| Branches | `pages/branches/branches.component.ts` | `BranchService` | `branch.ts` | `/pages/branches` |
| Employees | `pages/employees/employees.component.ts` | `EmployeeService` | `employee.ts` | `/pages/employees` |
| Departments | `pages/departments/departments.component.ts` | `DepartmentService` | `department.ts` | `/pages/departments` |
| Positions | `pages/positions/positions.component.ts` | `PositionService` | `position.ts` | `/pages/positions` |
| Roles | `pages/roles/roles.component.ts` | `RoleService` | `role.ts` | `/pages/roles` |

---

## Resources

- [Angular Documentation](https://angular.io/docs)
- [Signals Guide](https://angular.io/guide/signals)
- [PrimeNG Documentation](https://primeng.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [RxJS](https://rxjs.dev/)

---

## Support

For questions or issues, check:
1. FRONTEND_ANALYSIS.md - Detailed technical documentation
2. Component code and comments
3. Network tab for API issues
4. Angular console for errors
