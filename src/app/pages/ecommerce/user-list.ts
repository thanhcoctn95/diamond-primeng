import { DropdownOption } from '../../shared/models/dropdown';
import { Component, TemplateRef, computed, inject, signal, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { Menu, MenuModule } from 'primeng/menu';
import { TagModule } from 'primeng/tag';
import {
  ManagedUser,
  USER_AUTH_LEVEL_OPTIONS,
  USER_DEPARTMENT_OPTIONS,
  USER_LIST_ROWS,
  USER_ROLE_OPTIONS,
  USER_STATUS_OPTIONS,
} from '../../mock/ecommerce/user-list.mock';
import { UserStore } from './user-create/user.store';
import { NotificationToastComponent } from '../../shared/components/notification-toast/notification-toast.component';
import { CustomTableComponent } from '../../shared/components/custom-table/custom-table.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { CustomDialogComponent } from '../../shared/components/custom-dialog/custom-dialog.component';
import { CustomDropdownComponent } from '../../shared/components/custom-dropdown/custom-dropdown.component';

const toOptions = (values: readonly string[]): DropdownOption[] => values.map((v) => ({ label: v, value: v }));

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-user-list',
  standalone: true,
  imports: [
    FormsModule,
    ConfirmDialogModule,
    MenuModule,
    TagModule,
    NotificationToastComponent,
    CustomTableComponent,
    CustomInputComponent,
    CustomButtonComponent,
    CustomDialogComponent,
    CustomDropdownComponent,
  ],
  providers: [ConfirmationService],
  template: `
    <app-notification-toast />
    <div
      class="flex flex-col bg-surface-0 dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden"
    >
      <div
        class="px-6 py-5 border-b border-surface-200 dark:border-surface-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <h1 class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7">User List</h1>
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <app-custom-input
            class="w-full sm:w-[217px]"
            icon="pi pi-search"
            placeholder="Search"
            inputClass="w-full! py-2! rounded-xl!"
            [showClear]="false"
            [(ngModel)]="searchValue"
            (ngModelChange)="table().filterGlobal($event, 'contains')"
          />
          <app-custom-button
            label="Add New"
            icon="pi pi-plus"
            [rounded]="true"
            styleClass="font-medium w-full sm:w-auto cursor-pointer"
            (clicked)="addNew()"
          />
        </div>
      </div>
      <div class="flex-1 px-6 py-5">
        <app-custom-table
          class="bg-surface-0 dark:bg-surface-800 overflow-hidden"
          [columns]="columns()"
          [data]="store.users()"
          [config]="tableConfig"
          [(selectedItems)]="selectedUsers"
          [showToolbar]="false"
          [showColumnSelector]="false"
        >
          <ng-template #actionsTemplate let-user>
            <app-custom-button
              icon="pi pi-ellipsis-h"
              severity="secondary"
              size="small"
              [text]="true"
              [rounded]="true"
              ariaLabel="Row actions"
              styleClass="cursor-pointer"
              (clicked)="toggleMenu($event, user.id)"
            />
          </ng-template>
        </app-custom-table>
        <ng-template #nameCell let-user>
          <div class="flex items-center gap-2">
            <img alt="" class="w-8 h-8 rounded-full" [src]="user.avatar" />
            <span class="text-surface-950 dark:text-surface-0 text-sm font-medium leading-tight">{{ user.name }}</span>
          </div>
        </ng-template>
        <ng-template #mutedCell let-user let-col="col">
          <span class="text-surface-500 dark:text-surface-400 text-sm font-normal leading-tight">{{ user[col.field] }}</span>
        </ng-template>
        <ng-template #statusCell let-user>
          <p-tag class="px-2 py-1 rounded-[6px]" [value]="user.status" [severity]="user.status === 'Active' ? undefined : 'danger'" />
        </ng-template>
        <p-menu #actionMenu [model]="menuItems()" [popup]="true" appendTo="body" styleClass="w-48!" />
      </div>

      <app-custom-dialog
        header="Edit User"
        width="30rem"
        styleClass="p-fluid"
        [maximizable]="false"
        [(visible)]="editVisible"
      >
        <div class="flex flex-col gap-4 py-4">
          <app-custom-input
            id="name"
            label="Name"
            wrapperClass="flex flex-col gap-2"
            [labelClass]="labelClass"
            [showClear]="false"
            [invalid]="editSubmitted && !editForm.name.trim()"
            [(ngModel)]="editForm.name"
          />
          @for (f of selectFields; track f.key) {
            <app-custom-dropdown
              [id]="f.key"
              [label]="f.label"
              [placeholder]="f.placeholder"
              [options]="f.options"
              labelField="label"
              valueField="value"
              appendTo="body"
              [panelStyle]="null"
              wrapperClass="flex flex-col gap-2"
              [labelClass]="labelClass"
              [showClear]="false"
              [(ngModel)]="editForm[f.key]"
            />
            @if (f.key === 'department') {
              <app-custom-input
                id="joinDate"
                label="Join Date"
                wrapperClass="flex flex-col gap-2"
                [labelClass]="labelClass"
                [showClear]="false"
                [(ngModel)]="editForm.joinDate"
              />
            }
          }
        </div>
        <ng-template #footerTemplate>
          <div class="flex justify-end gap-2">
            <app-custom-button label="Cancel" severity="secondary" [outlined]="true" styleClass="font-medium" (clicked)="editVisible = false" />
            <app-custom-button label="Save" styleClass="font-medium" (clicked)="saveUser()" />
          </div>
        </ng-template>
      </app-custom-dialog>
      <p-confirmdialog [style]="{ width: '450px' }" />
    </div>
  `,
})
export class UserList {
  readonly store = inject(UserStore);
  private readonly router = inject(Router);
  private readonly confirm = inject(ConfirmationService);
  readonly actionMenu = viewChild.required<Menu>('actionMenu');
  readonly table = viewChild.required(CustomTableComponent);
  private readonly nameCell = viewChild.required<TemplateRef<unknown>>('nameCell');
  private readonly mutedCell = viewChild.required<TemplateRef<unknown>>('mutedCell');
  private readonly statusCell = viewChild.required<TemplateRef<unknown>>('statusCell');

