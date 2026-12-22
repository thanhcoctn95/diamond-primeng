import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { NotificationToastComponent } from '../../shared/components/notification-toast/notification-toast.component';
import {
  LIST_PRODUCTS,
  ListProduct,
} from '../../mock/ecommerce/product-list.mock';
import {
  CART_SUMMARY,
  RECOMMENDED_IDS,
} from '../../mock/ecommerce/shopping-cart.mock';
import { CartStore } from './cart.store';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [
    CurrencyPipe,
    FormsModule,
    ButtonModule,
    DividerModule,
    InputNumberModule,
    InputTextModule,
    NotificationToastComponent,
  ],
  providers: [MessageService],
  template: `
    <app-notification-toast />
    <div class="flex flex-col card">
      <div class="flex flex-col xl:flex-row">
        <div
          class="flex-1 xl:border-r border-surface-200 dark:border-surface-700 flex flex-col overflow-hidden"
        >
          @for (item of cart.items(); track item.id; let last = $last) {
            <div
              class="p-4 sm:p-6 bg-surface-0 dark:bg-surface-900 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <img
                class="w-full! sm:max-w-32! md:max-w-40! h-48! sm:h-full! rounded-xl! sm:flex-1 object-cover! self-stretch"
                [src]="item.image"
                [alt]="item.name"
              />
              <div class="flex-1 w-full flex flex-col gap-3 sm:gap-4">
                <div class="flex flex-col gap-1">
                  <div
                    class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
                  >
                    {{ item.name }}
                  </div>
                  <div
                    class="text-surface-500 dark:text-surface-400 text-sm leading-tight"
                  >
                    {{ item.description }}
                  </div>
                </div>
                <div class="flex flex-col">
                  <div
                    class="text-surface-500 dark:text-surface-400 text-base line-through leading-7"
                  >
                    {{ item.originalPrice | currency: 'USD' }}
                  </div>
                  <div
                    class="text-blue-600 dark:text-blue-400 text-2xl font-medium leading-loose"
                  >
                    {{ item.currentPrice | currency: 'USD' }}
                  </div>
                </div>
                <div class="flex items-center gap-1">
                  <div
                    class="text-green-600 dark:text-green-400 text-base font-medium"
                  >
                    Your earnings
                  </div>
                  <div
                    class="text-green-600 dark:text-green-400 text-base font-medium"
                  >
                    -
                  </div>
                  <div
                    class="text-green-600 dark:text-green-400 text-base font-medium"
                  >
                    ({{ item.earnings | currency: 'USD' }})
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <i
                    class="pi pi-clock text-surface-500 dark:text-surface-400"
                  ></i>
                  <div class="text-surface-500 dark:text-surface-400 text-base">
                    Estimated {{ item.deliveryDate }}
                  </div>
                </div>
              </div>
              <div
                class="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4"
              >
                <p-inputnumber
                  [ngModel]="item.quantity"
                  (ngModelChange)="cart.updateQuantity(item.id, $event)"
                  [showButtons]="true"
                  buttonLayout="horizontal"
                  inputStyleClass="w-12!"
                  ariaLabel="Quantity"
                  [min]="1"
                  [max]="maxQty"
                  [decrementButtonClass]="
                    item.quantity <= 1 ? 'p-disabled' : ''
                  "
                  [incrementButtonClass]="
                    item.quantity >= maxQty ? 'p-disabled' : ''
                  "
                />
                <button
                  pButton
                  severity="danger"
                  [outlined]="true"
                  aria-label="Remove item"
                  (click)="cart.remove(item.id)"
                  class="p-button-icon-only"
                >
                  <i class="pi pi-trash"></i>
                </button>
              </div>
            </div>
            @if (!last) {
              <div class="px-6 py-2">
                <p-divider class="border-surface-200 dark:border-surface-700" />
              </div>
            }
          } @empty {
            <div
              class="p-6 flex flex-col items-center justify-center gap-3 min-h-60 text-surface-500 dark:text-surface-400"
            >
              <i class="pi pi-shopping-cart text-4xl!"></i>
              <div class="text-base">Your cart is empty</div>
            </div>
          }
        </div>

        <div
          class="w-full xl:w-96 bg-surface-50 dark:bg-surface-800 flex flex-col"
        >
          <div class="p-6 flex flex-col gap-4">
            <div class="flex flex-col gap-2">
              <div
                class="text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
              >
                Summary
              </div>
              <div class="py-2">
                <p-divider class="border-surface-200 dark:border-surface-700" />
              </div>
            </div>
            <div class="flex flex-col gap-3">
              <div class="flex justify-between items-center">
                <div class="text-surface-500 dark:text-surface-400 text-base">
                  Subtotal
                </div>
                <div
                  class="text-surface-950 dark:text-surface-0 text-base font-medium"
                >
                  {{ cart.subtotal() | currency: 'USD' }}
                </div>
              </div>
              <div class="flex justify-between items-center">
                <div class="text-green-600 dark:text-green-400 text-base">
                  Your earnings
                </div>
                <div
                  class="text-green-600 dark:text-green-400 text-base font-medium"
                >
                  {{ cart.totalEarnings() | currency: 'USD' }}
                </div>
              </div>
              @if (cart.discountPercent()) {
                <div class="flex justify-between items-center">
                  <div class="text-green-600 dark:text-green-400 text-base">
                    Promotion ({{ cart.discountPercent() }}%)
                  </div>
                  <div
                    class="text-green-600 dark:text-green-400 text-base font-medium"
                  >
                    -{{ cart.discount() | currency: 'USD' }}
                  </div>
                </div>
              }
              <div class="flex justify-between items-center">
                <div class="text-surface-500 dark:text-surface-400 text-base">
                  Shipping
                </div>
                <div class="flex items-center gap-2">
                  <div
                    class="text-green-500 dark:text-green-400 text-base font-medium"
                  >
                    Free
                  </div>
                  <div
                    class="text-surface-950 dark:text-surface-0 text-base font-medium line-through"
                  >
                    {{ summary.shippingOriginal | currency: 'USD' }}
                  </div>
                </div>
              </div>
              <div class="flex justify-between items-center">
                <div class="text-surface-500 dark:text-surface-400 text-base">
                  VAT
                </div>
                <div
                  class="text-surface-950 dark:text-surface-0 text-base font-medium"
                >
                  {{ cart.vat() | currency: 'USD' }}
                </div>
              </div>
            </div>
            <div class="py-2">
              <p-divider class="border-surface-200 dark:border-surface-700" />
            </div>
            <div class="flex justify-between items-center">
              <div class="text-surface-500 dark:text-surface-400 text-base">
                Total
              </div>
              <div
                class="text-surface-950 dark:text-surface-0 text-base font-medium"
              >
                {{ cart.total() | currency: 'USD' }}
              </div>
            </div>
            <button
              pButton
              class="w-full px-3 rounded-xl text-base leading-[normal] font-medium"
              [disabled]="!cart.items().length"
              (click)="checkout()"
            >
              Check Out
            </button>
            <div class="py-2">
              <p-divider class="border-surface-200 dark:border-surface-700" />
            </div>
            <div
              class="flex flex-col sm:flex-row items-stretch sm:items-end gap-2"
            >
              <div class="flex-1 flex flex-col gap-2">
                <label
                  for="promo"
                  class="text-surface-900 dark:text-surface-0 text-base"
                  >Promotion Code</label
                >
                <input
                  id="promo"
                  type="text"
                  pInputText
                  placeholder="Enter Coupon"
                  class="w-full"
                  [(ngModel)]="promoCode"
                  (keydown.enter)="applyPromo()"
                />
              </div>
              <button
                pButton
                severity="contrast"
                class="font-medium w-full sm:w-auto"
                (click)="applyPromo()"
              >
                Apply
              </button>
            </div>
          </div>
          <div class="py-2 bg-surface-50 dark:bg-surface-800">
            <p-divider class="border-surface-200 dark:border-surface-700" />
          </div>
          <div
            class="flex-1 p-6 bg-surface-50 dark:bg-surface-800 flex flex-col gap-3 overflow-hidden"
          >
            <div class="flex justify-between items-center">
              <div class="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="21"
                  viewBox="0 0 20 21"
                  fill="none"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12.7779 5.97253C11.4254 5.06886 10 3.81127 10 2.18468V0.129883C11.9778 0.129883 13.9112 0.716373 15.5557 1.81519C17.2002 2.914 18.4819 4.47579 19.2388 6.30303C19.9956 8.13028 20.1937 10.141 19.8078 12.0808C19.422 14.0206 18.4696 15.8024 17.0711 17.2009C15.6726 18.5995 13.8907 19.5519 11.9509 19.9377C10.0111 20.3236 8.0004 20.1255 6.17315 19.3687C4.34591 18.6118 2.78411 17.3301 1.6853 15.6856C0.58649 14.0411 0 12.1077 0 10.1299H2.0548C3.68139 10.1299 4.93898 11.5553 5.84265 12.9077C6.39205 13.73 7.17295 14.3708 8.0866 14.7493C9.0002 15.1277 10.0055 15.2267 10.9754 15.0338C11.9453 14.8409 12.8363 14.3647 13.5356 13.6654C14.2348 12.9661 14.711 12.0752 14.9039 11.1053C15.0969 10.1354 14.9979 9.13008 14.6194 8.21648C14.2409 7.30283 13.6001 6.52193 12.7779 5.97253Z"
                    class="fill-surface-800 dark:fill-surface-0"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M5.625 0.129885C5.27982 0.129885 5.00402 0.410779 4.96099 0.753263C4.90539 1.19568 4.79075 1.62962 4.6194 2.0433C4.36812 2.64993 3.99983 3.20112 3.53553 3.66542C3.07124 4.12971 2.52005 4.49801 1.91342 4.74928C1.49973 4.92064 1.0658 5.03528 0.623379 5.09087C0.280894 5.13391 0 5.40971 0 5.75488L0 10.1299C1.31322 10.1299 2.61358 9.87123 3.82684 9.36868C5.0401 8.86613 6.1425 8.12953 7.07105 7.20093C7.99965 6.27238 8.73625 5.16998 9.2388 3.95672C9.74135 2.74346 10 1.4431 10 0.129883L5.625 0.129885Z"
                    class="fill-surface-800 dark:fill-surface-0"
                  />
                </svg>
                <div
                  class="text-surface-950 dark:text-surface-0 text-base font-semibold"
                >
                  {{ summary.carrier }}
                </div>
              </div>
              <button
                pButton
                class="font-medium p-button-link px-3 py-2 rounded-full"
              >
                Change<i class="pi pi-chevron-right"></i>
              </button>
            </div>
            <div class="text-surface-500 dark:text-surface-400 text-base">
              {{ summary.deliveryNote }}
            </div>
          </div>
        </div>
      </div>

      <div
        class="p-4 sm:p-6 border-t border-surface-200 dark:border-surface-700 flex flex-col gap-6"
      >
        <div
          class="text-surface-950 dark:text-surface-0 text-lg sm:text-xl font-medium leading-7"
        >
          Recommended For You
        </div>
        <div
          class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
        >
          @for (p of recommended; track p.id) {
            <div
              class="h-96 sm:h-120 p-4 rounded-3xl flex flex-col justify-end items-start gap-2 overflow-hidden relative group cursor-pointer"
            >
              <div class="absolute inset-0 rounded-3xl overflow-hidden">
                <img
                  class="w-full h-full object-cover"
                  [src]="p.image"
                  [alt]="p.name"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"
                ></div>
              </div>
              <div
                class="relative z-10 w-full p-4 bg-surface-0 dark:bg-surface-900 rounded-2xl shadow-xl flex flex-col justify-start items-start gap-2 overflow-hidden"
              >
                <div class="w-full flex flex-col gap-2">
                  <div
                    class="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
                  >
                    <div
                      class="flex-1 text-surface-500 dark:text-surface-400 text-base sm:text-lg font-medium leading-6 sm:leading-7"
                    >
                      {{ p.name }}
                    </div>
                    <div class="flex justify-start items-center gap-2 ml-auto">
                      <div
                        class="p-2 rounded-lg border border-surface-200 dark:border-surface-700 flex justify-center items-center cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
                      >
                        <i
                          class="pi pi-heart text-surface-500 dark:text-surface-400 text-sm sm:text-base"
                        ></i>
                      </div>
                      <div
                        class="p-2 rounded-lg border border-surface-200 dark:border-surface-700 flex justify-center items-center cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
                        (click)="add(p)"
                      >
                        <i
                          class="pi pi-shopping-cart text-surface-500 dark:text-surface-400 text-sm sm:text-base"
                        ></i>
                      </div>
                    </div>
                  </div>
                  <div class="w-full flex justify-between items-center">
                    <div
                      class="text-surface-950 dark:text-surface-0 text-xl sm:text-2xl font-medium leading-8 sm:leading-loose"
                    >
                      {{ p.price | currency: 'USD' }}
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
                        {{ p.rating }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class ShoppingCart {
  readonly cart = inject(CartStore);
  private readonly router = inject(Router);
  private readonly messages = inject(MessageService);

  readonly summary = CART_SUMMARY;
  readonly maxQty = CART_SUMMARY.maxQuantity;
  readonly recommended = RECOMMENDED_IDS.map((id) =>
    LIST_PRODUCTS.find((p) => p.id === id)!,
  ).filter(Boolean);
  promoCode = '';

  applyPromo(): void {
    if (!this.promoCode.trim()) return;
    const pct = this.cart.applyPromo(this.promoCode);
    this.messages.add(
      pct
        ? {
            severity: 'success',
            summary: 'Coupon applied',
            detail: `${pct}% off your subtotal`,
            life: 2500,
          }
        : {
            severity: 'error',
            summary: 'Invalid coupon',
            detail: `"${this.promoCode}" is not a valid code`,
            life: 2500,
          },
    );
  }

  add(p: ListProduct): void {
    this.cart.add({ name: p.name, price: p.price, image: p.image });
    this.messages.add({
      severity: 'success',
      summary: 'Added to cart',
      detail: p.name,
      life: 2000,
    });
  }

  checkout(): void {
    this.router.navigate(['/ecommerce/checkout-form']);
  }
}
