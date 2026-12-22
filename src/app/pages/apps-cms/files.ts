import { Component, computed, ElementRef, signal, TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { KeyClickDirective } from '../../shared/directives/key-click.directive';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, type MenuItem, type SortEvent } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DrawerModule } from 'primeng/drawer';
import { Menu, MenuModule } from 'primeng/menu';
import { TagModule } from 'primeng/tag';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { CustomTableComponent } from '../../shared/components/custom-table/custom-table.component';
import {
  FILES_ACTIVITY,
  FILES_CURRENT_USER,
  FILES_DOCUMENTS,
  FILES_FEED_MENU,
  FILES_FILTERS,
  FILES_LARGE_THRESHOLD_MB,
  FILES_PINNED,
  FILES_PINNED_MENU,
  FILES_ROWS,
  FILES_STORAGE,
  FILES_TEXT,
  FILES_TYPE_ICON,
  FILES_TYPE_SEVERITY,
  type FileComment,
  type FileDocument,
  type FilesFilter,
  type TagSeverity,
} from '../../mock/apps-cms/files.mock';

type EditForm = Pick<FileDocument, 'fileName' | 'owner' | 'type' | 'fileSize' | 'size' | 'uploadDate' | 'editDate'>;

const EMPTY_FORM: EditForm = { fileName: '', owner: '', type: '', fileSize: '', size: '', uploadDate: '', editDate: '' };

const today = () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

