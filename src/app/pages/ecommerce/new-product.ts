import {
  Component,
  ElementRef,
  computed,
  signal,
  viewChild, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuItem, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { CustomDropdownComponent } from '../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { CustomRadioGroupComponent } from '../../shared/components/custom-radio-group/custom-radio-group.component';
import { NotificationToastComponent } from '../../shared/components/notification-toast/notification-toast.component';
import { KeyClickDirective } from '../../shared/directives/key-click.directive';
import {
  CARGO_COMPANIES,
  COLOR_OPTIONS,
  DEFAULT_COLORS,
  GENDER_OPTIONS,
  NEW_PRODUCT_DEFAULT,
  NEW_PRODUCT_SIZES,
  PRODUCT_CATEGORIES,
} from '../../mock/ecommerce/new-product.mock';

type UploadTarget = 'cover' | 'image1' | 'image2' | 'image3';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-new-product',
  standalone: true,
  imports: [
    KeyClickDirective,
    FormsModule,
    ButtonModule,
    DividerModule,
    InputGroupModule,
    InputGroupAddonModule,
    InputTextModule,
    MenuModule,
    NotificationToastComponent,
    CustomButtonComponent,
    CustomDropdownComponent,
    CustomInputComponent,
    CustomRadioGroupComponent,
  ],
  providers: [MessageService],
  template: `
    <app-notification-toast />
    <div class="flex flex-col xl:flex-row card mb-8">
      <div class="w-full xl:w-[65%] flex flex-col overflow-hidden">
        <div class="px-6 py-4 flex justify-start items-start gap-4">
          <div
            class="text-surface-950 dark:text-surface-0 text-xl font-medium leading-7"
          >
            Add Product
          </div>
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-200 dark:border-surface-700" />
        </div>

        <div
          class="p-6 flex flex-col lg:flex-row justify-start items-start gap-4"
        >
          <div class="flex-1 flex flex-col justify-start items-start gap-2">
            <div
              class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
            >
              Product name
            </div>
            <div
              class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
            >
              Code will be generated automatically
            </div>
          </div>
          <div
            class="flex-1 flex flex-col justify-start items-start gap-3 w-full lg:w-auto"
          >
            <app-custom-input
              class="w-full"
              wrapperClass=""
              placeholder="Enter product name"
              [showClear]="false"
              [(ngModel)]="product.name"
              [invalid]="submitted() && !product.name.trim()"
            />
            <p-inputgroup>
              <input
                type="text"
                pInputText
                [placeholder]="product.code"
                readonly
                [(ngModel)]="product.code"
              />
              <p-inputgroup-addon>
                <i
                  class="pi pi-copy cursor-pointer text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 transition-colors"
                  appKeyClick
                  aria-label="Copy product code"
                  (click)="copyCode()"
                ></i>
              </p-inputgroup-addon>
            </p-inputgroup>
          </div>
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-200 dark:border-surface-700" />
        </div>

        <div
          class="p-6 flex flex-col lg:flex-row justify-start items-start gap-4"
        >
          <div class="flex-1 flex flex-col justify-start items-start gap-2">
            <div
              class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
            >
              Category &amp; Brand
            </div>
            <div
              class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
            >
              It will help customer to find the product
            </div>
          </div>
          <div
            class="flex-1 flex flex-col justify-start items-start gap-3 w-full lg:w-auto"
          >
            <app-custom-dropdown
              class="w-full"
              wrapperClass=""
              [options]="categories"
              labelField="label"
              valueField="value"
              placeholder="Select category"
              appendTo="self"
              [panelStyle]="null"
              [showClear]="false"
              [(ngModel)]="product.category"
            />
            <app-custom-input
              class="w-full"
              wrapperClass=""
              placeholder="Enter brand name"
              [showClear]="false"
              [(ngModel)]="product.brand"
            />
          </div>
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-200 dark:border-surface-700" />
        </div>

        <div
          class="p-6 flex flex-col lg:flex-row justify-start items-start lg:items-center gap-4"
        >
          <div
            class="w-full lg:w-[337px] text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
          >
            Gender
          </div>
          <app-custom-radio-group
            class="w-full flex-1"
            name="gender"
            layout="none"
            containerClass="w-full flex flex-col sm:flex-row justify-start lg:justify-end items-start sm:items-center gap-4"
            itemClass="justify-start gap-2"
            labelClass="text-surface-900 dark:text-surface-0 text-base font-normal"
            [options]="genders"
            [(ngModel)]="product.gender"
          />
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-200 dark:border-surface-700" />
        </div>

        <div
          class="p-6 flex flex-col lg:flex-row justify-between items-center gap-4"
        >
          <div
            class="w-full lg:w-96 text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
          >
            Price
          </div>
          <div class="w-full lg:w-96">
            <app-custom-input
              wrapperClass=""
              icon="pi pi-dollar"
              placeholder="Enter price"
              [showClear]="false"
              [(ngModel)]="product.price"
            />
          </div>
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-200 dark:border-surface-700" />
        </div>

        <div
          class="p-6 flex flex-col lg:flex-row justify-start items-start gap-4"
        >
          <div class="flex-1 flex flex-col justify-start items-start gap-2">
            <div
              class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
            >
              Size
            </div>
            <div
              class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
            >
              Pick available sizes
            </div>
          </div>
          <div
            class="flex-1 flex justify-start lg:justify-end items-center gap-2 flex-wrap"
          >
            @for (s of sizes; track s) {
              <div
                class="flex-1 min-w-[60px] max-w-[60px] h-8 p-1 rounded-xl transition-colors cursor-pointer border"
                [class]="
                  selectedSizes().includes(s)
                    ? 'border-primary-500 dark:border-primary-400'
                    : 'border-surface-200 dark:border-surface-700'
                "
                appKeyClick
                [attr.aria-pressed]="selectedSizes().includes(s)"
                [attr.aria-label]="'Size ' + s"
                (click)="toggleSize(s)"
              >
                <div
                  class="w-full h-full flex justify-center items-center rounded-lg"
                  [class]="
                    selectedSizes().includes(s)
                      ? 'bg-primary-600'
                      : 'bg-surface-200 dark:bg-surface-700'
                  "
                >
                  <span
                    class="text-sm font-medium"
                    [class]="
                      selectedSizes().includes(s)
                        ? 'text-white'
                        : 'dark:text-surface-0 text-surface-950'
                    "
                    >{{ s }}</span
                  >
                </div>
              </div>
            }
          </div>
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-200 dark:border-surface-700" />
        </div>

        <div
          class="p-6 flex flex-col lg:flex-row justify-start items-start gap-4"
        >
          <div
            class="w-full lg:w-96 flex flex-col justify-start items-start gap-2"
          >
            <div
              class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
            >
              Color Variants
            </div>
            <div
              class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
            >
              Upload pictures with your colors
            </div>
          </div>
          <div class="flex-1 flex justify-end items-center gap-2 flex-wrap">
            @for (c of selectedColors(); track c) {
              <div
                class="relative w-8 h-8 rounded-full border border-surface-200 dark:border-surface-700 cursor-pointer group"
                [class]="colorClass(c)"
                appKeyClick
                [attr.aria-label]="'Remove color ' + c"
                (click)="removeColor(c)"
              >
                <div
                  class="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 rounded-full"
                >
                  <i class="pi pi-times text-white text-xs"></i>
                </div>
              </div>
            }
            <div
              class="w-8 h-8 bg-surface-100 dark:bg-surface-700 rounded-full border border-surface-200 dark:border-surface-700 flex justify-center items-center cursor-pointer hover:bg-surface-200 dark:hover:bg-surface-600 transition-colors"
              appKeyClick
              aria-label="Add color"
              (click)="colorMenu.toggle($event)"
            >
              <i
                class="pi pi-plus text-surface-600 dark:text-surface-300 text-xs"
              ></i>
            </div>
            <p-menu
              #colorMenu
              [model]="colorMenuItems()"
              [popup]="true"
              appendTo="body"
            />
          </div>
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-200 dark:border-surface-700" />
        </div>

        <div
          class="p-6 flex flex-col lg:flex-row justify-between items-center gap-4"
        >
          <div
            class="w-full lg:w-96 text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
          >
            Cargo Company
          </div>
          <div class="w-full lg:w-96 min-w-0">
            <app-custom-dropdown
              wrapperClass=""
              [multiple]="true"
              [options]="cargoCompanies"
              labelField="label"
              valueField="value"
              placeholder="Select cargo companies"
              appendTo="body"
              [panelStyle]="null"
              [filter]="false"
              [showClear]="false"
              [(ngModel)]="product.cargoCompany"
            >
              <ng-template #selectedItems>
                @if (cargoLabel()) {
                  <span>{{ cargoLabel() }}</span>
                }
              </ng-template>
            </app-custom-dropdown>
          </div>
        </div>
      </div>

      <div
        class="w-full xl:w-[35%] bg-surface-50 dark:bg-surface-800 flex flex-col overflow-hidden rounded-2xl border border-surface-200 dark:border-surface-700"
      >
        <div class="px-6 py-4 flex justify-start items-start gap-4">
          <div
            class="text-surface-950 dark:text-surface-0 text-xl font-medium leading-7"
          >
            Product Preview
          </div>
        </div>
        <div class="px-6 py-2">
          <p-divider class="border-surface-300 dark:border-surface-600" />
        </div>
        <div class="p-6 flex flex-col justify-start items-start gap-4">
          @if (!coverImage()) {
            <div
              class="w-full h-96 p-2 rounded-xl border flex flex-col justify-center items-center gap-6 cursor-pointer transition-colors"
              [class]="dropClass('cover')"
              appKeyClick
              aria-label="Upload cover image"
              (click)="trigger('cover')"
              (dragover)="onDragOver($event, 'cover')"
              (dragleave)="onDragLeave($event)"
              (drop)="onDrop($event, 'cover')"
            >
              <div class="flex flex-col justify-center items-center gap-4">
                <div class="w-12 h-12">
                  <i
                    class="pi pi-cloud-upload text-surface-500 dark:text-surface-400 text-4xl!"
                  ></i>
                </div>
                <div
                  class="text-center text-surface-500 dark:text-surface-400 text-xl font-medium leading-7"
                >
                  Drop or select a cover image
                </div>
                <div
                  class="text-primary-600 dark:text-primary-400 text-lg font-medium underline leading-7"
                >
                  Upload
                </div>
              </div>
            </div>
          } @else {
            <div
              class="w-full h-96 p-4 rounded-3xl flex flex-col justify-end items-start gap-2 overflow-hidden relative group cursor-pointer transition-shadow"
              [class]="
                dragOver() === 'cover'
                  ? 'ring-2 ring-primary-500 dark:ring-primary-400'
                  : ''
              "
              (dragover)="onDragOver($event, 'cover')"
              (dragleave)="onDragLeave($event)"
              (drop)="onDrop($event, 'cover')"
            >
              <div class="absolute inset-0 rounded-3xl overflow-hidden">
                <img
                  class="w-full h-full object-cover"
                  [src]="coverImage()"
                  [alt]="product.name || 'Product preview'"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"
                ></div>
              </div>
              <button
                pButton
                severity="danger"
                size="small"
                [rounded]="true"
                class="p-button-icon-only absolute! top-2 right-2 w-8 h-8 p-0 shadow-lg z-20"
                aria-label="Remove cover image"
                (click)="removeImage($event, 'cover')"
              >
                <i class="pi pi-trash"></i>
              </button>
              <div
                class="relative z-10 w-full p-4 bg-surface-0 dark:bg-surface-900 rounded-2xl shadow-xl flex flex-col justify-start items-start gap-2 overflow-hidden"
              >
                <div class="w-full flex flex-col gap-2">
                  <div class="w-full flex justify-between items-start gap-2">
                    <div
                      class="flex-1 text-surface-500 dark:text-surface-400 text-base sm:text-lg font-medium leading-6 sm:leading-7 line-clamp-2 min-w-0"
                    >
                      {{ product.name || 'Product Name' }}
                    </div>
                    <div class="flex justify-start items-center gap-2 shrink-0">
                      <div
                        class="p-2 rounded-lg border border-surface-200 dark:border-surface-700 flex justify-center items-center cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
                      >
                        <i
                          class="pi pi-heart text-surface-500 dark:text-surface-400 text-sm sm:text-base"
                        ></i>
                      </div>
                      <div
                        class="p-2 rounded-lg border border-surface-200 dark:border-surface-700 flex justify-center items-center cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
                      >
                        <i
                          class="pi pi-shopping-cart text-surface-500 dark:text-surface-400 text-sm sm:text-base"
                        ></i>
                      </div>
                    </div>
                  </div>
                  <div class="w-full flex justify-between items-center">
                    <div
                      class="text-surface-950 dark:text-surface-0 text-xl sm:text-2xl font-medium leading-8 sm:leading-loose break-all"
                    >
                      \${{ product.price || '0.00' }}
                    </div>
                    <div
                      class="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 rounded-md flex justify-start items-center gap-1"
                    >
                      <i
                        class="pi pi-star-fill text-yellow-600 dark:text-yellow-400 text-xs!"
                      ></i>
                      <div
                        class="text-yellow-600 dark:text-yellow-400 text-sm font-semibold leading-tight"
                      >
                        0.0
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }

          <div class="w-full flex justify-start items-start gap-4">
            @for (img of additionalImages(); track $index; let i = $index) {
              <div
                class="flex-1 aspect-square p-2 rounded-xl border flex flex-col justify-center items-center gap-6 cursor-pointer transition-colors"
                [class]="dropClass(slot(i))"
                appKeyClick
                [attr.aria-label]="'Upload image ' + (i + 1)"
                (click)="trigger(slot(i))"
                (dragover)="onDragOver($event, slot(i))"
                (dragleave)="onDragLeave($event)"
                (drop)="onDrop($event, slot(i))"
              >
                @if (img) {
                  <div class="relative w-full h-full">
                    <img
                      [src]="img"
                      alt="Additional image"
                      class="w-full h-full object-cover rounded-lg"
                    />
                    <button
                      pButton
                      severity="danger"
                      size="small"
                      [rounded]="true"
                      class="p-button-icon-only absolute! top-2 right-2 w-6 h-6 p-0 shadow-lg z-20"
                      [attr.aria-label]="'Remove image ' + (i + 1)"
                      (click)="removeImage($event, slot(i))"
                    >
                      <i class="pi pi-trash"></i>
                    </button>
                  </div>
                } @else {
                  <div class="flex flex-col justify-center items-center gap-2">
                    <i
                      class="pi pi-cloud-upload text-surface-500 dark:text-surface-400 text-lg!"
                    ></i>
                    <div
                      class="text-primary-600 dark:text-primary-400 text-sm font-medium underline leading-tight"
                    >
                      Upload
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
      <input
        #fileInput
        type="file"
        accept="image/*"
        class="hidden"
        (change)="onFileChange($event)"
      />
    </div>
    <div class="p-6">
      <div class="flex justify-end">
        <app-custom-button
          label="Add Product"
          styleClass="px-6 rounded-xl text-base leading-[normal] font-medium"
          (clicked)="addProduct()"
        />
      </div>
    </div>
  `,
})
export class NewProduct {
  constructor(private readonly messages: MessageService) {}