  readonly labelClass = 'text-surface-900 dark:text-surface-0 font-medium';

  /** Bảng kiểu Diamond: không kẻ ô, sort nhiều cột, paginator có "Shows x to y of z results". */
  readonly tableConfig = {
    variant: 'plain',
    dataKey: 'id',
    sortMode: 'multiple',
    rows: USER_LIST_ROWS,
    tableStyle: { width: '100%' },
    rowsPerPageOptions: false,
    showTooltip: false,
    showCurrentPageReport: true,
    currentPageReportTemplate: 'Shows {first} to {last} of {totalRecords} results',
    globalFilterFields: ['name', 'role', 'department', 'joinDate', 'authorizationLevel', 'status'],
    pt: { pcPaginator: { root: { class: 'rounded-none! border-none!' }, current: { class: 'order-last' } } },
    actionsHeader: 'Actions',
    emptyMessage: 'No users found',
    emptyMessageClass: 'text-center text-surface-500 dark:text-surface-400 py-8',
  };

  readonly columns = computed(() => {
    const muted = this.mutedCell();
    const col = (field: string, header: string, customTemplate: TemplateRef<unknown>) => ({ field, header, type: 'custom', customTemplate, headerClass: 'flex-1' });
    return [
      col('name', 'Name', this.nameCell()),
      col('role', 'Role / Position', muted),
      col('department', 'Department', muted),
      col('joinDate', 'Join Date', muted),
      col('authorizationLevel', 'Authorization Level', muted),
      col('status', 'Employment Status', this.statusCell()),
    ];
  });

  readonly statusOptions = USER_STATUS_OPTIONS;
  readonly selectFields: { key: 'role' | 'department' | 'authorizationLevel' | 'status'; label: string; placeholder: string; options: DropdownOption[] }[] = [
    { key: 'role', label: 'Role / Position', placeholder: 'Select a role', options: toOptions(USER_ROLE_OPTIONS) },
    { key: 'department', label: 'Department', placeholder: 'Select a department', options: toOptions(USER_DEPARTMENT_OPTIONS) },
    { key: 'authorizationLevel', label: 'Authorization Level', placeholder: 'Select authorization level', options: toOptions(USER_AUTH_LEVEL_OPTIONS) },
    { key: 'status', label: 'Employment Status', placeholder: 'Select status', options: toOptions(USER_STATUS_OPTIONS) },
  ];

  selectedUsers: ManagedUser[] = [];
  searchValue = '';

  private readonly selectedId = signal<number | null>(null);
  readonly menuItems = computed<MenuItem[]>(() => {
    const id = this.selectedId();
    return id
      ? [
          {
            label: 'Edit',
            icon: 'pi pi-pencil',
            command: () => this.openEdit(id),
          },
          {
            label: 'Delete',
            icon: 'pi pi-trash',
            command: () => this.confirmDelete(id),
          },
        ]
      : [];
  });

  editVisible = false;
  editSubmitted = false;
  private editingId: number | null = null;
  editForm = {
    name: '',
    role: '',
    department: '',
    joinDate: '',
    authorizationLevel: '',
    status: '',
  };

  toggleMenu(e: Event, id: number): void {
    this.selectedId.set(id);
    this.actionMenu().toggle(e);
  }

  addNew(): void {
    this.store.resetForm();
    this.router.navigate(['/profile/create/basic-information']);
  }

  openEdit(id: number): void {
    const u = this.store.users().find((x) => x.id === id);
    if (!u) return;
    this.editingId = id;
    this.editSubmitted = false;
    this.editForm = {
      name: u.name,
      role: u.role,
      department: u.department,
      joinDate: u.joinDate,
      authorizationLevel: u.authorizationLevel,
      status: u.status,
    };
    this.editVisible = true;
  }

  saveUser(): void {
    this.editSubmitted = true;
    if (this.editingId == null || !this.editForm.name.trim()) return;
    this.store.updateUser(this.editingId, {
      ...this.editForm,
      name: this.editForm.name.trim(),
      status: this.editForm.status as ManagedUser['status'],
    });
    this.editVisible = false;
    this.editingId = null;
  }

  confirmDelete(id: number): void {
    this.confirm.confirm({
      message: 'Are you sure you want to delete this user?',
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      rejectButtonProps: {
        label: 'Cancel',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: { label: 'Delete', severity: 'danger' },
      accept: () => {
        this.store.deleteUser(id);
        this.selectedUsers = this.selectedUsers.filter((u) => u.id !== id);
      },
    });
  }
}
