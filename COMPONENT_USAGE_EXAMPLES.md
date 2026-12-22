# Angular Shared Components - Usage Examples

## Quick Reference Guide

This document shows practical examples of how to use each shared component.

---

## 1. FORM INPUTS

### CustomInputComponent
```html
<!-- Basic text input -->
<app-custom-input 
  id="username"
  label="Username"
  placeholder="Enter username"
  [(ngModel)]="formData.username">
</app-custom-input>

<!-- With form control -->
<app-custom-input 
  id="email"
  [form]="form"
  controlName="email"
  label="Email"
  type="email"
  required="true">
</app-custom-input>

<!-- Textarea with auto-resize -->
<app-custom-input 
  id="description"
  label="Description"
  type="textarea"
  [autoResize]="true"
  placeholder="Enter description...">
</app-custom-input>

<!-- Password input -->
<app-custom-input 
  id="password"
  label="Password"
  type="password"
  placeholder="Enter password">
</app-custom-input>
```

### CustomDateComponent
```html
<!-- Date only -->
<app-custom-date
  id="birthDate"
  label="Birth Date"
  [minDate]="minDate"
  [maxDate]="maxDate"
  (change)="onDateChange($event)">
</app-custom-date>

<!-- Date + Time -->
<app-custom-date
  id="appointmentTime"
  label="Appointment"
  [showTime]="true"
  [hourFormat]="24"
  format="dd/mm/yy"
  timeFormat="HH:mm">
</app-custom-date>

<!-- With form control -->
<app-custom-date
  [form]="form"
  controlName="fromDate"
  label="From Date">
</app-custom-date>
```

### CustomDropdownComponent
```html
<!-- Single select -->
<app-custom-dropdown
  id="department"
  label="Department"
  placeholder="Select department"
  [options]="departments"
  labelField="displayName"
  valueField="id"
  [showClear]="true"
  [(ngModel)]="selectedDepartment">
</app-custom-dropdown>

<!-- Multi-select -->
<app-custom-dropdown
  id="roles"
  label="Roles"
  [options]="availableRoles"
  [multiple]="true"
  [showClear]="true"
  [filter]="true"
  filterPlaceholder="Search roles..."
  (onChange)="onRolesChange($event)">
</app-custom-dropdown>

<!-- With async options -->
<app-custom-dropdown
  [form]="form"
  controlName="branch"
  label="Branch"
  [options]="branches$ | async"
  [filter]="true"
  (onFilter)="onBranchSearch($event)">
</app-custom-dropdown>
```

### CustomCheckboxComponent
```html
<!-- Binary checkbox -->
<app-custom-checkbox
  id="active"
  label="Active"
  [(ngModel)]="isActive">
</app-custom-checkbox>

<!-- In form -->
<app-custom-checkbox
  [form]="form"
  controlName="isApproved"
  label="Approved"
  [disabled]="!canApprove">
</app-custom-checkbox>
```

### CustomTreeSelectComponent
```html
<!-- Tree-based multi-select -->
<app-custom-tree-select
  label="Select Departments"
  [options]="departmentTree"
  selectionMode="checkbox"
  display="chip"
  [filter]="true"
  [(ngModel)]="selectedDepts"
  (modelChange)="onDeptSelect($event)">
</app-custom-tree-select>
```

---

## 2. DATA DISPLAY

### CustomTableComponent
```html
<!-- Basic table with lazy loading -->
<app-custom-table
  [columns]="columns"
  [data]="employees"
  [config]="tableConfig"
  [selectedItems]="selectedEmployees"
  (lazyLoad)="onLazyLoad($event)"
  (selectedItemsChange)="onSelectionChange($event)"
  (edit)="onEdit($event)"
  (delete)="onDelete($event)">
</app-custom-table>

<!-- With custom templates -->
<app-custom-table
  [columns]="columns"
  [data]="data"
  [config]="tableConfig"
  (lazyLoad)="loadData($event)">
  
  <!-- Custom header -->
  <ng-template #headerTemplate>
    <div class="flex justify-between">
      <span>Employee List</span>
      <button>Export</button>
    </div>
  </ng-template>

  <!-- Custom actions -->
  <ng-template #actionsTemplate let-item="rowData">
    <button (click)="edit(item)">Edit</button>
    <button (click)="view(item)">View</button>
    <button (click)="delete(item)">Delete</button>
  </ng-template>
</app-custom-table>
```

