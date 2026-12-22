import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { DataViewModule } from 'primeng/dataview';
import { OrderListModule } from 'primeng/orderlist';
import { PickListModule } from 'primeng/picklist';
import { SelectButtonModule } from 'primeng/selectbutton';
import { TagModule } from 'primeng/tag';
import { LabelComponent } from '../../shared/components/label/label.component';
import {
  DATAVIEW_LAYOUT_OPTIONS,
  DATAVIEW_PRODUCTS,
  LIST_PRODUCT_IMAGE_PATH,
  ORDERLIST_MOVIES,
  PICKLIST_SOURCE_MEMBERS,
  PICKLIST_TARGET_MEMBERS,
  type ListProduct,
  type Movie,
  type TeamMember,
} from '../../mock/uikit/list.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-list',
  standalone: true,
  imports: [
    FormsModule,
    AvatarModule,
    ButtonModule,
    DataViewModule,
    OrderListModule,
    PickListModule,
    SelectButtonModule,
    TagModule,
    LabelComponent,
  ],
  styles: [
    `
      :host ::ng-deep .p-orderlist-list-container {
        width: 100%;
      }
      /* Diamond (PrimeNG 22): responsive controls have no padding; move buttons are 30px tall (7px 10.5px). */
      :host ::ng-deep .p-orderlist .p-orderlist-controls {
        padding: 0 !important;
      }
      :host ::ng-deep .p-orderlist .p-orderlist-controls .p-button {
        width: auto;
        height: auto;
        padding: 7px 10.5px;
        line-height: 1;
      }
    `,
  ],
  template: `
    <div class="flex flex-col gap-8">
      <div class="card">
        <div class="font-semibold text-xl">DataView</div>
        <p-dataview [value]="products" [layout]="layout">
          <ng-template #header>
            <div class="flex justify-end">
              <p-select-button [(ngModel)]="layout" [options]="options" [allowEmpty]="false">
                <ng-template #item let-option>
                  <i class="pi" [class.pi-bars]="option === 'list'" [class.pi-table]="option === 'grid'"></i>
                </ng-template>
              </p-select-button>
            </div>
          </ng-template>

          <ng-template #list let-items>
            <div class="flex flex-col">
              @for (item of items; track item.id; let i = $index) {
                <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" [class.border-t]="i !== 0" [class.border-surface]="i !== 0">
                  <div class="md:w-40 relative">
                    <img class="block xl:block mx-auto rounded w-full" [src]="imagePath + item.image" [alt]="item.name" />
                    <p-tag [value]="item.inventoryStatus" [severity]="getSeverity(item)" class="absolute dark:bg-surface-900!" [style]="{ left: '4px', top: '4px' }" />
                  </div>
                  <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                    <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                      <div>
                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                      </div>
                      <div class="bg-surface-100 p-1" style="border-radius: 30px">
                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" [style]="ratingPillStyle">
                          <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                          <i class="pi pi-star-fill text-yellow-500"></i>
                        </div>
                      </div>
                    </div>
                    <div class="flex flex-col md:items-end gap-8">
                      <span class="text-xl font-semibold">{{ '$' + item.price }}</span>
                      <div class="flex flex-row-reverse md:flex-row gap-2">
                        <button pButton [outlined]="true" aria-label="Add to favorites"><i class="pi pi-heart" pButtonIcon></i></button>
                        <button pButton class="flex-auto md:flex-initial whitespace-nowrap" [disabled]="item.inventoryStatus === 'OUTOFSTOCK'">
                          <i class="pi pi-shopping-cart" pButtonIcon></i><span pButtonLabel>Buy Now</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              }
            </div>
          </ng-template>

          <ng-template #grid let-items>
            <div class="grid grid-cols-12 gap-4">
              @for (item of items; track item.id) {
                <div class="col-span-12 sm:col-span-6 lg:col-span-4 p-2">
                  <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded flex flex-col">
                    <div class="bg-surface-50 flex justify-center rounded p-4">
                      <div class="relative mx-auto">
                        <img class="rounded w-full" [src]="imagePath + item.image" [alt]="item.name" style="max-width: 300px" />
                        <p-tag [value]="item.inventoryStatus" [severity]="getSeverity(item)" class="absolute dark:bg-surface-900!" [style]="{ left: '4px', top: '4px' }" />
                      </div>
                    </div>
                    <div class="pt-6">
                      <div class="flex flex-row justify-between items-start gap-2">
                        <div>
                          <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                          <div class="text-lg font-medium mt-1">{{ item.name }}</div>
                        </div>
                        <div class="bg-surface-100 p-1" style="border-radius: 30px">
                          <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" [style]="ratingPillStyle">
                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                            <i class="pi pi-star-fill text-yellow-500"></i>
                          </div>
                        </div>
                      </div>
                      <div class="flex flex-col gap-6 mt-6">
                        <span class="text-2xl font-semibold">{{ '$' + item.price }}</span>
                        <div class="flex gap-2">
                          <button pButton class="flex-auto whitespace-nowrap" [disabled]="item.inventoryStatus === 'OUTOFSTOCK'">
                            <i class="pi pi-shopping-cart" pButtonIcon></i><span pButtonLabel>Buy Now</span>
                          </button>
                          <button pButton [outlined]="true" aria-label="Add to favorites"><i class="pi pi-heart" pButtonIcon></i></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              }
            </div>
          </ng-template>
        </p-dataview>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <div class="lg:w-2/3">
          <div class="card">
            <div class="font-semibold text-xl mb-4">PickList</div>
            <p-pick-list
              [source]="sourceMembers"
              [target]="targetMembers"
              [responsive]="true"
              breakpoint="1500px"
              sourceAriaLabel="Available Members"
              targetAriaLabel="Team Members"
            >
              <ng-template #sourceHeader><label appLabel class="ml-1.5">Available Members</label></ng-template>
              <ng-template #targetHeader><label appLabel class="ml-1.5">Team Members</label></ng-template>
              <ng-template #emptymessagesource>No available options</ng-template>
              <ng-template #emptymessagetarget>No available options</ng-template>
              <ng-template #item let-member>
                <div class="flex items-center gap-3 w-full min-w-0">
                  <p-avatar [image]="member.avatar" shape="circle" [pt]="{ image: { alt: member.name } }" />
                  <div class="flex flex-col min-w-0">
                    <span class="font-medium truncate">{{ member.name }}</span>
                    <span class="text-sm opacity-70 truncate">{{ member.role }}</span>
                  </div>
                </div>
              </ng-template>
            </p-pick-list>
          </div>
        </div>
        <div class="lg:w-1/3">
          <div class="card">
            <div class="font-semibold text-xl mb-4">OrderList</div>
            <p-orderlist [value]="movies" [responsive]="true" breakpoint="1500px" ariaLabel="Movies">
              <ng-template #item let-movie let-index="index">
                <div class="flex items-center gap-3 w-full min-w-0">
                  <span class="opacity-70 tabular-nums w-4 text-right shrink-0">{{ index + 1 }}</span>
                  <span class="truncate">{{ movie.title }}</span>
                </div>
              </ng-template>
            </p-orderlist>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ListDemo {
  readonly imagePath = LIST_PRODUCT_IMAGE_PATH;
  readonly options = DATAVIEW_LAYOUT_OPTIONS;
  readonly ratingPillStyle = {
    'border-radius': '30px',
    'box-shadow': '0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)',
  };

  layout: 'list' | 'grid' = 'list';
  products: ListProduct[] = [...DATAVIEW_PRODUCTS];
  sourceMembers: TeamMember[] = [...PICKLIST_SOURCE_MEMBERS];
  targetMembers: TeamMember[] = [...PICKLIST_TARGET_MEMBERS];
  movies: Movie[] = [...ORDERLIST_MOVIES];

  getSeverity(product: ListProduct): 'success' | 'warn' | 'danger' | null {
    switch (product.inventoryStatus) {
      case 'INSTOCK':
        return 'success';
      case 'LOWSTOCK':
        return 'warn';
      case 'OUTOFSTOCK':
        return 'danger';
      default:
        return null;
    }
  }
}
