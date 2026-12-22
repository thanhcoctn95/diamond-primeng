import { Component, computed, ElementRef, signal, viewChild, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import {
  CMS_AUTHORS,
  CMS_CATEGORIES,
  CMS_EDIT,
  CMS_EDITOR_ALIGNS,
  CMS_EDITOR_COLORS,
  CMS_EDITOR_FONTS,
  CMS_EDITOR_HEADERS,
  CMS_SELECTED_CATEGORIES,
  CMS_SELECTED_TAGS,
  CMS_STATUS_OPTIONS,
  CMS_TAGS,
  CMS_VISIBILITY_OPTIONS,
  type CmsPerson,
} from '../../mock/apps-cms/cms.mock';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { CustomCheckboxComponent } from '../../shared/components/custom-checkbox/custom-checkbox.component';
import { CustomDateComponent } from '../../shared/components/custom-date/custom-date.component';
import { CustomDropdownComponent } from '../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { CustomRadioGroupComponent } from '../../shared/components/custom-radio-group/custom-radio-group.component';
import { RichEditorComponent } from '../../shared/components/rich-editor/rich-editor.component';

/** Apps / CMS / Edit — soạn bài: ảnh bìa, tiêu đề, trình soạn thảo, cột cài đặt xuất bản (drawer trên màn nhỏ). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-cms-edit',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [
    NgTemplateOutlet,
    DatePipe,
    FormsModule,
    AccordionModule,
    ButtonModule,
    DrawerModule,
    CustomButtonComponent,
    CustomCheckboxComponent,
    CustomDateComponent,
    CustomDropdownComponent,
    CustomInputComponent,
    CustomRadioGroupComponent,
    RichEditorComponent,
  ],
  template: `
    <div class="flex flex-col min-h-screen overflow-hidden card">
      <div class="p-6 border-b border-surface-200 dark:border-surface-700 flex justify-between items-center gap-4">
        <h1 class="flex-1 text-surface-900 dark:text-surface-0 text-lg font-medium">{{ t.heading }}</h1>
        <button pButton icon="pi pi-bars" severity="secondary" class="!flex xl:!hidden" (click)="drawerOpen.set(true)"></button>
      </div>

      <div class="flex flex-1 overflow-hidden">
        <div class="flex-1 p-6 flex flex-col gap-6 min-w-0 overflow-auto">
          <div class="flex flex-col gap-2">
            <label class="text-surface-900 dark:text-surface-0 text-base font-medium">Cover</label>
            <div class="relative h-76 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden">
              @if (cover()) {
                <img alt="Cover image" class="w-full h-full object-cover" [src]="cover()" />
                <div class="absolute inset-0 bg-linear-to-b from-transparent to-black/30"></div>
                <div class="absolute top-[18px] right-[18px]">
                  <button pButton icon="pi pi-trash" severity="secondary" size="small" class="!text-red-500 dark:!text-red-400" (click)="removeCover()"></button>
                </div>
              } @else {
                <div
                  class="w-full h-full bg-surface-100 dark:bg-surface-800 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
                  (click)="coverInput.click()"
                >
                  <div class="w-12 h-12 rounded-full bg-surface-200 dark:bg-surface-600 flex items-center justify-center">
                    <i class="pi pi-cloud-upload text-surface-600 dark:text-surface-300 text-xl"></i>
                  </div>
                  <div class="text-center">
                    <div class="text-surface-900 dark:text-surface-0 text-base font-medium mb-1">{{ t.coverHint.title }}</div>
                    <div class="text-surface-500 dark:text-surface-400 text-sm">{{ t.coverHint.subtitle }}</div>
                  </div>
                </div>
              }
              <input #coverInput type="file" accept="image/*" class="hidden" (change)="onCover($event)" />
            </div>
          </div>

          <app-custom-input
            [id]="uid + 'title'"
            label="Title"
            labelClass="text-surface-900 dark:text-surface-0 text-base font-medium"
            wrapperClass="flex flex-col gap-2"
            [placeholder]="t.titlePlaceholder"
            [showClear]="false"
            [(ngModel)]="title"
          />

          <div class="flex-1 flex flex-col gap-2 min-w-0">
            <label class="text-surface-900 dark:text-surface-0 text-base font-medium">Content</label>
            <app-rich-editor
              class="!min-w-0"
              [(value)]="content"
              [headers]="headers"
              [fonts]="fonts"
              [colors]="colors"
              [aligns]="aligns"
              minHeight="320px"
            />
          </div>
        </div>

        <div class="hidden xl:block w-[309px] p-6 bg-surface-0 dark:bg-surface-900 border-l border-surface-200 dark:border-surface-700">
          <ng-container *ngTemplateOutlet="settings; context: { $implicit: 'side-' }" />
        </div>
      </div>

      <p-drawer [visible]="drawerOpen()" (visibleChange)="drawerOpen.set($event)" position="right" styleClass="!w-full !max-w-md">
        <ng-container *ngTemplateOutlet="settings; context: { $implicit: 'drawer-' }" />
      </p-drawer>
    </div>

    <ng-template #settings let-p>
      <div class="flex flex-col gap-6">
        <div class="flex gap-4">
          <app-custom-button class="flex-1" severity="secondary" [outlined]="true" styleClass="w-full" label="Save Draft" />
          <app-custom-button class="flex-1" styleClass="w-full" label="Publish" />
        </div>
        <div class="w-full border-t border-dashed border-surface-200 dark:border-surface-700"></div>
        <div class="flex flex-col gap-4">
          <div class="flex justify-start items-start gap-2">
            <span class="flex-1 text-surface-900 dark:text-surface-0 text-base font-medium">Publish</span>
            <a class="text-primary-600 dark:text-primary-400 text-base font-medium underline cursor-pointer">Preview</a>
          </div>
        </div>

        <p-accordion [value]="panels" [multiple]="true" expandIcon="pi pi-chevron-down !text-primary" collapseIcon="pi pi-chevron-up !text-primary" class="cms-edit-accordion !border-0 !shadow-none">
          <p-accordion-panel value="status" class="!border-0">
            <p-accordion-header class="!bg-transparent !border-0 !p-0 !py-4 !shadow-none">
              <div class="flex justify-start items-center gap-2 w-full">
                <span class="text-surface-900 dark:text-surface-0 text-base font-medium">Status:</span>
                <span class="flex-1 text-primary-600 dark:text-primary-400 text-base font-medium">{{ status }}</span>
              </div>
            </p-accordion-header>
            <p-accordion-content>
              <div class="cms-acc-body">
                <app-custom-dropdown
                  wrapperClass=""
                  [options]="statusOptions"
                  labelField="label"
                  valueField="value"
                  [panelStyle]="null"
                  [showClear]="false"
                  [(ngModel)]="status"
                />
              </div>
            </p-accordion-content>
          </p-accordion-panel>
          <div class="w-full border-t border-dashed border-surface-200 dark:border-surface-700"></div>
          <p-accordion-panel value="visibility" class="!border-0">
            <p-accordion-header class="!bg-transparent !border-0 !p-0 !py-4 !shadow-none">
              <div class="flex justify-start items-center gap-2 w-full">
                <span class="text-surface-900 dark:text-surface-0 text-base font-medium">Visibility:</span>
                <span class="flex-1 text-primary-600 dark:text-primary-400 text-base font-medium">{{ visibility }}</span>
              </div>
            </p-accordion-header>
            <p-accordion-content>
              <div class="cms-acc-body">
                <app-custom-radio-group
                  [name]="uid + p + 'visibility'"
                  layout="none"
                  containerClass="flex flex-col gap-3"
                  itemClass="gap-2"
                  labelClass="text-surface-900 dark:text-surface-0 text-base"
                  [options]="visibilityRadios"
                  [(ngModel)]="visibility"
                />
              </div>
            </p-accordion-content>
          </p-accordion-panel>
          <div class="w-full border-t border-dashed border-surface-200 dark:border-surface-700"></div>
          <p-accordion-panel value="publish-date" class="!border-0">
            <p-accordion-header class="!bg-transparent !border-0 !p-0 !py-4 !shadow-none">
              <div class="flex justify-start items-center gap-2 w-full">
                <span class="text-surface-900 dark:text-surface-0 text-base font-medium">Publish:</span>
                <span class="flex-1 text-primary-600 dark:text-primary-400 text-base font-medium">{{ publishDate | date: 'MMM d, y' }}</span>
              </div>
            </p-accordion-header>
            <p-accordion-content>
              <div class="cms-acc-body">
                <app-custom-date
                  wrapperClass=""
                  format="mm/dd/yy"
                  [buttonIcon]="true"
                  [showButtonBar]="false"
                  [(ngModel)]="publishDate"
                />
              </div>
            </p-accordion-content>
          </p-accordion-panel>
        </p-accordion>

        <div class="w-full border-t border-dashed border-surface-200 dark:border-surface-700"></div>
        <app-custom-dropdown
          [id]="uid + p + 'author'"
          label="Author"
          labelClass="text-surface-900 dark:text-surface-0 text-base font-medium"
          wrapperClass="flex flex-col gap-2"
          [options]="authors"
          labelField="name"
          valueField=""
          placeholder="Select authors"
          [checkmark]="true"
          [showClear]="true"
          [panelStyle]="null"
          [(ngModel)]="author"
        >
            <ng-template #selectedValue let-a>
              @if (a) {
                <div class="flex items-center gap-2 min-w-0">
                  <img class="w-6 h-6 shrink-0 rounded-full object-cover" [src]="a.avatar" [alt]="a.name" />
                  <span class="truncate">{{ a.name }}</span>
                </div>
              }
            </ng-template>
            <ng-template #option let-a>
              <div class="flex items-center gap-2">
                <img class="w-6 h-6 rounded-full object-cover" [src]="a.avatar" [alt]="a.name" />
                <span>{{ a.name }}</span>
              </div>
            </ng-template>
        </app-custom-dropdown>

        <div class="w-full border-t border-dashed border-surface-200 dark:border-surface-700"></div>
        <div class="flex flex-col gap-4">
          <label class="text-surface-900 dark:text-surface-0 text-base font-medium">Category</label>
          <div class="flex flex-col gap-3">
            @for (c of categoryOptions; track c) {
              <app-custom-checkbox
                [id]="uid + p + c"
                [label]="c"
                [binary]="false"
                [checkboxValue]="c"
                labelClass="text-surface-900 dark:text-surface-0 text-base"
                [(ngModel)]="categories"
              />
            }
          </div>
        </div>

        <div class="w-full border-t border-dashed border-surface-200 dark:border-surface-700"></div>
        <app-custom-dropdown
          [id]="uid + p + 'tags'"
          label="Tag"
          labelClass="text-surface-900 dark:text-surface-0 text-base font-medium"
          wrapperClass="flex flex-col gap-2"
          [multiple]="true"
          [options]="tagRows"
          labelField="label"
          valueField="value"
          placeholder="Select tags"
          [showHeader]="false"
          [showClear]="true"
          panelStyleClass="cms-tag-panel"
          [panelStyle]="null"
          [ngModel]="tags()"
          (ngModelChange)="tags.set($event)"
        >
            <ng-template #selectedItems>
              @if (tags().length) {
                <span>{{ tagLabel() }}</span>
              } @else {
                <span class="text-surface-500">Select tags</span>
              }
            </ng-template>
            <ng-template #option let-tag>
              <i class="pi pi-check cms-tag-check" [class.invisible]="!tags().includes(tag.value)"></i>
              <span>{{ tag.label }}</span>
            </ng-template>
        </app-custom-dropdown>

        <div class="w-full border-t border-dashed border-surface-200 dark:border-surface-700"></div>
        <app-custom-button severity="danger" [outlined]="true" icon="pi pi-trash" label="Move to trash" styleClass="w-full flex-1" />
      </div>
    </ng-template>
  `,
  styles: `
    .cms-edit-accordion .p-accordioncontent-content {
      background: transparent !important;
      border: 0 !important;
      padding: 0 0 1rem 0 !important;
    }
    .cms-tag-panel .p-multiselect-option .p-checkbox {
      display: none;
    }
    .cms-tag-panel .p-multiselect-option {
      gap: 0.5rem;
    }
    .cms-tag-panel .cms-tag-check {
      font-size: 0.875rem;
      color: var(--p-select-checkmark-color, var(--p-list-option-color));
    }
  `,
})
export class CmsEdit {
  readonly t = CMS_EDIT;
  readonly uid = 'cms-edit-';

  readonly headers = CMS_EDITOR_HEADERS;
  readonly fonts = CMS_EDITOR_FONTS;
  readonly colors = CMS_EDITOR_COLORS;
  readonly aligns = CMS_EDITOR_ALIGNS;

  readonly statusOptions = CMS_STATUS_OPTIONS;
  readonly visibilityOptions = CMS_VISIBILITY_OPTIONS;
  readonly authors = CMS_AUTHORS;
  readonly categoryOptions = CMS_CATEGORIES;
  readonly tagRows = CMS_TAGS.map((t) => ({ label: t, value: t }));
  readonly visibilityRadios = CMS_VISIBILITY_OPTIONS.map((v) => ({ label: v, value: v }));
  readonly panels = ['status', 'visibility', 'publish-date'];

  readonly cover = signal<string | null>(CMS_EDIT.cover);
  readonly drawerOpen = signal(false);
  readonly tags = signal<string[]>([...CMS_SELECTED_TAGS]);
  readonly tagLabel = computed(() => {
    const t = this.tags();
    return t.length > 1 ? `${t[0]} (+${t.length - 1} more)` : t[0];
  });

  title = CMS_EDIT.title;
  content = '';
  status = CMS_STATUS_OPTIONS[0].value;
  visibility = CMS_VISIBILITY_OPTIONS[0];
  publishDate = new Date();
  author: CmsPerson | null = CMS_AUTHORS[0];
  categories = [...CMS_SELECTED_CATEGORIES];

  private readonly coverInput = viewChild<ElementRef<HTMLInputElement>>('coverInput');

  removeCover(): void {
    this.cover.set(null);
    const el = this.coverInput()?.nativeElement;
    if (el) el.value = '';
  }

  onCover(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => this.cover.set(String(reader.result));
    reader.readAsDataURL(file);
  }
}