**Component TypeScript:**
```typescript
export class EmployeeListComponent extends BaseComponent {
  employees: Employee[] = [];
  selectedEmployees: Employee[] = [];
  
  columns = [
    { field: 'id', header: 'ID', type: 'text', frozen: true },
    { field: 'fullName', header: 'Name', type: 'text' },
    { field: 'email', header: 'Email', type: 'text' },
    { field: 'departmentName', header: 'Department', type: 'text' },
    { field: 'hireDate', header: 'Hire Date', type: 'date', dateFormat: 'dd/MM/yyyy' },
    { field: 'salary', header: 'Salary', type: 'currency', currencyCode: 'VND' },
    { field: 'avatar', header: 'Avatar', type: 'image', imageSrc: (item) => item.avatarUrl },
    { field: 'status', header: 'Status', type: 'tag' }
  ];

  tableConfig = this.getDefaultTableConfig({
    rows: 10,
    lazy: true,
    totalRecords: 0
  });

  onLazyLoad(event: any) {
    const params = {
      page: event.first / event.rows,
      pageSize: event.rows,
      sort: event.sortField ? `${event.sortField},${event.sortOrder > 0 ? 'asc' : 'desc'}` : ''
    };
    
    this.employeeService.getEmployees(params).subscribe(response => {
      this.employees = response.data;
      this.tableConfig.totalRecords = response.totalElements;
    });
  }
}
```

### TableFilterComponent
```html
<!-- Filter with controls -->
<app-table-filter
  [config]="filterConfig"
  [initialValues]="filterValues"
  (search)="onSearch($event)"
  (reset)="onReset()"
  (export)="onExport($event)">
</app-table-filter>
```

**Component TypeScript:**
```typescript
export class EmployeeListComponent extends BaseComponent {
  filterConfig: FilterAndControlConfig = {
    filters: [
      { key: 'name', label: 'Name', type: 'text', placeholder: 'Search name...' },
      { 
        key: 'department', 
        label: 'Department', 
        type: 'select',
        dropdownConfig: {
          options: this.departments,
          optionLabel: 'displayName',
          optionValue: 'id',
          filter: true
        }
      },
      { key: 'hireDate', label: 'Hire Date', type: 'date' },
      { 
        key: 'status', 
        label: 'Status', 
        type: 'select',
        dropdownConfig: {
          options: [
            { id: 'active', displayName: 'Active' },
            { id: 'inactive', displayName: 'Inactive' }
          ]
        }
      }
    ],
    controls: [
      { type: 'search', severity: 'primary' },
      { type: 'reset', outlined: true },
      { type: 'export', icon: 'pi pi-download' }
    ],
    autoSearch: true,
    autoSearchDebounce: 500
  };

  onSearch(values: FilterValues) {
    const params = this.buildSearchParams(values);
    this.loadEmployees(params);
  }

  onExport(values: FilterValues) {
    const params = this.buildSearchParams(values);
    this.employeeService.export(params).subscribe(blob => {
      this.downloadFile(blob, 'employees.xlsx');
    });
  }
}
```

---

## 3. DIALOGS

### CustomDialogComponent
```html
<!-- Edit dialog -->
<app-custom-dialog
  [(visible)]="showEditDialog"
  header="Edit Employee"
  width="600px"
  [saveDisabled]="!form.valid"
  [saveLoading]="saving"
  (save)="onSave()"
  (cancel)="onCancel()">
  
  <!-- Form content -->
  <form [formGroup]="form">
    <app-custom-input
      [form]="form"
      controlName="fullName"
      label="Full Name"
      required="true">
    </app-custom-input>
    
    <app-custom-input
      [form]="form"
      controlName="email"
      label="Email"
      type="email">
    </app-custom-input>
    
    <app-custom-dropdown
      [form]="form"
      controlName="departmentId"
      label="Department"
      [options]="departments">
    </app-custom-dropdown>
  </form>
</app-custom-dialog>
```

