import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import {
  DELIVERY_STEPS,
  DeliveryStatus,
  HISTORY_ORDERS,
  ORDER_CARD_ART,
  ORDER_CARD_BRAND,
  ORDER_FILTERS,
} from '../../mock/ecommerce/order-history.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-order-history',
  standalone: true,
  imports: [
    FormsModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    TagModule,
  ],
  template: `
    <div class="p-6 card">
      <div
        class="flex flex-col xl:flex-row justify-between items-start gap-6 mb-6"
      >
        <div class="flex flex-wrap gap-3">
          @for (f of filters; track f.value) {
            <button
              class="px-[18px] py-[9px] rounded-xl text-base font-medium border transition-colors whitespace-nowrap cursor-pointer"
              [class]="
                activeFilter() === f.value
                  ? 'bg-primary-50 border-primary-200 dark:bg-primary-900/20 dark:border-primary-800 dark:text-primary-100 shadow-sm text-primary-950'
                  : 'border-surface-200 dark:border-surface-700 dark:hover:bg-surface-700 dark:text-surface-0 hover:bg-surface-50 text-surface-950'
              "
              (click)="activeFilter.set(f.value)"
            >
              {{ f.label }}
            </button>
          }
        </div>
        <div class="w-full xl:w-[217px]">
          <p-iconfield iconPosition="left">
            <p-inputicon
              class="pi pi-search text-surface-500 dark:text-surface-400"
            />
            <input
              type="text"
              pInputText
              placeholder="Search"
              class="w-full"
              [ngModel]="search()"
              (ngModelChange)="search.set($event)"
            />
          </p-iconfield>
        </div>
      </div>

      <div class="flex flex-col gap-6">
        @for (o of orders(); track o.id) {
          <div
            class="rounded-3xl border border-surface-200 dark:border-surface-700 overflow-hidden"
          >
            <div
              class="p-6 xl:p-8 relative cursor-pointer hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors"
              (click)="toggle(o.id)"
            >
              <div
                class="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 xl:gap-6 pr-8"
              >
                <div class="flex items-center gap-4 xl:gap-8 w-full xl:w-auto">
                  <img
                    class="w-12 h-12 rounded-lg shrink-0"
                    [src]="o.image"
                    [alt]="o.product"
                  />
                  <div
                    class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-1 xl:flex-none"
                  >
                    <div class="flex items-center gap-1">
                      <span
                        class="text-surface-500 dark:text-surface-400 text-base xl:text-lg font-medium"
                        >Order No:
                      </span>
                      <span
                        class="text-surface-950 dark:text-surface-0 text-base xl:text-lg font-medium"
                        >{{ o.orderNumber }}</span
                      >
                    </div>
                    <div class="block sm:hidden">
                      <p-tag
                        class="text-xs font-semibold whitespace-nowrap"
                        [value]="o.statusLabel"
                        [severity]="o.statusColor"
                      />
                    </div>
                  </div>
                </div>
                <div
                  class="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 xl:gap-8 w-full xl:w-auto"
                >
                  <div class="hidden sm:block xl:w-40">
                    <p-tag
                      class="text-sm font-semibold whitespace-nowrap"
                      [value]="o.statusLabel"
                      [severity]="o.statusColor"
                    />
                  </div>
                  <div
                    class="flex justify-between items-center gap-4 w-full sm:w-auto"
                  >
                    <div
                      class="text-surface-500 dark:text-surface-400 text-base xl:text-lg font-medium xl:w-44"
                    >
                      {{ o.date }}
                    </div>
                    <div
                      class="text-green-600 dark:text-green-400 text-base xl:text-lg font-medium xl:w-32"
                    >
                      {{ o.total }}
                    </div>
                  </div>
                </div>
              </div>
              <i
                class="pi pi-chevron-down text-surface-500 transition-transform duration-200 dark:text-surface-400 text-lg xl:text-xl absolute right-6 xl:right-8 top-1/2 -translate-y-1/2 pointer-events-none"
                [class]="expanded()[o.id] ? 'rotate-180' : 'rotate-0'"
              ></i>
            </div>
            <div
              class="grid transition-[grid-template-rows] duration-300 ease-out"
              [style.grid-template-rows]="expanded()[o.id] ? '1fr' : '0fr'"
            >
              <div class="overflow-hidden min-h-0">
                <div
                  class="border-t border-surface-200 dark:border-surface-700 overflow-x-auto"
                >
                  <div class="p-7">
                    <div class="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-7">
                      <div class="flex items-start gap-4">
                        <img
                          class="w-[116px] h-[116px] rounded-xl"
                          [src]="o.image"
                          [alt]="o.product"
                        />
                        <div class="flex flex-col gap-3">
                          <div class="flex items-center gap-3">
                            <span
                              class="text-surface-500 dark:text-surface-400 text-sm font-medium"
                              >Seller</span
                            >
                            <div class="flex items-center gap-1">
                              <i
                                class="pi pi-verified text-surface-950 dark:text-surface-0 text-base"
                              ></i>
                              <span
                                class="text-surface-950 dark:text-surface-0 text-xs font-semibold"
                                >{{ o.seller }}</span
                              >
                            </div>
                          </div>
                          <div class="flex flex-col gap-1">
                            <div
                              class="text-surface-950 dark:text-surface-0 text-lg font-medium"
                            >
                              {{ o.product }}
                            </div>
                            <div
                              class="text-surface-500 dark:text-surface-400 text-sm"
                            >
                              {{ o.variant }}
                            </div>
                          </div>
                          <div>
                            <span
                              class="text-surface-500 dark:text-surface-400 text-sm"
                              >Select Number/Size:
                            </span>
                            <span
                              class="text-surface-950 dark:text-surface-0 text-sm font-medium"
                              >{{ o.size }}</span
                            >
                          </div>
                        </div>
                      </div>
                      <div class="flex flex-col gap-4">
                        <div
                          class="text-surface-900 dark:text-surface-0 text-base font-medium"
                        >
                          Credit Card
                        </div>
                        <div class="flex items-start gap-4">
                          <div
                            class="w-44 h-24 relative bg-linear-to-br from-primary to-primary-400/80 rounded-xl overflow-hidden backdrop-blur-sm"
                          >
                            <img
                              [src]="cardArt"
                              alt=""
                              class="absolute inset-0 w-full h-full"
                            />
                          </div>
                          <div class="flex flex-col gap-2">
                            <div
                              class="text-green-600 dark:text-green-400 text-2xl font-medium"
                            >
                              {{ o.total }}
                            </div>
                            <div
                              class="text-surface-900 dark:text-surface-0 text-base font-medium"
                            >
                              {{ o.cardNumber }}
                            </div>
                            <div
                              class="text-surface-500 dark:text-surface-400 text-base"
                            >
                              {{ cardBrand }}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      class="h-px bg-surface-200 dark:bg-surface-700 my-6"
                    ></div>
                    <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      <div class="flex flex-col gap-6">
                        <div class="relative h-4">
                          <div class="absolute inset-0 flex items-center">
                            <div
                              class="h-0.5 w-full bg-surface-200 dark:bg-surface-700"
                            ></div>
                          </div>
                          <div class="absolute inset-0 flex items-center">
                            <div
                              class="h-0.5 transition-all duration-500 bg-primary"
                              [class]="barWidth(o.deliveryStatus)"
                            ></div>
                          </div>
                          <div class="relative flex justify-between">
                            @for (s of steps; track s; let i = $index) {
                              <div
                                class="w-4 h-4 rounded-full border-2 bg-white dark:bg-surface-900 transition-colors"
                                [class]="
                                  progress(o.deliveryStatus) >= i + 1
                                    ? 'border-primary'
                                    : 'border-surface-200 dark:border-surface-700'
                                "
                              ></div>
                            }
                          </div>
                        </div>
                        <div
                          class="flex justify-between text-sm font-medium mb-2"
                        >
                          @for (s of steps; track s; let i = $index) {
                            <span
                              [class]="stepTextClass(o.deliveryStatus, i)"
                              >{{ s }}</span
                            >
                          }
                        </div>
                        <div class="flex flex-col gap-2">
                          <div class="flex items-center justify-between">
                            <div>
                              <span
                                class="text-surface-500 dark:text-surface-400 text-sm"
                                >Estimated delivery date:
                              </span>
                              <span
                                class="text-surface-900 dark:text-surface-100 text-sm"
                                >{{ o.estimatedDelivery }}</span
                              >
                            </div>
                            <button
                              pButton
                              class="font-medium p-button-link p-0"
                            >
                              <i class="pi pi-map-marker"></i>Cargo tracking
                            </button>
                          </div>
                          <div>
                            <span
                              class="text-surface-500 dark:text-surface-400 text-sm"
                              >Person to receive:
                            </span>
                            <span
                              class="text-surface-900 dark:text-surface-100 text-sm"
                              >{{ o.recipient }}</span
                            >
                          </div>
                        </div>
                      </div>
                      <div class="flex flex-col gap-6">
                        <div
                          class="text-surface-900 dark:text-surface-0 text-base font-medium"
                        >
                          Delivery Address
                        </div>
                        <div class="flex flex-col gap-2">
                          <div
                            class="text-surface-500 dark:text-surface-400 text-sm font-medium"
                          >
                            {{ o.deliveryAddress.title }}
                          </div>
                          <div
                            class="text-surface-500 dark:text-surface-400 text-sm"
                          >
                            {{ o.deliveryAddress.address }}
                          </div>
                          <div
                            class="text-surface-500 dark:text-surface-400 text-sm"
                          >
                            {{ o.deliveryAddress.city }}
                          </div>
                          <div
                            class="text-surface-500 dark:text-surface-400 text-sm"
                          >
                            {{ o.deliveryAddress.name }}
                            {{ o.deliveryAddress.phone }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        } @empty {
          <div class="text-center py-12">
            <div class="text-surface-500 dark:text-surface-400 text-lg mb-2">
              No orders found
            </div>
            <div class="text-surface-400 dark:text-surface-500 text-base">
              Try adjusting your search or filter criteria
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class OrderHistory {
  readonly filters = ORDER_FILTERS;
  readonly steps = DELIVERY_STEPS;
  readonly cardArt = ORDER_CARD_ART;
  readonly cardBrand = ORDER_CARD_BRAND;

  readonly search = signal('');
  readonly activeFilter = signal('all');
  readonly expanded = signal<Record<number, boolean>>({});

  readonly orders = computed(() => {
    let list = HISTORY_ORDERS;
    const f = this.activeFilter();
    if (f !== 'all') list = list.filter((o) => o.status === f);
    const q = this.search().trim().toLowerCase();
    if (q)
      list = list.filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q) ||
          o.variant.toLowerCase().includes(q),
      );
    return list;
  });

  toggle(id: number): void {
    this.expanded.update((e) => ({ ...e, [id]: !e[id] }));
  }

  progress(s: DeliveryStatus): number {
    switch (s) {
      case 'processing':
        return 2;
      case 'shipping':
      case 'in_transit':
        return 3;
      case 'delivered':
      case 'completed':
        return 4;
      default:
        return 1;
    }
  }

  barWidth(s: DeliveryStatus): string {
    return ['w-0', 'w-1/3', 'w-2/3', 'w-full'][this.progress(s) - 1];
  }

  stepTextClass(s: DeliveryStatus, i: number): string {
    if (this.progress(s) < i + 1)
      return 'text-surface-500 dark:text-surface-400';
    return i === 0
      ? 'text-surface-950 dark:text-surface-0'
      : 'text-surface-900 dark:text-surface-100';
  }
}
