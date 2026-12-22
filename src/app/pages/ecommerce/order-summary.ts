import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ORDER_SUMMARY } from '../../mock/ecommerce/order-summary.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-order-summary',
  standalone: true,
  imports: [CurrencyPipe, ButtonModule],
  template: `
    <div class="bg-surface-0 dark:bg-surface-900 relative card">
      <div
        class="bg-emerald-50 dark:bg-emerald-900/20 border-b border-surface-200 dark:border-surface-700"
      >
        <div class="max-w-6xl mx-auto p-6">
          <div class="flex justify-center items-start gap-2">
            <div class="flex-1 flex justify-start items-center gap-6">
              <div class="p-3.5 bg-emerald-400/25 rounded-full">
                <div
                  class="p-3.5 bg-emerald-400 rounded-full flex justify-center items-center"
                >
                  <i class="pi pi-check text-emerald-50 text-lg"></i>
                </div>
              </div>
              <div
                class="flex-1 flex flex-col justify-center items-start gap-1"
              >
                <div
                  class="text-surface-900 dark:text-surface-100 text-sm font-normal leading-tight"
                >
                  {{ s.thanks }}
                </div>
                <div
                  class="text-emerald-700 dark:text-emerald-400 text-2xl font-medium leading-loose"
                >
                  {{ s.title }}
                </div>
                <div
                  class="text-surface-900 dark:text-surface-100 text-sm font-normal leading-tight"
                >
                  {{ s.message }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="max-w-6xl mx-auto px-6 py-8">
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div class="xl:col-span-2 space-y-4">
            <div class="space-y-4">
              @for (item of s.items; track item.name) {
                <div
                  class="bg-white dark:bg-surface-800 rounded-xl p-4 flex gap-4"
                >
                  <img
                    class="w-28 h-36 rounded-lg object-cover"
                    [src]="item.image"
                    [alt]="item.name"
                  />
                  <div class="flex-1 flex flex-col justify-between">
                    <div>
                      <h3
                        class="text-surface-950 dark:text-surface-0 text-base font-medium mb-1"
                      >
                        {{ item.name }}
                      </h3>
                      <p class="text-surface-500 dark:text-surface-400 text-sm">
                        {{ item.description }}
                      </p>
                    </div>
                    <div
                      class="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2"
                    >
                      <div
                        class="text-primary-600 dark:text-primary-400 text-xl sm:text-2xl font-medium"
                      >
                        {{ item.price | currency: 'USD' }}
                      </div>
                      <div
                        class="flex items-center gap-2 text-surface-500 dark:text-surface-400 text-xs sm:text-sm"
                      >
                        <i class="pi pi-calendar text-sm"></i
                        ><span>{{ item.delivery }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
          <div class="xl:col-span-1">
            <div
              class="bg-white dark:bg-surface-800 rounded-2xl shadow-lg p-6 space-y-6 xl:-mt-32"
            >
              <div class="space-y-2">
                <h3
                  class="text-surface-900 dark:text-surface-100 text-base font-medium"
                >
                  Credit Card
                </h3>
                <div class="flex items-center gap-4">
                  <div
                    class="w-[80px] h-12 relative bg-linear-to-br from-primary to-primary-400/80 rounded-sm overflow-hidden backdrop-blur-sm"
                  >
                    <img
                      [src]="s.card.art"
                      alt=""
                      class="absolute inset-0 w-full h-full"
                    />
                  </div>
                  <div class="flex-1 flex flex-col gap-0.5">
                    <div
                      class="text-surface-900 dark:text-surface-100 text-base font-medium"
                    >
                      {{ s.card.number }}
                    </div>
                    <div
                      class="text-surface-500 dark:text-surface-400 text-base"
                    >
                      {{ s.card.brand }}
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="w-full border-t border-surface-200 dark:border-surface-600"
              ></div>
              <div class="space-y-3">
                <h4
                  class="text-surface-700 dark:text-surface-200 text-sm font-medium"
                >
                  Delivery Address
                </h4>
                <div
                  class="text-surface-600 dark:text-surface-300 text-sm space-y-1"
                >
                  <p>{{ s.address.line }}</p>
                  <p class="text-surface-500 dark:text-surface-400 mt-2">
                    {{ s.address.contact }}
                  </p>
                </div>
              </div>
              <div
                class="w-full border-t border-surface-200 dark:border-surface-600"
              ></div>
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-surface-500 dark:text-surface-400 text-sm"
                    >Shipping</span
                  >
                  <div class="flex items-center gap-2">
                    <span class="text-emerald-500 font-medium text-sm"
                      >Free</span
                    >
                    <span
                      class="text-surface-500 dark:text-surface-400 text-sm line-through"
                      >{{ s.shippingOriginal | currency: 'USD' }}</span
                    >
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-surface-500 dark:text-surface-400 text-sm"
                    >Discount</span
                  >
                  <span
                    class="text-surface-900 dark:text-surface-100 text-sm font-medium"
                    >{{ s.discount | currency: 'USD' }}</span
                  >
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-surface-500 dark:text-surface-400 text-sm"
                    >VAT</span
                  >
                  <span
                    class="text-surface-900 dark:text-surface-100 text-sm font-medium"
                    >{{ s.vat | currency: 'USD' }}</span
                  >
                </div>
                <div
                  class="w-full border-t border-surface-200 dark:border-surface-600 my-3"
                ></div>
                <div class="flex justify-between items-center">
                  <span
                    class="text-surface-700 dark:text-surface-200 text-sm font-medium"
                    >Total</span
                  >
                  <span class="text-emerald-500 font-semibold text-lg">{{
                    s.total | currency: 'USD'
                  }}</span>
                </div>
              </div>
              <button
                pButton
                class="font-medium w-full py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white"
                (click)="downloadInvoice()"
              >
                Download Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class OrderSummary {
  readonly s = ORDER_SUMMARY;

  /** Hoá đơn giả lập: tạo file text trong trình duyệt. */
  downloadInvoice(): void {
    const lines = [
      'INVOICE',
      '',
      ...this.s.items.map((i) => `${i.name}  $${i.price.toFixed(2)}`),
      '',
      `Shipping: Free`,
      `Discount: $${this.s.discount.toFixed(2)}`,
      `VAT: $${this.s.vat.toFixed(2)}`,
      `Total: $${this.s.total.toFixed(2)}`,
      '',
      `Card: ${this.s.card.number} (${this.s.card.brand})`,
      `Deliver to: ${this.s.address.line}`,
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join('\n')], { type: 'text/plain' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'invoice.txt';
    a.click();
    URL.revokeObjectURL(url);
  }
}
