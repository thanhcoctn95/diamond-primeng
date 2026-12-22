import { Component, computed, effect, input, model, output, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DividerModule } from 'primeng/divider';
import { DrawerModule } from 'primeng/drawer';
import { CustomButtonComponent } from '../../../shared/components/custom-button/custom-button.component';
import { CustomDateComponent } from '../../../shared/components/custom-date/custom-date.component';
import { CustomDropdownComponent } from '../../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomInputComponent } from '../../../shared/components/custom-input/custom-input.component';
import { InputTagsComponent } from '../../../shared/components/input-tags/input-tags.component';
import { TASK_AVAILABLE_MEMBERS, TASK_STATUS_OPTIONS, TaskItem, TaskMember, TaskStatus } from '../../../mock/apps-comm/tasklist.mock';

interface TaskForm {
  id: number | null;
  title: string;
  description: string;
  status: TaskStatus;
  startDate: Date | null;
  endDate: Date | null;
  members: TaskMember[];
}

/** Drawer tạo / sửa task – như Diamond app-task-drawer. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-task-drawer',
  standalone: true,
  imports: [
    FormsModule,
    DividerModule,
    DrawerModule,
    CustomButtonComponent,
    CustomDateComponent,
    CustomDropdownComponent,
    CustomInputComponent,
    InputTagsComponent,
  ],
  template: `
    <p-drawer [(visible)]="visible" position="right" ariaCloseLabel="Close" styleClass="w-full! md:w-[420px]!" [blockScroll]="true" (onHide)="cancel.emit()">
      <ng-template #header>
        <div class="flex items-center gap-3">
          <i class="pi pi-list-check text-xl text-primary-500"></i>
          <span class="text-surface-900 dark:text-surface-0 font-semibold text-lg">{{ title() }}</span>
        </div>
      </ng-template>
      <div class="flex flex-col gap-6 p-1">
        <app-custom-input
          id="task-title"
          label="Task Title"
          [labelClass]="labelClass"
          wrapperClass="flex flex-col gap-2"
          placeholder="Enter task title..."
          [showClear]="false"
          [(ngModel)]="form.title"
        />
        <app-custom-input
          id="task-description"
          type="textarea"
          label="Description"
          [labelClass]="labelClass"
          wrapperClass="flex flex-col gap-2"
          placeholder="Enter task description..."
          [rows]="4"
          [showClear]="false"
          [showTooltip]="false"
          [(ngModel)]="form.description"
        />
        <app-custom-dropdown
          id="task-status"
          label="Status"
          [labelClass]="labelClass"
          wrapperClass="flex flex-col gap-2"
          [options]="statusOptions"
          labelField="label"
          valueField="value"
          placeholder="Select status"
          appendTo="self"
          [panelStyle]="null"
          [showClear]="false"
          [(ngModel)]="form.status"
        />
        <p-divider class="my-2" />
        <app-custom-date
          id="start-date"
          label="Start Date"
          [labelClass]="labelClass"
          wrapperClass="flex flex-col gap-2"
          format="dd.mm.yy"
          placeholder="Select start date"
          [showIcon]="false"
          [showClear]="false"
          [showButtonBar]="false"
          [(ngModel)]="form.startDate"
        />
        <app-custom-date
          id="end-date"
          label="End Date"
          [labelClass]="labelClass"
          wrapperClass="flex flex-col gap-2"
          format="dd.mm.yy"
          placeholder="Select end date"
          [showIcon]="false"
          [showClear]="false"
          [showButtonBar]="false"
          [(ngModel)]="form.endDate"
        />
        <p-divider class="my-2" />
        <div class="flex flex-col gap-2">
          <label id="team-members-label" for="team-members" class="text-surface-900 dark:text-surface-0 font-medium text-sm">Team Members</label>
          <app-input-tags
            inputId="team-members"
            optionLabel="name"
            placeholder="Search team members..."
            matchMode="contains"
            separator=""
            [suggestions]="members"
            [(ngModel)]="form.members"
            (ngModelChange)="onMembersChange($event)"
          >
            <ng-template #item let-m>
              <div class="flex items-center gap-2 bg-surface-50 dark:bg-surface-900 px-2 py-1 rounded">
                <img class="w-5 h-5 rounded-full border border-surface-200 dark:border-surface-700" [src]="m.image" [alt]="m.name" />
              </div>
            </ng-template>
            <ng-template #option let-m>
              <div class="flex items-center gap-2">
                <img class="w-8 h-8 rounded-full border border-surface-200 dark:border-surface-700" [src]="m.image" [alt]="m.name" />
                <span class="text-surface-900 dark:text-surface-0 font-medium">{{ m.name }}</span>
              </div>
            </ng-template>
          </app-input-tags>
        </div>
      </div>
      <ng-template #footer>
        <div class="flex justify-end gap-3 pt-4 border-t border-surface-200 dark:border-surface-700">
          <app-custom-button class="flex-1" styleClass="w-full" severity="secondary" [outlined]="true" icon="pi pi-times" label="Cancel" (clicked)="visible.set(false)" />
          <app-custom-button
            class="flex-1"
            styleClass="w-full"
            [icon]="mode() === 'create' ? 'pi pi-plus' : 'pi pi-check'"
            [label]="mode() === 'create' ? 'Create Task' : 'Update Task'"
            (clicked)="handleSave()"
          />
        </div>
      </ng-template>
    </p-drawer>
  `,
})
export class TaskDrawer {
  readonly visible = model(false);
  readonly task = input<TaskItem | null>(null);
  readonly mode = input<'create' | 'edit'>('create');
  readonly save = output<TaskItem>();
  readonly cancel = output<void>();

  readonly statusOptions = TASK_STATUS_OPTIONS;
  readonly labelClass = 'text-surface-900 dark:text-surface-0 font-medium text-sm';
  readonly members = TASK_AVAILABLE_MEMBERS;
  readonly title = computed(() => (this.mode() === 'create' ? 'Create New Task' : 'Edit Task'));

  form: TaskForm = TaskDrawer.empty();

  constructor() {
    effect(() => {
      if (!this.visible()) return;
      const t = this.task();
      this.form = t
        ? {
            id: t.id,
            title: t.title || '',
            description: t.description || '',
            status: t.status || 'pending',
            startDate: parseDate(t.startDate),
            endDate: parseDate(t.endDate),
            members: [...(t.members || [])],
          }
        : TaskDrawer.empty();
    });
  }

  static empty(): TaskForm {
    return { id: null, title: '', description: '', status: 'pending', startDate: null, endDate: null, members: [] };
  }

  /** Chỉ giữ thành viên là object (bỏ chữ gõ tự do), như Diamond. */
  onMembersChange(list: unknown[]): void {
    this.form.members = (list || []).filter((m): m is TaskMember => typeof m === 'object' && m !== null);
  }

  handleSave(): void {
    const f = this.form;
    this.save.emit({
      id: f.id ?? 0,
      title: f.title,
      description: f.description || null,
      status: f.status,
      completed: f.status === 'completed',
      startDate: formatDate(f.startDate),
      endDate: formatDate(f.endDate),
      members: f.members,
    });
    this.visible.set(false);
  }
}

function parseDate(s: string | null): Date | null {
  if (!s) return null;
  const p = s.split('.');
  return p.length === 3 ? new Date(+p[2], +p[1] - 1, +p[0]) : null;
}

function formatDate(d: Date | null): string | null {
  if (!d) return null;
  const x = new Date(d);
  return `${String(x.getDate()).padStart(2, '0')}.${String(x.getMonth() + 1).padStart(2, '0')}.${x.getFullYear()}`;
}