/** Apps / Files — quản lý file: hoạt động, dung lượng, ghim, bảng tài liệu + drawer thêm/sửa (dữ liệu trong bộ nhớ). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-files',
  standalone: true,
  imports: [
    FormsModule,
    ButtonModule,
    ConfirmDialogModule,
    DrawerModule,
    MenuModule,
    TagModule,
    KeyClickDirective,
    CustomButtonComponent,
    CustomInputComponent,
    CustomTableComponent,
  ],
  providers: [ConfirmationService],
  template: `
    <div class="flex flex-col gap-6 card">
      <div class="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center">
        <div class="text-surface-900 dark:text-surface-0 !text-2xl font-medium leading-loose">{{ text.title }}</div>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <app-custom-button
            icon="pi pi-plus"
            [label]="text.addNew"
            [rounded]="true"
            styleClass="w-full sm:w-auto cursor-pointer"
            (clicked)="addDocument()"
          />
        </div>
      </div>

      <div class="flex flex-col gap-8">
        <div class="flex flex-col lg:grid lg:grid-cols-12 gap-6">
          <!-- Activity Feed -->
          <div class="lg:col-span-6 xl:col-span-4 bg-surface-0 dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden">
            <div class="px-6 pt-4 pb-4">
              <h3 class="text-surface-900 dark:text-surface-0 text-xl font-medium leading-7">{{ text.activity }}</h3>
            </div>
            <div class="relative max-h-[350px] lg:max-h-[450px] 2xl:max-h-[330px]">
              <div class="absolute top-0 left-0 right-0 h-4 bg-linear-to-b from-surface-0 dark:from-surface-900 to-transparent pointer-events-none z-20"></div>
              <div class="absolute bottom-0 left-0 right-0 h-6 bg-linear-to-t from-surface-0 dark:from-surface-900 to-transparent pointer-events-none z-20"></div>
              <div class="pb-6 pt-3 px-4 max-h-[350px] lg:max-h-[450px] 2xl:max-h-[330px] overflow-y-auto">
                <div class="relative">
                  <div class="absolute left-[10px] top-0 bottom-0 w-px bg-surface-200 dark:bg-surface-700"></div>
                  <div class="flex flex-col gap-4">
                    @for (a of activity; track a.id; let last = $last) {
                      <div class="flex gap-3">
                        <div class="flex items-start pt-2.5 w-6 justify-center">
                          <div [class]="'w-2 h-2 rounded-full ring-2 ring-offset-2 ring-offset-surface-0 dark:ring-offset-surface-800 relative z-10 ' + a.dot"></div>
                        </div>
                        <div class="flex-1 pb-4" [class]="last ? '' : 'border-b border-surface-200 dark:border-surface-700'">
                          <div class="flex flex-col gap-2">
                            <div class="flex flex-col gap-1">
                              <div class="flex items-center justify-between">
                                <div class="flex items-center gap-1">
                                  <i [class]="'pi text-sm text-surface-500 ' + a.icon"></i>
                                  <span class="text-surface-950 dark:text-surface-0 text-base font-medium leading-normal">{{ a.fileName }}</span>
                                </div>
                                <div>
                                  <button pButton icon="pi pi-ellipsis-h" size="small" severity="secondary" [rounded]="true" [text]="true" class="cursor-pointer" aria-label="Activity options" (click)="openMenu($event, feedMenu)"></button>
                                </div>
                              </div>
                              <p class="text-surface-600 dark:text-surface-400 text-sm leading-tight">{{ a.description }}</p>
                            </div>
                            <div class="flex items-center gap-2">
                              <span class="text-surface-500 text-sm leading-tight">{{ a.time }}</span>
                              <div class="w-0 h-[6px] border-l border-surface-200 dark:border-surface-700"></div>
                              <span class="text-surface-500 text-sm leading-tight">{{ a.author }}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 xl:col-span-8 flex flex-col gap-6">
            <!-- Storage -->
            <div class="p-5 bg-surface-0 dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700 flex flex-col gap-[18px] overflow-hidden">
              <div class="flex justify-between items-center h-8">
                <h3 class="text-surface-900 dark:text-surface-0 text-xl font-medium leading-7">{{ text.storage }}</h3>
                <div class="flex items-center gap-1">
                  <span class="text-surface-950 dark:text-surface-0 text-xl font-semibold leading-tight">{{ totalFiles.toLocaleString('en-US') }}</span>
                  <span class="text-surface-500 text-sm leading-none">{{ text.totalFiles }}</span>
                </div>
              </div>
              <div class="hidden md:flex items-end gap-1 w-full">
                @for (s of storage; track s.type) {
                  <div class="flex flex-col gap-2" [style.flex]="s.count + ' 1 0%'">
                    <div [class]="'h-4 rounded-lg ' + s.color" [style.box-shadow]="'0px 5px 10px 0px ' + s.shadow"></div>
                    <div class="flex flex-col gap-1">
                      <span class="text-surface-900 dark:text-surface-0 text-sm md:text-base xl:text-lg font-medium leading-tight md:leading-normal xl:leading-7">{{
                        s.count.toLocaleString('en-US')
                      }}</span>
                      <div class="flex items-center gap-1">
                        <div [class]="'w-2 h-2 rounded-sm ' + s.color" [style.box-shadow]="'0px 5px 10px 0px ' + s.shadow"></div>
                        <span class="text-surface-500 text-xs md:text-sm leading-tight">{{ s.type }}</span>
                      </div>
                    </div>
                  </div>
                }
              </div>
              <div class="flex flex-col gap-3 md:hidden">
                @for (s of storage; track s.type) {
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <div [class]="'w-3 h-3 rounded-sm ' + s.color" [style.box-shadow]="'0px 5px 10px 0px ' + s.shadow"></div>
                      <span class="text-surface-500 text-sm leading-tight">{{ s.type }}</span>
                    </div>
                    <span class="text-surface-900 dark:text-surface-0 text-lg font-medium leading-7">{{ s.count.toLocaleString('en-US') }}</span>
                  </div>
                }
              </div>
            </div>

            <!-- Pinned -->
            <div class="p-5 bg-surface-0 dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700">
              <h3 class="text-surface-900 dark:text-surface-0 text-xl font-medium !mb-4">{{ text.pinned }}</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-3">
                @for (p of pinned; track p.id) {
                  <div class="p-3 rounded-xl border border-surface-200 dark:border-surface-700 flex flex-col gap-4">
                    <div class="flex justify-between items-start">
                      <i [class]="'pi !text-2xl text-surface-400 ' + p.icon"></i>
                      <div>
                        <button pButton icon="pi pi-ellipsis-v" size="small" severity="secondary" [rounded]="true" [text]="true" class="cursor-pointer" aria-label="Pinned file options" (click)="openMenu($event, pinnedMenu)"></button>
                      </div>
                    </div>
                    <div class="flex flex-col gap-1">
                      <span class="text-surface-900 dark:text-surface-0 text-base font-medium">{{ p.name }}</span>
                      <div class="flex xl:items-center gap-1 xl:flex-row flex-col">
                        <span class="text-surface-500 text-sm">{{ p.type }}</span>
                        <div class="w-1 h-1 bg-surface-300 rounded-full hidden xl:block"></div>
                        <span class="text-surface-500 text-sm">{{ p.size }}</span>
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>

        <!-- Documents -->
        <div class="flex flex-col gap-6">
          <h2 class="text-surface-950 dark:text-surface-0 text-2xl font-medium leading-loose">{{ text.documents }}</h2>
          <div class="flex gap-4 overflow-x-auto p-1 -m-1 scroll-px-1 md:flex-wrap md:overflow-visible">
            @for (f of filters; track f) {
              <button
                type="button"
                class="px-[18px] py-[9px] rounded-xl text-base font-medium border transition-colors whitespace-nowrap cursor-pointer shrink-0"
                [class]="
                  activeFilter() === f
                    ? 'bg-primary-50 border-primary-200 dark:bg-primary-900/20 dark:border-primary-800 dark:text-primary-100 shadow-sm text-primary-950'
                    : 'border-surface-200 dark:border-surface-700 dark:hover:bg-surface-700 dark:text-surface-0 hover:bg-surface-50 text-surface-950'
                "
                (click)="activeFilter.set(f)"
              >
                {{ f }}
              </button>
            }
          </div>

          <app-custom-table
            class="files-table bg-surface-0 dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden"
            [data]="filteredDocuments()"
            [columns]="columns()"
            [config]="tableConfig"
            [showToolbar]="false"
            [showColumnSelector]="false"
            [showSelection]="false"
            (sortFunction)="sortDocuments($event)"
          >
            <ng-template #actionsTemplate let-d>
              <button pButton size="small" severity="secondary" [rounded]="true" [text]="true" class="cursor-pointer p-button-icon-only" aria-label="Download"><i class="pi pi-download"></i></button>
              <button pButton size="small" severity="secondary" [rounded]="true" [text]="true" class="cursor-pointer p-button-icon-only" aria-label="Row actions" (click)="openMenu($event, rowMenu(d))"><i class="pi pi-ellipsis-h"></i></button>
            </ng-template>
          </app-custom-table>
          <ng-template #fileNameCell let-d>
            <div class="flex items-center gap-3 py-2">
              <i [class]="'pi text-xl text-surface-400 ' + d.icon"></i>
              <span class="text-surface-500 text-sm whitespace-nowrap">{{ d.fileName }}</span>
            </div>
          </ng-template>
          <ng-template #typeCell let-d>
            <p-tag [value]="d.type" [severity]="severity(d.type)" class="px-2 py-1" />
          </ng-template>
        </div>
      </div>
    </div>

    <p-menu #menu [model]="menuModel()" [popup]="true" styleClass="!w-48" appendTo="body" />

    <!-- Drawer thêm / sửa -->
    <p-drawer [visible]="drawerOpen()" (visibleChange)="drawerOpen.set($event)" position="right" styleClass="!w-full !max-w-[417px]">
      <ng-template #header>
        <h3 class="text-surface-900 dark:text-surface-0 text-2xl font-medium">{{ isAddMode() ? 'Add' : 'Edit' }}</h3>
      </ng-template>
      <div class="flex flex-col h-full">
        <div class="flex-1 flex flex-col gap-6 overflow-y-auto">
          <div class="relative min-h-[180px] h-[180px] rounded-2xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
            <div class="w-full h-full flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors rounded-2xl" appKeyClick aria-label="Upload file" (click)="fileInput.click()">
              <div class="flex items-center justify-center">
                <div class="w-12 h-12 rounded-full bg-surface-200 dark:bg-surface-600 flex items-center justify-center">
                  <i [class]="'pi text-surface-600 dark:text-surface-300 text-2xl ' + (form().type ? iconOf(form().type) : 'pi-upload')"></i>
                </div>
              </div>
              <div class="text-center">
                <div class="text-surface-900 dark:text-surface-0 text-base font-medium mb-1">{{ form().fileName || text.uploadTitle }}</div>
                <div class="text-surface-500 dark:text-surface-400 text-sm">{{ form().type ? form().type + ' - ' + (form().fileSize || '') : text.uploadSubtitle }}</div>
              </div>
            </div>
            @if (form().fileName && form().type) {
              <button
                pButton
                icon="pi pi-times"
                size="small"
                severity="secondary"
                [rounded]="true"
                [text]="true"
                class="!absolute !z-40 top-4 right-4 cursor-pointer"
                aria-label="Remove file"
                (click)="removeUploadedFile(); $event.stopPropagation()"
              ></button>
            }
            <input #fileInput type="file" class="hidden" (change)="onFile($event)" />
          </div>

          <div class="flex flex-col gap-6">
            <app-custom-input
              id="file-name"
              label="Name"
              labelClass="text-surface-950 dark:text-surface-0 text-base font-medium"
              wrapperClass="flex flex-col gap-2"
              [showClear]="false"
              [ngModel]="form().fileName"
              (ngModelChange)="patch({ fileName: $event })"
            />
            <app-custom-input
              id="file-owner"
              label="Owner"
              labelClass="text-surface-950 dark:text-surface-0 text-base font-medium"
              wrapperClass="flex flex-col gap-2"
              [showClear]="false"
              [ngModel]="form().owner"
              (ngModelChange)="patch({ owner: $event })"
            />
            @if (!isAddMode() || form().fileName) {
              <div class="bg-surface-50 dark:bg-surface-800 rounded-xl p-4 border border-surface-200 dark:border-surface-700">
                <div class="grid grid-cols-2 gap-4">
                  <div class="flex flex-col gap-1 min-h-[44px]">
                    <label class="text-surface-500 text-xs font-medium uppercase tracking-wide">Type</label>
                    @if (form().type) {
                      <p-tag [value]="form().type" [severity]="severity(form().type)" class="px-2 py-1 text-xs w-fit" />
                    } @else {
                      <span class="text-surface-700 dark:text-surface-300 text-sm font-medium">&nbsp;</span>
                    }
                  </div>
                  <div class="flex flex-col gap-1 min-h-[44px]">
                    <label class="text-surface-500 text-xs font-medium uppercase tracking-wide">File Size</label>
                    <span class="text-surface-700 dark:text-surface-300 text-sm font-medium">{{ form().fileSize || ' ' }}</span>
                  </div>
                  <div class="flex flex-col gap-1 min-h-[44px]">
                    <label class="text-surface-500 text-xs font-medium uppercase tracking-wide">Dimensions</label>
                    <span class="text-surface-700 dark:text-surface-300 text-sm font-medium">{{ form().size || ' ' }}</span>
                  </div>
                  <div class="flex flex-col gap-1 min-h-[44px]">
                    <label class="text-surface-500 text-xs font-medium uppercase tracking-wide">Uploaded</label>
                    <span class="text-surface-700 dark:text-surface-300 text-sm font-medium">{{ form().uploadDate || ' ' }}</span>
                  </div>
                </div>
                <div class="flex flex-col gap-1 mt-3 pt-3 border-t border-surface-200 dark:border-surface-700 min-h-[44px]">
                  <label class="text-surface-500 text-xs font-medium uppercase tracking-wide">Last Modified</label>
                  <span class="text-surface-700 dark:text-surface-300 text-sm font-medium">{{ form().editDate || ' ' }}</span>
                </div>
              </div>
            }
          </div>

          @if (!isAddMode() && editing()) {
            <div class="border-t border-surface-200 dark:border-surface-700 pt-6">
              <h4 class="text-surface-950 dark:text-surface-0 text-base font-medium !mb-4">Comments</h4>
              <div class="flex flex-col gap-4">
                @for (c of comments(); track c.id) {
                  <div class="pb-4 border-b border-surface-200 dark:border-surface-700 last:border-b-0">
                    <div class="flex justify-between items-start mb-2">
                      <span class="text-surface-950 dark:text-surface-0 text-base font-medium">{{ c.author }}</span>
                      <button pButton icon="pi pi-ellipsis-h" size="small" severity="secondary" [text]="true" class="cursor-pointer" aria-label="Comment actions" (click)="openMenu($event, commentMenu(c))"></button>
                      <!-- phần tử rỗng thứ 3 giữ vị trí nút giống Diamond (p-menu nằm cạnh nút) -->
                      <span></span>
                    </div>
                    <p class="text-surface-600 dark:text-surface-400 text-sm !mb-2">{{ c.content }}</p>
                    <span class="text-surface-500 text-sm">{{ c.time }}</span>
                  </div>
                }
              </div>
            </div>
            <div class="border-t border-surface-200 dark:border-surface-700 pt-6">
              <h4 class="text-surface-950 dark:text-surface-0 text-base font-medium !mb-3">Add Comment</h4>
              <div class="flex flex-col gap-3">
                <app-custom-input
                  type="textarea"
                  wrapperClass=""
                  [rows]="4"
                  [placeholder]="text.commentPlaceholder"
                  [showClear]="false"
                  [showTooltip]="false"
                  [(ngModel)]="newComment"
                />
                <app-custom-button
                  severity="secondary"
                  [outlined]="true"
                  label="Post Comment"
                  styleClass="w-full cursor-pointer"
                  [disabled]="!newComment.trim()"
                  (clicked)="addComment()"
                />
              </div>
            </div>
          }
        </div>
        <div class="flex flex-col gap-3 py-6 pt-4 border-t border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900">
          <app-custom-button
            [label]="isAddMode() ? 'Add Document' : 'Update Document'"
            styleClass="w-full cursor-pointer"
            [disabled]="!canSave()"
            (clicked)="saveDocument()"
          />
          @if (!isAddMode()) {
            <app-custom-button
              severity="danger"
              [outlined]="true"
              icon="pi pi-trash"
              label="Move to trash"
              styleClass="w-full cursor-pointer"
              (clicked)="confirmMoveToTrash()"
            />
          }
        </div>
      </div>
    </p-drawer>

    <p-confirmdialog />
  `,
})
export class Files {
  readonly text = FILES_TEXT;
  readonly activity = FILES_ACTIVITY;
  readonly storage = FILES_STORAGE;
  readonly pinned = FILES_PINNED;
  readonly filters = FILES_FILTERS;
  readonly rows = FILES_ROWS;
  readonly totalFiles = FILES_STORAGE.reduce((sum, s) => sum + s.count, 0);

  readonly feedMenu: MenuItem[] = FILES_FEED_MENU;
  readonly pinnedMenu: MenuItem[] = FILES_PINNED_MENU;

  readonly documents = signal<FileDocument[]>(structuredClone(FILES_DOCUMENTS));
  readonly activeFilter = signal<FilesFilter>('All Files');
  readonly filteredDocuments = computed(() => {
    const docs = this.documents();
    switch (this.activeFilter()) {
      case 'Recently Uploaded':
        return [...docs].sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
      case 'Large Files':
        return docs.filter((d) => parseFloat(d.fileSize) > FILES_LARGE_THRESHOLD_MB);
      case 'Uploaded by Me':
        return docs.filter((d) => d.owner === FILES_CURRENT_USER);
      default:
        // Bản sao: PrimeNG sort tại chỗ, không được làm đổi mảng trong signal
        return [...docs];
    }
  });

  readonly menuModel = signal<MenuItem[]>([]);
  private menuTarget: EventTarget | null = null;
  private readonly menu = viewChild.required<Menu>('menu');
  private readonly fileNameCell = viewChild.required<TemplateRef<unknown>>('fileNameCell');
  private readonly typeCell = viewChild.required<TemplateRef<unknown>>('typeCell');

  /** Bảng tài liệu: app-custom-table (variant 'plain'), sắp xếp nhiều cột bằng sortDocuments. */
  readonly tableConfig = {
    variant: 'plain',
    rows: FILES_ROWS,
    sortMode: 'multiple',
    customSort: true,
    headerLayout: 'inline',
    rowsPerPageOptions: false,
    showCurrentPageReport: true,
    currentPageReportTemplate: FILES_TEXT.pageReport,
    tableStyleClass: 'w-full',
    showTooltip: false,
    emptyMessage: false,
    actionsHeader: 'Actions',
    actionsClass: 'flex items-center gap-1 pr-1',
    pt: { pcPaginator: { root: { class: '!rounded-none !border-none' }, current: { class: 'order-last' } } },
  };

  readonly columns = computed(() => {
    const text = 'text-surface-500 text-sm whitespace-nowrap';
    return [
      { field: 'fileName', header: 'File Name', headerClass: 'w-40', type: 'custom', customTemplate: this.fileNameCell() },
      { field: 'type', header: 'Type', headerClass: 'w-32', type: 'custom', customTemplate: this.typeCell() },
      { field: 'fileSize', header: 'File Size', headerClass: 'w-42', textClass: text },
      { field: 'size', header: 'Size', headerClass: 'w-24', sortable: false, textClass: text },
      { field: 'uploadDate', header: 'Upload Date', headerClass: 'flex-1', textClass: text },
      { field: 'editDate', header: 'Edit Date', headerClass: 'flex-1', textClass: text },
      { field: 'owner', header: 'Owner', headerClass: 'flex-1', textClass: text },
    ];
  });
  private readonly fileInputRef = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  readonly drawerOpen = signal(false);
  readonly isAddMode = signal(false);
  readonly editing = signal<FileDocument | null>(null);
  readonly form = signal<EditForm>({ ...EMPTY_FORM });
  readonly comments = computed(() => this.editing()?.comments ?? []);
  newComment = '';

  constructor(private readonly confirm: ConfirmationService) {}

  severity(type: string): TagSeverity {
    return type in FILES_TYPE_SEVERITY ? FILES_TYPE_SEVERITY[type] : 'secondary';
  }

  iconOf(type: string): string {
    return FILES_TYPE_ICON[type] ?? 'pi-file';
  }

  openMenu(e: MouseEvent, items: MenuItem[]): void {
    const m = this.menu();
    const target = e.currentTarget;
    if (m.visible && this.menuTarget === target) {
      m.hide();
      return;
    }
    this.menuTarget = target;
    this.menuModel.set(items);
    m.show(e);
  }

  rowMenu(d: FileDocument): MenuItem[] {
    return [
      { label: 'Edit', icon: 'pi pi-pencil', command: () => this.editDocument(d) },
      { label: 'Pin', icon: 'pi pi-bookmark' },
      { label: 'Share', icon: 'pi pi-share-alt' },
      { label: 'Delete', icon: 'pi pi-trash', command: () => this.confirmDelete(d) },
    ];
  }

  commentMenu(c: FileComment): MenuItem[] {
    return [
      { label: 'Edit Comment', icon: 'pi pi-pencil' },
      { label: 'Copy Text', icon: 'pi pi-copy', command: () => navigator.clipboard?.writeText(c.content) },
      { label: 'Report', icon: 'pi pi-flag' },
      { separator: true },
      { label: 'Remove', icon: 'pi pi-trash', command: () => this.removeComment(c.id) },
    ];
  }

  patch(p: Partial<EditForm>): void {
    this.form.update((f) => ({ ...f, ...p }));
  }

  addDocument(): void {
    this.editing.set(null);
    this.isAddMode.set(true);
    this.form.set({ ...EMPTY_FORM });
    this.drawerOpen.set(true);
  }

  editDocument(d: FileDocument): void {
    this.editing.set(d);
    this.isAddMode.set(false);
    const { fileName, owner, type, fileSize, size, uploadDate, editDate } = d;
    this.form.set({ fileName, owner, type, fileSize, size, uploadDate, editDate });
    this.newComment = '';
    this.drawerOpen.set(true);
  }

  /** Sort theo giá trị thật: ngày → timestamp, dung lượng → số MB, còn lại so chuỗi. */
  sortDocuments(event: SortEvent): void {
    const metas = event.multiSortMeta ?? (event.field ? [{ field: event.field, order: event.order ?? 1 }] : []);
    const key = (d: FileDocument, field: string): number | string => {
      const v = (d as unknown as Record<string, string>)[field] ?? '';
      if (field === 'uploadDate' || field === 'editDate') return new Date(v).getTime() || 0;
      if (field === 'fileSize') return parseFloat(v) || 0;
      return v.toLowerCase();
    };
    event.data?.sort((a: FileDocument, b: FileDocument) => {
      for (const m of metas) {
        const x = key(a, m.field);
        const y = key(b, m.field);
        if (x !== y) return (x < y ? -1 : 1) * m.order;
      }
      return 0;
    });
  }

  /** Có thể lưu khi đã có tên file (Add: chọn file hoặc nhập tên). */
  readonly canSave = computed(() => this.form().fileName.trim().length > 0);

  saveDocument(): void {
    const f = this.form();
    if (!this.canSave()) return;
    if (this.isAddMode()) {
      const docs = this.documents();
      const now = today();
      const doc: FileDocument = {
        id: Math.max(0, ...docs.map((d) => d.id)) + 1,
        fileName: f.fileName,
        type: f.type,
        fileSize: f.fileSize,
        size: f.size || '-',
        uploadDate: f.uploadDate || now,
        editDate: f.editDate || now,
        owner: f.owner || FILES_CURRENT_USER,
        icon: this.iconOf(f.type),
        comments: [],
      };
      this.documents.set([doc, ...docs]);
    } else {
      const cur = this.editing();
      if (cur) {
        const typeChanged = f.type !== cur.type;
        this.documents.update((docs) =>
          docs.map((d) =>
            d.id === cur.id ? { ...d, ...f, icon: typeChanged ? this.iconOf(f.type) : d.icon, editDate: typeChanged ? today() : f.editDate } : d,
          ),
        );
      }
    }
    this.drawerOpen.set(false);
  }

  onFile(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const now = today();
    // Tách phần mở rộng theo dấu chấm CUỐI (vd. "bao.cao.2026.pdf" → "bao.cao.2026" + PDF)
    const dot = file.name.lastIndexOf('.');
    const p: Partial<EditForm> = {
      fileName: dot > 0 ? file.name.slice(0, dot) : file.name,
      type: dot > 0 ? file.name.slice(dot + 1).toUpperCase() : '',
      fileSize: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
    };
    if (this.isAddMode()) {
      const f = this.form();
      p.uploadDate = f.uploadDate || now;
      p.editDate = f.editDate || now;
      p.owner = f.owner || FILES_CURRENT_USER;
      p.size = f.size || '-';
    }
    this.patch(p);
  }

  removeUploadedFile(): void {
    this.patch({ fileName: '', type: '', fileSize: '', size: '', ...(this.isAddMode() ? { uploadDate: '', editDate: '', owner: '' } : {}) });
    const el = this.fileInputRef()?.nativeElement;
    if (el) el.value = '';
  }

  addComment(): void {
    const content = this.newComment.trim();
    const cur = this.editing();
    if (!content || !cur) return;
    this.updateComments(cur.id, [...cur.comments, { id: Date.now(), author: FILES_CURRENT_USER, content, time: 'Just now' }]);
    this.newComment = '';
  }

  removeComment(id: number): void {
    const cur = this.editing();
    if (cur) this.updateComments(cur.id, cur.comments.filter((c) => c.id !== id));
  }

  confirmDelete(d: FileDocument): void {
    this.confirm.confirm({
      message: this.text.deleteMessage(d.fileName),
      header: this.text.deleteHeader,
      icon: 'pi pi-info-circle',
      rejectButtonProps: { label: 'Cancel', severity: 'secondary', outlined: true },
      acceptButtonProps: { label: 'Delete', severity: 'danger' },
      accept: () => this.deleteDocument(d.id),
    });
  }

  confirmMoveToTrash(): void {
    const cur = this.editing();
    if (!cur) return;
    this.confirm.confirm({
      message: this.text.trashMessage(cur.fileName),
      header: this.text.trashHeader,
      icon: 'pi pi-info-circle',
      rejectButtonProps: { label: 'Cancel', severity: 'secondary', outlined: true },
      acceptButtonProps: { label: 'Move to Trash', severity: 'danger' },
      accept: () => this.deleteDocument(cur.id),
    });
  }

  private deleteDocument(id: number): void {
    this.documents.update((docs) => docs.filter((d) => d.id !== id));
    if (this.editing()?.id === id) this.drawerOpen.set(false);
  }

  private updateComments(docId: number, comments: FileComment[]): void {
    this.documents.update((docs) => docs.map((d) => (d.id === docId ? { ...d, comments } : d)));
    const updated = this.documents().find((d) => d.id === docId) ?? null;
    this.editing.set(updated);
  }
}
