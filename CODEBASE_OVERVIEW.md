# Angular Frontend Codebase Overview

**Generated:** 2026-04-09  
**Project:** HRM System - Admin UI  
**Path:** `/Users/thanhtq/Documents/project/app-script/emb/hrm-system/admin-ui/src/app`

---

## 📚 Documentation Files

This codebase has comprehensive documentation:

1. **COMPONENT_INVENTORY.md** (31 KB)
   - Complete inventory of all 22 shared components
   - Detailed API documentation (inputs, outputs, methods)
   - Service documentation (5 services)
   - Model/interface definitions
   - Base component utilities

2. **COMPONENT_USAGE_EXAMPLES.md** (21 KB)
   - Practical code examples for each component
   - TypeScript & HTML templates
   - Complete page example
   - Import checklist
   - Common patterns & workflows

---

## 🎯 Quick Start

### For New Component Usage:
1. Read **COMPONENT_INVENTORY.md** for component API
2. Check **COMPONENT_USAGE_EXAMPLES.md** for real examples
3. Copy-paste example code and adapt to your needs

### For New Page Creation:
1. Use **ListDetailLayoutComponent** as page wrapper
2. Add **TableFilterComponent** for search/filters
3. Add **CustomTableComponent** for data display
4. Add **CustomDialogComponent** for edit dialogs
5. See section 7 in COMPONENT_USAGE_EXAMPLES.md for complete example

---

## 🏗️ Architecture at a Glance

### Component Hierarchy
```
ListDetailLayoutComponent
├── slot="left" → CustomPanelComponent
│   └── TableFilterComponent
├── slot="right" → CustomPanelComponent
│   └── CustomTableComponent
└── slot="filter-drawer" → TableFilterComponent (mobile)
```

### Data Flow (Typical Page)
```
Page Component
  ├── Form: FormGroup
  ├── Filter Config: FilterAndControlConfig
  ├── Table Config: TableConfig
  └── Services:
      ├── EmployeeService (data access)
      ├── CommonDialogService (dialogs)
      └── NotificationService (notifications)
```

### Key Base Classes
```
BaseComponent (abstract)
  ├── Date utilities
  ├── Table config helpers
  ├── Form validation helpers
  ├── API error handling
  └── UI helpers (icon normalization, etc.)
```

---

## 📦 Component Categories

### Form Input Components (5)
- `CustomInputComponent` - Text/Number/Password/Textarea
- `CustomDateComponent` - Date/DateTime picker
- `CustomDropdownComponent` - Single/Multi-select
- `CustomCheckboxComponent` - Binary checkbox
- `CustomTreeSelectComponent` - Tree-based multi-select

### Data Display (2)
- `CustomTableComponent` - Advanced table with images, lazy load
- `TableFilterComponent` - Flexible filter UI

### Dialog Components (3)
- `CustomDialogComponent` - Modal with Save/Cancel
- `CommonDialogComponent` - Dynamic dialogs
- `ViewDialogComponent` - Read-only data view

### File Upload (5)
- `AvatarUploadComponent` - Circular avatar
- `CustomFileUploadComponent` - Drag-drop single file
- `MultiImageUploadComponent` - Grid-based multi-image
- `ImagePreviewComponent` - Thumbnail with hover
- `ImageViewerComponent` - Full-size viewer

### Layout & UI (7)
- `ListDetailLayoutComponent` - 2-column responsive layout
- `CustomPanelComponent` - Collapsible panel
- `CommonTabsComponent` - Tabbed interface
- `CustomButtonComponent` - Styled button
- `MessageErrorCustomComponent` - Error display
- `NotificationToastComponent` - Toast notifications
- `CustomTreeComponent` - Tree with search & selection

**Total: 22 components**

---

## 🛠️ Services (5)

### CommonDialogService
- `confirm()` - Confirmation dialog
- `confirmDelete()` - Delete confirmation
- `view()` - Data view dialog

### NotificationService
- `success()`, `error()`, `warn()`, `info()`
- Toast notifications with customizable duration

### FileService
- `upload()` - Single file upload
- `uploadMultiple()` - Batch upload
- `delete()` - Delete by ID
- `loadAsBlob()` - Load authenticated file as blob URL

### TreeNodeTransformerService
- `transformToTreeNode()` - API item → TreeNode
- `transformArrayToTreeNodes()` - Array → TreeNodes
- `extractSelectedValues()` - Get selected node values