  private readonly fileInput =
    viewChild.required<ElementRef<HTMLInputElement>>('fileInput');

  product = { ...NEW_PRODUCT_DEFAULT };
  readonly categories = PRODUCT_CATEGORIES;
  readonly cargoCompanies = CARGO_COMPANIES;
  readonly genders = GENDER_OPTIONS;
  readonly sizes = NEW_PRODUCT_SIZES;

  readonly selectedSizes = signal<string[]>([]);
  readonly selectedColors = signal<string[]>([...DEFAULT_COLORS]);
  readonly coverImage = signal<string | null>(null);
  readonly additionalImages = signal<(string | null)[]>([null, null, null]);
  readonly dragOver = signal<UploadTarget | null>(null);
  readonly submitted = signal(false);
  private pending: UploadTarget = 'cover';

  readonly colorMenuItems = computed<MenuItem[]>(() =>
    COLOR_OPTIONS.filter((c) => !this.selectedColors().includes(c.value)).map(
      (c) => ({ label: c.name, command: () => this.addColor(c.value) }),
    ),
  );

  slot(i: number): UploadTarget {
    return ('image' + (i + 1)) as UploadTarget;
  }

  dropClass(t: UploadTarget): string {
    return this.dragOver() === t
      ? 'border-primary-500 dark:border-primary-400 bg-surface-100 dark:bg-surface-600'
      : 'bg-surface-50 border-surface-300 dark:bg-surface-700 dark:border-surface-600 dark:hover:bg-surface-600 hover:bg-surface-100';
  }