### CommonDialogService
```typescript
export class EmployeeListComponent {
  constructor(private dialogService: CommonDialogService) {}

  // Confirmation dialog
  deleteEmployee(employee: Employee) {
    this.dialogService.confirmDelete({
      message: `Are you sure you want to delete ${employee.fullName}?`,
      title: 'Confirm Delete'
    }).then(confirmed => {
      if (confirmed) {
        this.employeeService.delete(employee.id).subscribe(() => {
          this.notificationService.success('Deleted successfully');
          this.loadEmployees();
        });
      }
    });
  }

  // View dialog
  viewEmployee(employee: Employee) {
    this.dialogService.view({
      header: 'Employee Details',
      data: employee,
      panels: [
        {
          title: 'Basic Information',
          icon: 'pi pi-user',
          fields: [
            { key: 'fullName', label: 'Full Name', type: 'text' },
            { key: 'email', label: 'Email', type: 'text' },
            { key: 'phone', label: 'Phone', type: 'text' },
            { key: 'hireDate', label: 'Hire Date', type: 'date' }
          ]
        },
        {
          title: 'Employment',
          fields: [
            { key: 'departmentName', label: 'Department', type: 'text' },
            { key: 'positionName', label: 'Position', type: 'text' },
            { key: 'salary', label: 'Salary', type: 'currency' }
          ]
        },
        {
          title: 'Status',
          fields: [
            { 
              key: 'status', 
              label: 'Status', 
              type: 'tag',
              tagSeverityFn: (value) => value === 'active' ? 'success' : 'danger'
            }
          ]
        }
      ]
    });
  }
}
```

---

## 4. FILE UPLOAD

### AvatarUploadComponent
```html
<!-- Avatar upload -->
<app-avatar-upload
  [currentUrl]="employee.avatarUrl"
  [size]="120"
  (fileChange)="onAvatarChange($event)"
  (removed)="onAvatarRemoved()"
  (view)="onViewAvatar($event)"
  (error)="onError($event)">
</app-avatar-upload>
```

### CustomFileUploadComponent
```html
<!-- Single file upload -->
<app-custom-file-upload
  label="Upload CV"
  accept=".pdf,.doc,.docx"
  [maxSize]="5242880"
  [showPreview]="true"
  placeholder="Drag and drop CV or click to select"
  (fileSelected)="onFileSelected($event)"
  (error)="onError($event)">
</app-custom-file-upload>

<!-- With form control -->
<app-custom-file-upload
  [form]="form"
  controlName="attachmentFile"
  label="Attachment"
  [currentUrl]="existingFileUrl"
  (fileSelected)="onAttachmentSelected($event)">
</app-custom-file-upload>
```

### MultiImageUploadComponent
```html
<!-- Multiple image upload -->
<app-multi-image-upload
  label="Upload Gallery Images"
  [existingUrls]="galleryImages"
  [maxImages]="20"
  [maxFileSize]="5242880"
  [previewSize]="100"
  (newFilesChange)="onNewImagesSelected($event)"
  (existingRemoved)="onExistingImageRemoved($event)"
  (view)="onViewImage($event)"
  (error)="onError($event)">
</app-multi-image-upload>
```

**Component TypeScript:**
```typescript
export class EmployeeProfileComponent {
  form = new FormGroup({
    fullName: new FormControl(''),
    avatar: new FormControl(null),
    attachmentFile: new FormControl(null),
    galleryImages: new FormControl([])
  });

  galleryImages: string[] = [];
  newGalleryFiles: File[] = [];

  onAvatarChange(file: File) {
    this.fileService.upload(file, 'avatars').subscribe(response => {
      this.employee.avatarUrl = response.data.fileUrl;
    });
  }

  onNewImagesSelected(files: File[]) {
    this.newGalleryFiles = files;
    this.fileService.uploadMultiple(files, 'gallery').subscribe(responses => {
      this.galleryImages = [...this.galleryImages, ...responses.map(r => r.fileUrl)];
    });
  }

  onExistingImageRemoved(index: number) {
    const imageUrl = this.galleryImages[index];
    this.galleryImages.splice(index, 1);
    // Optionally delete from backend
  }
}
```

---

## 5. LAYOUT & PANELS

### ListDetailLayoutComponent
```html
<app-list-detail-layout [leftCols]="3" [rightCols]="9">
  <!-- Search/Filter Panel (Left) -->
  <div slot="left">
    <app-custom-panel
      headerTitle="Filters"
      headerIcon="pi pi-filter"
      [toggleable]="true">
      <app-table-filter
        [config]="filterConfig"
        (search)="onSearch($event)">
      </app-table-filter>
    </app-custom-panel>
  </div>

  <!-- Main Content (Right) -->
  <div slot="right">
    <app-custom-panel
      headerTitle="Employees"
      [showHeader]="true">
      <app-custom-table
        [columns]="columns"
        [data]="employees"
        [config]="tableConfig"
        (lazyLoad)="loadData($event)">
      </app-custom-table>
    </app-custom-panel>
  </div>

  <!-- Filter Drawer (Mobile) -->
  <div slot="filter-drawer">
    <app-table-filter
      [config]="filterConfig"
      (search)="onSearch($event)">
    </app-table-filter>
  </div>
</app-list-detail-layout>
```