### BaseService (Abstract)
- `buildSearchParams()` - Build URL search params with formatting

---

## 📋 Key Models

### Dialog Models (`/shared/models/dialog.model.ts`)
- `DialogButton` - Button configuration
- `ViewField` - Field display config (text, tag, date, code, html)
- `ViewPanel` - Panel grouping config
- `DialogResult<T>` - Generic result type
- Preset constants: `DIALOG_ICONS`, `DIALOG_ICON_COLORS`

### Table Filter Models (`/shared/models/table-filter.model.ts`)
- `FilterOption` - Individual filter field config
  - 8 types: text, select, date, dateRange, multiSelect, numberTwo, timeTwo, treeSelect, checkbox
- `FilterControlOption` - Control button config
- `FilterAndControlConfig` - Complete filter+controls
- Preset templates: `COMMON_FILTERS`, `COMMON_CONTROLS`

---

## 💾 File Upload Capabilities

### Single File Upload
```typescript
const response = await this.fileService.upload(file, 'module-name');
// Returns: { id, fileName, fileSize, contentType, uploadedBy, createdAt }
```

### Multiple Files
```typescript
const responses = await this.fileService.uploadMultiple(files, 'module-name');
```

### Authenticated Image Loading
```typescript
const blobUrl = await this.fileService.loadAsBlob(serverFileUrl);
// blobUrl can be used in <img src> immediately
```

### Features
- Drag-drop support
- File type & size validation
- Preview generation
- Blob URL caching for authenticated files
- Auto cleanup on component destroy

---

## 🎨 UI Features

### Responsive Design
- Grid-based layout (12 columns via Tailwind)
- Mobile-aware filter drawer
- Responsive table with frozen columns
- Flexible width components

### Data Formatting
- **Date:** Custom formats (dd/MM/yyyy, HH:mm, etc.)
- **Currency:** Vietnamese number format (vi-VN)
- **Numbers:** Formatted with thousand separators
- **Boolean:** Tag display (Có/Không in Vietnamese)
- **Image:** Lazy loading with blob caching
- **Text:** Truncation with ellipsis

### Accessibility
- Form labels with required indicators (*)
- Error messages tied to form controls
- Tooltip support on hover
- Keyboard navigation support
- ARIA labels on interactive elements

---

## 🔧 Configuration Examples

### Table Configuration
```typescript
const tableConfig = this.getDefaultTableConfig({
  rows: 10,
  lazy: true,
  totalRecords: 0,
  rowsPerPageOptions: [10, 50, 100],
  globalFilterFields: ['name', 'email'],
  showGridlines: true,
  resizableColumns: true,
  columnResizeMode: 'fit'
});
```

### Filter Configuration
```typescript
const filterConfig: FilterAndControlConfig = {
  filters: [
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'status', label: 'Status', type: 'select', ... }
  ],
  controls: [
    { type: 'search', severity: 'primary' },
    { type: 'reset', outlined: true }
  ],
  autoSearch: true,
  autoSearchDebounce: 500
};
```

### Column Definition
```typescript
const columns = [
  { field: 'id', header: 'ID', type: 'text', frozen: true },
  { field: 'name', header: 'Name', type: 'text' },
  { field: 'hireDate', header: 'Hire Date', type: 'date', dateFormat: 'dd/MM/yyyy' },
  { field: 'salary', header: 'Salary', type: 'currency', currencyCode: 'VND' },
  { field: 'avatar', header: 'Avatar', type: 'image', imageSrc: (item) => item.avatarUrl },
  { field: 'status', header: 'Status', type: 'tag' }
];
```

---

## 🚀 Common Patterns

### 1. List Page with Filters
```html
<app-list-detail-layout>
  <div slot="left">
    <app-table-filter [config]="filterConfig" (search)="onSearch($event)"></app-table-filter>
  </div>
  <div slot="right">
    <app-custom-table [columns]="columns" [data]="items" (lazyLoad)="loadData($event)"></app-custom-table>
  </div>
  <div slot="filter-drawer">
    <app-table-filter [config]="filterConfig" (search)="onSearch($event)"></app-table-filter>
  </div>
</app-list-detail-layout>
```