  cargoLabel(): string {
    const v = this.product.cargoCompany ?? [];
    if (!v.length) return '';
    const first = CARGO_COMPANIES.find((c) => c.value === v[0])?.label ?? v[0];
    return v.length > 1 ? `${first} (+${v.length - 1} more)` : first;
  }

  colorClass(v: string): string {
    return COLOR_OPTIONS.find((c) => c.value === v)?.class ?? 'bg-gray-500';
  }

  toggleSize(s: string): void {
    const cur = this.selectedSizes();
    this.selectedSizes.set(
      cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s],
    );
  }

  addColor(v: string): void {
    if (!this.selectedColors().includes(v))
      this.selectedColors.set([...this.selectedColors(), v]);
  }

  removeColor(v: string): void {
    this.selectedColors.set(this.selectedColors().filter((c) => c !== v));
  }

  async copyCode(): Promise<void> {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(this.product.code);
      this.messages.add({ severity: 'info', summary: 'Copied', detail: this.product.code, life: 2000 });
    } catch {
      this.messages.add({ severity: 'warn', summary: 'Copy failed', detail: this.product.code, life: 3000 });
    }
  }

  trigger(t: UploadTarget): void {
    this.pending = t;
    this.fileInput().nativeElement.click();
  }

  onFileChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.readImage(input.files?.[0], this.pending);
    input.value = '';
  }

  onDragOver(e: DragEvent, t: UploadTarget): void {
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    this.dragOver.set(t);
  }

  onDragLeave(e: DragEvent): void {
    const related = e.relatedTarget as Node | null;
    if (related && (e.currentTarget as HTMLElement).contains(related)) return;
    this.dragOver.set(null);
  }

  onDrop(e: DragEvent, t: UploadTarget): void {
    e.preventDefault();
    this.dragOver.set(null);
    this.readImage(e.dataTransfer?.files?.[0], t);
  }

  removeImage(e: Event, t: UploadTarget): void {
    e.stopPropagation();
    this.setImage(t, null);
  }

  /** Upload giả lập: đọc file thành data URL, giữ trong bộ nhớ. */
  private readImage(file: File | undefined, t: UploadTarget): void {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => this.setImage(t, reader.result as string);
    reader.readAsDataURL(file);
  }

  private setImage(t: UploadTarget, url: string | null): void {
    if (t === 'cover') {
      this.coverImage.set(url);
      return;
    }
    const list = [...this.additionalImages()];
    list[Number(t.slice(-1)) - 1] = url;
    this.additionalImages.set(list);
  }

  addProduct(): void {
    this.submitted.set(true);
    if (!this.product.name.trim()) {
      this.messages.add({
        severity: 'error',
        summary: 'Validation',
        detail: 'Product name is required',
        life: 2500,
      });
      return;
    }
    this.messages.add({
      severity: 'success',
      summary: 'Product added',
      detail: this.product.name,
      life: 2500,
    });
    this.product = { ...NEW_PRODUCT_DEFAULT };
    this.selectedSizes.set([]);
    this.selectedColors.set([...DEFAULT_COLORS]);
    this.coverImage.set(null);
    this.additionalImages.set([null, null, null]);
    this.submitted.set(false);
  }
}