### CustomPanelComponent
```html
<!-- Collapsible panel -->
<app-custom-panel
  header="Advanced Settings"
  [toggleable]="true"
  [collapsed]="false"
  (onExpand)="onExpandSettings()">
  
  <!-- Panel content -->
  <div class="p-4">
    <form>
      <!-- Settings form -->
    </form>
  </div>

  <!-- Header actions template -->
  <ng-template #headerActions>
    <button class="p-button-sm" pButton type="button" icon="pi pi-refresh"></button>
  </ng-template>
</app-custom-panel>
```

### CommonTabsComponent
```html
<!-- Tabbed interface -->
<app-common-tabs [activeIndex]="0">
  <app-common-tab-panel title="Basic Info" icon="pi pi-user">
    <div class="p-4">
      <!-- Basic info content -->
    </div>
  </app-common-tab-panel>

  <app-common-tab-panel title="Contact" icon="pi pi-phone">
    <div class="p-4">
      <!-- Contact content -->
    </div>
  </app-common-tab-panel>

  <app-common-tab-panel title="Settings" icon="pi pi-cog">
    <div class="p-4">
      <!-- Settings content -->
    </div>
  </app-common-tab-panel>
</app-common-tabs>
```

---

## 6. BUTTONS & UTILITIES

### CustomButtonComponent
```html
<!-- Primary button -->
<app-custom-button
  label="Save"
  icon="pi pi-save"
  [loading]="saving"
  (clicked)="onSave()">
</app-custom-button>

<!-- Secondary button -->
<app-custom-button
  label="Cancel"
  severity="secondary"
  outlined="true"
  (clicked)="onCancel()">
</app-custom-button>

<!-- Danger button -->
<app-custom-button
  label="Delete"
  severity="danger"
  icon="pi pi-trash"
  [disabled]="!canDelete"
  (clicked)="onDelete()">
</app-custom-button>

<!-- Text button -->
<app-custom-button
  label="More Options"
  text="true"
  icon="pi pi-bars">
</app-custom-button>
```

### MessageErrorCustomComponent
```html
<!-- Error message for form field -->
<app-custom-input
  [form]="form"
  controlName="email"
  label="Email">
</app-custom-input>

<app-message-error-custom
  [form]="form"
  controlName="email"
  label="Email">
</app-message-error-custom>
```

---

## 7. COMPLETE PAGE EXAMPLE

```typescript
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@shared/base.component';
import { CommonDialogService } from '@shared/services/common-dialog.service';
import { NotificationService } from '@shared/services/notification.service';
import { PrimeNG } from 'primeng/config';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss']
})
export class EmployeesComponent extends BaseComponent implements OnInit {
  // State
  employees: Employee[] = [];
  selectedEmployees: Employee[] = [];
  showEditDialog = false;
  saving = false;
  form: FormGroup;

  // Configuration
  columns = [
    { field: 'id', header: 'ID', type: 'text', frozen: true, width: '80px' },
    { field: 'fullName', header: 'Full Name', type: 'text', width: '200px' },
    { field: 'email', header: 'Email', type: 'text', width: '200px' },
    { field: 'departmentName', header: 'Department', type: 'text' },
    { field: 'hireDate', header: 'Hire Date', type: 'date', dateFormat: 'dd/MM/yyyy' },
    { field: 'status', header: 'Status', type: 'tag' }
  ];

  tableConfig = this.getDefaultTableConfig({
    rows: 10,
    lazy: true,
    totalRecords: 0
  });

  filterConfig: FilterAndControlConfig = {
    filters: [
      { key: 'name', label: 'Name', type: 'text', placeholder: 'Search...' },
      { key: 'department', label: 'Department', type: 'select' },
      { key: 'hireDate', label: 'Hire Date', type: 'date' }
    ],
    controls: [
      { type: 'search', severity: 'primary' },
      { type: 'reset' }
    ],
    autoSearch: true
  };

  constructor(
    protected primeng: PrimeNG,
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private dialogService: CommonDialogService,
    protected notificationService: NotificationService
  ) {
    super(primeng);
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      departmentId: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.configurePrimeNgVi();
    this.loadEmployees();
  }

  loadEmployees(params?: any) {
    const searchParams = params || this.buildSearchParams({});
    this.employeeService.list(searchParams).subscribe(
      response => {
        this.employees = response.data;
        this.tableConfig.totalRecords = response.totalElements;
      },
      error => this.handleApiErrorCommon(error, this.form, this.notificationService)
    );
  }

  onSearch(values: FilterValues) {
    this.loadEmployees(values);
  }

  onEdit(employee: Employee) {
    this.form.patchValue(employee);
    this.showEditDialog = true;
  }

  onSave() {
    if (!this.form.valid) return;
    
    this.saving = true;
    this.employeeService.update(this.form.value).subscribe(
      () => {
        this.saving = false;
        this.notificationService.success('Saved successfully');
        this.showEditDialog = false;
        this.loadEmployees();
      },
      error => {
        this.saving = false;
        this.handleApiErrorCommon(error, this.form, this.notificationService);
      }
    );
  }

  onDelete(employee: Employee) {
    this.dialogService.confirmDelete({
      message: `Delete ${employee.fullName}?`,
      title: 'Confirm Delete'
    }).then(confirmed => {
      if (confirmed) {
        this.employeeService.delete(employee.id).subscribe(
          () => {
            this.notificationService.success('Deleted successfully');
            this.loadEmployees();
          },
          error => this.notificationService.error(error.message)
        );
      }
    });
  }

  onCancel() {
    this.showEditDialog = false;
    this.form.reset();
  }
}
```

