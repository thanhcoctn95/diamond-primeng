import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfirmationService } from 'primeng/api';
import { AccordionModule } from 'primeng/accordion';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DividerModule } from 'primeng/divider';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { TASK_FILTER_OPTIONS, TASKS, TaskFilterKey, TaskItem } from '../../../mock/apps-comm/tasklist.mock';
import { TaskDrawer } from './task-drawer';

/** Apps / Task List – 1:1 với Diamond (/apps/tasklist). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-tasklist',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    FormsModule,
    AccordionModule,
    AvatarModule,
    AvatarGroupModule,
    ButtonModule,
    CheckboxModule,
    ConfirmDialogModule,
    DividerModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    TagModule,
    TaskDrawer,
  ],
  providers: [ConfirmationService],
  template: `
    <div class="flex flex-col lg:flex-row h-full bg-surface-0 dark:bg-surface-900 card">
      <!-- Mobile: tiêu đề + bộ lọc -->
      <div class="lg:hidden flex flex-col gap-4 p-4 border-b border-surface-200 dark:border-surface-700">
        <div class="flex items-center justify-between">
          <h1 class="text-surface-900 dark:text-surface-0 text-lg font-semibold">Tasks</h1>
          <button pButton severity="secondary" size="small" [outlined]="true" (click)="openCreate()"><i class="pi pi-plus" pButtonIcon></i><span pButtonLabel>New Task</span></button>
        </div>
        <div class="flex gap-2 overflow-x-auto">
          @for (f of filterOptions; track f.key) {
            <button
              class="px-4 py-2 rounded-lg flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer shrink-0"
              [class]="activeFilter() === f.key ? activeCls : idleCls"
              (click)="activeFilter.set(f.key)"
            >
              <i [class]="f.icon + ' text-sm'"></i>
              <span class="text-sm font-medium">{{ f.label }}</span>
              <ng-container *ngTemplateOutlet="count; context: { $implicit: f }" />
            </button>
          }
        </div>
      </div>

      <!-- Desktop: cột trái -->
      <div class="hidden lg:flex w-[237px] bg-surface-0 dark:bg-surface-900 border-r border-surface-200 dark:border-surface-700 flex-col overflow-hidden">
        <div class="p-6 flex flex-col gap-5">
          <button pButton severity="secondary" [outlined]="true" class="w-full cursor-pointer" (click)="openCreate()"><i class="pi pi-plus" pButtonIcon></i><span pButtonLabel>New Task</span></button>
          <p-divider class="my-1!" />
          <div class="flex flex-col gap-3">
            <div class="text-surface-500 text-sm font-medium">Task</div>
            @for (f of filterOptions; track f.key) {
              <button class="w-full px-4 py-2 rounded-lg flex items-center gap-3 transition-colors cursor-pointer" [class]="activeFilter() === f.key ? activeCls : idleCls" (click)="activeFilter.set(f.key)">
                <i [class]="f.icon + ' text-base'"></i>
                <span class="flex-1 text-left text-base font-medium">{{ f.fullLabel }}</span>
                <ng-container *ngTemplateOutlet="count; context: { $implicit: f }" />
              </button>
            }
          </div>
        </div>
      </div>

      <!-- Nội dung -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <div class="hidden lg:flex p-6 border-b border-surface-200 dark:border-surface-700 items-center gap-4 px-8">
          <div class="flex-1">
            <p-iconfield>
              <p-inputicon class="pi pi-search" />
              <input pInputText placeholder="Search" class="w-full" [(ngModel)]="search" />
            </p-iconfield>
          </div>
        </div>
        <div class="lg:hidden p-4 border-b border-surface-200 dark:border-surface-700">
          <p-iconfield>
            <p-inputicon class="pi pi-search" />
            <input pInputText placeholder="Search tasks..." class="w-full" [(ngModel)]="search" />
          </p-iconfield>
        </div>
        <div class="flex-1">
          <p-accordion [value]="openPanels" [multiple]="true" class="w-full border-none!">
            @for (g of groups(); track g.value) {
              @if (g.tasks.length > 0) {
                <p-accordion-panel [value]="g.value" class="border-none!">
                  <p-accordion-header>
                    <div class="flex items-center gap-4 px-4 lg:px-6">
                      <h2 class="text-surface-900 dark:text-surface-0 text-lg font-semibold">{{ g.tasks.length }} {{ g.title }}</h2>
                    </div>
                  </p-accordion-header>
                  <p-accordion-content class="overflow-hidden">
                    <div class="flex flex-col">
                      @for (t of g.tasks; track t.id; let last = $last) {
                        <ng-container *ngTemplateOutlet="taskItem; context: { $implicit: t, isLast: last, completedTpl: g.value === '2' }" />
                      }
                    </div>
                  </p-accordion-content>
                </p-accordion-panel>
              }
            }
          </p-accordion>
          <div class="px-4 lg:px-14 py-3 flex items-center gap-3 cursor-pointer hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors" (click)="openCreate()">
            <i class="pi pi-plus text-xs text-surface-500"></i>
            <span class="text-surface-500 text-base font-medium">Add New Task</span>
          </div>
        </div>
      </div>
      <p-confirmdialog />
      <app-task-drawer [(visible)]="drawerVisible" [task]="selectedTask()" [mode]="drawerMode()" (save)="onSave($event)" (cancel)="selectedTask.set(null)" />
    </div>

    <ng-template #count let-f>
      @if (counts()[f.countKey] > 0) {
        <div class="px-2 py-1 rounded-sm text-sm font-semibold text-xs" [class]="activeFilter() === f.key ? 'bg-white text-primary-600' : 'bg-surface-200 dark:bg-surface-600 text-surface-900 dark:text-surface-100'">
          {{ counts()[f.countKey] }}
        </div>
      }
    </ng-template>

    <ng-template #taskItem let-task let-isLast="isLast" let-completedTpl="completedTpl">
      <div class="flex flex-col">
        <div class="px-4 lg:px-8 pt-4 pb-2">
          <div class="flex items-center gap-3">
            <p-checkbox [binary]="true" [inputId]="'task-' + task.id" [ariaLabel]="task.title" [(ngModel)]="task.completed" (onChange)="toggleCompletion(task, task.completed)" />
            @if (completedTpl) {
              <div class="text-surface-500 text-base font-medium leading-normal line-through flex-1">{{ task.title }}</div>
            } @else {
              <div
                class="text-base font-medium leading-normal transition-all duration-300 flex-1"
                [class]="task.completed ? 'text-surface-500 line-through' : 'text-surface-900 dark:text-surface-0'"
              >
                {{ task.title }}
              </div>
            }
          </div>
          @if (task.description) {
            <div class="text-surface-500 text-sm leading-tight line-clamp-3 pl-8 pt-1">{{ task.description }}</div>
          }
        </div>
        <div class="pl-8 lg:pl-16 pr-4 lg:pr-14 pt-2 pb-4 flex flex-col lg:flex-row lg:items-center gap-3">
          <!-- Desktop -->
          <div class="hidden lg:flex items-center gap-2 flex-1">
            @if (task.startDate || task.endDate) {
              @if (task.startDate) {
                <div class="flex items-center gap-2"><span class="text-surface-500 text-base">Start</span><p-tag severity="secondary" [value]="task.startDate" /></div>
              }
              @if (task.startDate && task.endDate) {
                <div class="w-px h-2.5 bg-surface-200 dark:bg-surface-700"></div>
              }
              @if (task.endDate) {
                <div class="flex items-center gap-2"><span class="text-surface-500 text-base">End</span><p-tag severity="secondary" [value]="task.endDate" /></div>
              }
              @if (task.members?.length > 0) {
                <div class="w-px h-2.5 bg-surface-200 dark:bg-surface-700"></div>
              }
            }
            <div class="flex-1 flex items-start">
              @if (task.members?.length > 0) {
                <ng-container *ngTemplateOutlet="avatars; context: { $implicit: task.members, max: 5 }" />
              }
            </div>
          </div>
          <!-- Mobile -->
          <div class="flex lg:hidden items-center justify-between">
            <div class="flex items-center gap-2 flex-wrap">
              @if (task.startDate) {
                <div class="flex items-center gap-1"><i class="pi pi-calendar text-xs text-surface-500"></i><p-tag severity="secondary" size="small" [value]="task.startDate" /></div>
              }
              @if (task.startDate && task.endDate) {
                <div class="text-surface-500 text-sm">-</div>
              }
              @if (task.endDate) {
                <div class="flex items-center gap-1"><p-tag severity="secondary" size="small" [value]="task.endDate" /></div>
              }
              @if ((task.startDate || task.endDate) && task.members?.length > 0) {
                <div class="w-px h-3 bg-surface-200 dark:bg-surface-700"></div>
              }
              @if (task.members?.length > 0) {
                <ng-container *ngTemplateOutlet="avatars; context: { $implicit: task.members, max: 3 }" />
              }
            </div>
          </div>
          <div class="flex items-center gap-2 lg:ml-auto">
            <button pButton size="small" severity="secondary" [text]="true" [rounded]="true" aria-label="Edit" class="cursor-pointer" (click)="openEdit(task)">
              <i class="pi pi-pencil" pButtonIcon></i>
            </button>
            <button pButton size="small" severity="secondary" [text]="true" [rounded]="true" aria-label="Delete" class="cursor-pointer" (click)="deleteTask(task.id)">
              <i class="pi pi-trash" pButtonIcon></i>
            </button>
          </div>
        </div>
        @if (!isLast) {
          <div class="px-4 lg:px-14 py-2"><div class="border-t border-dashed border-surface-200 dark:border-surface-700"></div></div>
        }
      </div>
    </ng-template>

    <ng-template #avatars let-members let-max="max">
      <p-avatargroup>
        @for (m of members.slice(0, max); track m.image) {
          <p-avatar [image]="m.image" shape="circle" class="border-2 border-surface-0 dark:border-surface-900 w-6 h-6" />
        }
        @if (members.length > max) {
          <p-avatar [label]="'+' + (members.length - max)" shape="circle" class="bg-primary-500 text-surface-0 border-2 border-surface-0 dark:border-surface-900 w-6 h-6" />
        }
      </p-avatargroup>
    </ng-template>
  `,
})
export class TaskList {
  private readonly confirmation = inject(ConfirmationService);

  readonly filterOptions = TASK_FILTER_OPTIONS;
  readonly activeCls = 'bg-primary text-surface-0 dark:text-surface-900 shadow-sm';
  readonly idleCls = 'text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700';
  readonly openPanels = ['0', '1', '2'];

  readonly tasks = signal<TaskItem[]>(structuredClone(TASKS));
  readonly activeFilter = signal<TaskFilterKey>('All Tasks');
  readonly searchQuery = signal('');
  get search(): string {
    return this.searchQuery();
  }
  set search(v: string) {
    this.searchQuery.set(v);
  }

  drawerVisible = false;
  readonly selectedTask = signal<TaskItem | null>(null);
  readonly drawerMode = signal<'create' | 'edit'>('create');

  readonly filtered = computed(() => {
    let list = this.tasks();
    const q = this.searchQuery().trim().toLowerCase();
    if (q) list = list.filter((t) => t.title.toLowerCase().includes(q));
    switch (this.activeFilter()) {
      case 'Pending':
        return list.filter((t) => t.status === 'pending');
      case 'In Progress':
        return list.filter((t) => t.status === 'in-progress');
      case 'Completed':
        return list.filter((t) => t.status === 'completed');
      default:
        return list;
    }
  });

  readonly counts = computed<Record<string, number>>(() => {
    const t = this.tasks();
    return {
      all: t.length,
      inbox: t.filter((x) => x.status === 'pending').length,
      inProgress: t.filter((x) => x.status === 'in-progress').length,
      completed: t.filter((x) => x.status === 'completed').length,
    };
  });

  readonly groups = computed(() => {
    const f = this.filtered();
    return [
      { value: '0', title: 'Tasks Pending', tasks: f.filter((t) => t.status === 'pending') },
      { value: '1', title: 'Tasks In Progress', tasks: f.filter((t) => t.status === 'in-progress') },
      { value: '2', title: 'Tasks Completed', tasks: f.filter((t) => t.status === 'completed') },
    ];
  });

  /** Như Diamond: trễ 400ms để thấy hiệu ứng gạch ngang rồi chuyển nhóm (đưa lên đầu danh sách). */
  toggleCompletion(task: TaskItem, done: boolean): void {
    setTimeout(() => {
      const list = this.tasks();
      const cur = list.find((t) => t.id === task.id);
      if (!cur) return;
      const updated: TaskItem = { ...cur, status: done ? 'completed' : 'pending', completed: done };
      this.tasks.set([updated, ...list.filter((t) => t.id !== task.id)]);
    }, 400);
  }

  deleteTask(id: number): void {
    this.confirmation.confirm({
      message: 'Are you sure you want to delete this task?',
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      rejectButtonProps: { label: 'Cancel', severity: 'secondary', outlined: true },
      acceptButtonProps: { label: 'Delete', severity: 'danger' },
      accept: () => this.tasks.update((list) => list.filter((t) => t.id !== id)),
    });
  }

  openCreate(): void {
    this.selectedTask.set(null);
    this.drawerMode.set('create');
    this.drawerVisible = true;
  }

  openEdit(task: TaskItem): void {
    this.selectedTask.set(task);
    this.drawerMode.set('edit');
    this.drawerVisible = true;
  }

  onSave(data: TaskItem): void {
    if (this.drawerMode() === 'create') {
      const list = this.tasks();
      const id = Math.max(0, ...list.map((t) => t.id)) + 1;
      this.tasks.set([{ ...data, id }, ...list]);
    } else {
      this.tasks.update((list) => list.map((t) => (t.id === data.id ? { ...t, ...data, id: t.id } : t)));
    }
    this.drawerVisible = false;
  }
}