### 2. Edit Dialog
```html
<app-custom-dialog [(visible)]="showDialog" header="Edit" (save)="onSave()" (cancel)="onCancel()">
  <form [formGroup]="form">
    <app-custom-input [form]="form" controlName="name" label="Name" required></app-custom-input>
    <app-custom-date [form]="form" controlName="date" label="Date"></app-custom-date>
    <app-custom-dropdown [form]="form" controlName="status" label="Status" [options]="statuses"></app-custom-dropdown>
  </form>
</app-custom-dialog>
```

### 3. Confirm & Delete
```typescript
this.dialogService.confirmDelete({ message: 'Delete this item?' }).then(confirmed => {
  if (confirmed) {
    this.service.delete(item.id).subscribe(() => {
      this.notificationService.success('Deleted successfully');
      this.loadData();
    });
  }
});
```

### 4. File Upload
```typescript
onFileSelected(event: FileUploadResult) {
  this.fileService.upload(event.file, 'documents').subscribe(response => {
    this.fileUrl = response.data.fileUrl;
    this.notificationService.success('File uploaded');
  });
}
```

---

## 📖 Where to Find Things

| Need | Location |
|------|----------|
| Component API | COMPONENT_INVENTORY.md (Section 1) |
| Usage Examples | COMPONENT_USAGE_EXAMPLES.md (Sections 1-7) |
| Services | COMPONENT_INVENTORY.md (Section 3) |
| Models/Interfaces | COMPONENT_INVENTORY.md (Section 2) |
| Base Component | COMPONENT_INVENTORY.md (Section 4) |
| Page Examples | `/pages/` directory (30+ examples) |
| Shared Code | `/shared/` directory |
| Form Validators | `/shared/validators/common-validators.ts` |
| Date Utils | `/shared/utils/date.util.ts` |
| URL Params Builder | `/shared/utils/url-params.util.ts` |
| HTTP Client | `/shared/http/axios-client.ts` |

---

## ✅ Best Practices

### Component Usage
- ✅ Use `BaseComponent` for all page components
- ✅ Import standalone components in `imports: []`
- ✅ Use `ControlValueAccessor` for form inputs
- ✅ Always provide error messages with `MessageErrorCustomComponent`

### Services
- ✅ Inject `CommonDialogService` for dialogs
- ✅ Inject `NotificationService` for toast messages
- ✅ Use `BaseService.buildSearchParams()` for API queries
- ✅ Use `TreeNodeTransformerService` for tree data

### Forms
- ✅ Inherit from `BaseComponent` for validation helpers
- ✅ Use `applyServerValidationErrors()` for API errors
- ✅ Use `handleApiErrorCommon()` for error handling
- ✅ Mark required fields with asterisk (*)

### Tables
- ✅ Use `getDefaultTableConfig()` for defaults
- ✅ Enable lazy loading for large datasets
- ✅ Use column types for automatic formatting
- ✅ Use frozen columns for IDs/actions

### Dialogs
- ✅ Use `CustomDialogComponent` for edit dialogs
- ✅ Use `CommonDialogService.view()` for read-only view
- ✅ Use `CommonDialogService.confirmDelete()` for delete confirmation
- ✅ Always show loading state during save

---

## 🔗 Related Documentation

- **PrimeNG Docs**: Components use PrimeNG 18+
- **Angular Docs**: Standalone components, reactive forms, signals
- **Tailwind CSS**: Used for responsive layout & utility classes
- **RxJS**: For async operations in services

---

## 📝 Version Info

- **Angular:** v18+ (standalone components)
- **PrimeNG:** 18+
- **TypeScript:** 5.x with strict mode
- **Tailwind CSS:** 3.x
- **RxJS:** 7.x

---

## 🤝 Contributing

When adding new components:
1. Create in `/shared/components/<component-name>/`
2. Make standalone (add `standalone: true`)
3. Implement `ControlValueAccessor` if it's a form input
4. Add documentation to COMPONENT_INVENTORY.md
5. Add usage example to COMPONENT_USAGE_EXAMPLES.md
6. Test with multiple pages for consistency

---

## 📞 Support

For questions on:
- **Component API** → Check COMPONENT_INVENTORY.md Section 1
- **How to use** → Check COMPONENT_USAGE_EXAMPLES.md
- **Page examples** → Browse `/pages/` directory
- **Base utilities** → Check COMPONENT_INVENTORY.md Section 4