**HTML Template:**
```html
<app-list-detail-layout>
  <!-- Filter Panel -->
  <div slot="left">
    <app-custom-panel headerTitle="Filters" headerIcon="pi pi-filter">
      <app-table-filter
        [config]="filterConfig"
        (search)="onSearch($event)">
      </app-table-filter>
    </app-custom-panel>
  </div>

  <!-- Data Table -->
  <div slot="right">
    <app-custom-panel headerTitle="Employees">
      <app-custom-table
        [columns]="columns"
        [data]="employees"
        [config]="tableConfig"
        [selectedItems]="selectedEmployees"
        (lazyLoad)="loadEmployees($event)"
        (edit)="onEdit($event)"
        (delete)="onDelete($event)">
      </app-custom-table>
    </app-custom-panel>
  </div>

  <!-- Filter Drawer (Mobile) -->
  <div slot="filter-drawer">
    <app-table-filter
      [config]="filterConfig"
      (search)="onSearch($event)">
    </app-table-filter>
  </div>
</app-list-detail-layout>

<!-- Edit Dialog -->
<app-custom-dialog
  [(visible)]="showEditDialog"
  header="Edit Employee"
  width="600px"
  [saveDisabled]="!form.valid"
  [saveLoading]="saving"
  (save)="onSave()"
  (cancel)="onCancel()">

  <form [formGroup]="form">
    <app-custom-input
      [form]="form"
      controlName="fullName"
      label="Full Name"
      required="true">
    </app-custom-input>

    <app-custom-input
      [form]="form"
      controlName="email"
      label="Email"
      type="email">
    </app-custom-input>

    <app-custom-dropdown
      [form]="form"
      controlName="departmentId"
      label="Department"
      [options]="departments">
    </app-custom-dropdown>
  </form>
</app-custom-dialog>
```

---

## Import Checklist

When creating a new page, remember to import:

```typescript
// Base class
import { BaseComponent } from '@shared/base.component';

// Components
import { CustomInputComponent } from '@shared/components/custom-input/custom-input.component';
import { CustomDateComponent } from '@shared/components/custom-date/custom-date.component';
import { CustomDropdownComponent } from '@shared/components/custom-dropdown/custom-dropdown.component';
import { CustomTableComponent } from '@shared/components/custom-table/custom-table.component';
import { TableFilterComponent } from '@shared/components/table-filter/table-filter.component';
import { CustomDialogComponent } from '@shared/components/custom-dialog/custom-dialog.component';
import { ListDetailLayoutComponent } from '@shared/components/list-detail-layout/list-detail-layout.component';

// Services
import { CommonDialogService } from '@shared/services/common-dialog.service';
import { NotificationService } from '@shared/services/notification.service';

// Models
import { FilterAndControlConfig, FilterValues } from '@shared/models/table-filter.model';
```

