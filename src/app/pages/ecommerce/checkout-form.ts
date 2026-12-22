import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { InputMaskModule } from 'primeng/inputmask';
import { CustomButtonComponent } from '../../shared/components/custom-button/custom-button.component';
import { CustomDropdownComponent } from '../../shared/components/custom-dropdown/custom-dropdown.component';
import { CustomInputComponent } from '../../shared/components/custom-input/custom-input.component';
import { NotificationToastComponent } from '../../shared/components/notification-toast/notification-toast.component';
import {
  CHECKOUT_CARD_ART,
  CHECKOUT_COUNTRIES,
  CHECKOUT_FORM_DEFAULT,
  CHECKOUT_ITEM_META,
} from '../../mock/ecommerce/checkout-form.mock';
import { CART_SUMMARY } from '../../mock/ecommerce/shopping-cart.mock';
import { CartStore } from './cart.store';

type Field =
  'email' | 'cardNumber' | 'expiryDate' | 'cvv' | 'cardholderName' | 'country';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-checkout-form',
  standalone: true,
  imports: [
    FormsModule,
    InputMaskModule,
    CustomButtonComponent,
    CustomDropdownComponent,
    CustomInputComponent,
    NotificationToastComponent,
  ],
  providers: [MessageService],
  template: `
    <app-notification-toast />
    <div class="bg-surface-0 dark:bg-surface-900 relative card">
      <div
        class="bg-surface-50 dark:bg-surface-800 border-b border-surface-200 dark:border-surface-700"
      >
        <div class="max-w-7xl mx-auto p-6 xl:px-8">
          <div class="flex items-center gap-3 mb-8">
            <i
              class="pi pi-arrow-left text-surface-950 dark:text-surface-0 cursor-pointer hover:text-surface-700 dark:hover:text-surface-300"
              (click)="back()"
            ></i>
            <div
              class="text-surface-950 dark:text-surface-0 text-xl font-medium"
            >
              Checkout Form
            </div>
          </div>
          <div class="flex flex-col gap-2">
            <div
              class="text-surface-950 dark:text-surface-0 text-5xl font-semibold"
            >
              \${{ originalTotal().toFixed(2) }}
            </div>
            <div class="flex items-center gap-2">
              <span class="text-surface-500 dark:text-surface-400 text-lg"
                >Profit from discounts</span
              >
              <span
                class="text-green-600 dark:text-green-400 text-lg font-medium"
                >\${{ savings().toFixed(2) }}</span
              >
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-6 xl:px-8 relative">
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div class="xl:col-span-2 space-y-8 pt-12">
            <div class="space-y-6">
              @for (item of items(); track item.id) {
                <div class="flex items-start gap-4">
                  <img
                    class="w-16 h-16 rounded-lg object-cover"
                    [src]="item.thumb"
                    [alt]="item.name"
                  />
                  <div class="flex-1 flex flex-col gap-3 min-w-0">
                    <div
                      class="flex flex-wrap justify-between items-start gap-x-2"
                    >
                      <div
                        class="flex-1 text-surface-950 dark:text-surface-0 text-lg font-medium"
                      >
                        {{ item.name }}
                        @if (item.quantity > 1) {
                          <span
                            class="text-surface-500 dark:text-surface-400 text-base font-normal"
                            >× {{ item.quantity }}</span
                          >
                        }
                      </div>
                      <div
                        class="text-surface-950 dark:text-surface-0 text-base font-medium"
                      >
                        \${{ (item.currentPrice * item.quantity).toFixed(2) }}
                      </div>
                    </div>
                    <div
                      class="w-full border-b border-dashed border-surface-200 dark:border-surface-600"
                    ></div>
                    <div class="flex items-center gap-2 text-sm">
                      <span class="text-green-600 dark:text-green-400"
                        >You saved \${{
                          (item.earnings * item.quantity).toFixed(2)
                        }}</span
                      >
                      <span class="text-surface-500 dark:text-surface-400"
                        >-</span
                      >
                      <span class="text-surface-500 dark:text-surface-400"
                        >with {{ item.discount }}% discount</span
                      >
                    </div>
                  </div>
                </div>
              }
            </div>
            <div
              class="bg-surface-50 dark:bg-surface-800 rounded-xl p-6 space-y-3"
            >
              <div class="flex justify-between items-center">
                <span class="text-surface-500 dark:text-surface-400"
                  >Shipping</span
                >
                <div class="flex items-center gap-2">
                  <span class="text-green-500 dark:text-green-400 font-medium"
                    >Free</span
                  >
                  <span
                    class="text-surface-950 dark:text-surface-0 line-through"
                    >\${{ shippingOriginal.toFixed(2) }}</span
                  >
                </div>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-surface-500 dark:text-surface-400"
                  >Discount</span
                >
                <span class="text-surface-950 dark:text-surface-0 font-medium"
                  >\${{ savings().toFixed(2) }}</span
                >
              </div>
              <div class="flex justify-between items-center">
                <span class="text-surface-500 dark:text-surface-400">VAT</span>
                <span class="text-surface-950 dark:text-surface-0 font-medium"
                  >\${{ cart.vat().toFixed(2) }}</span
                >
              </div>
              <div class="w-full py-2">
                <div
                  class="w-full border-b border-dashed border-surface-200 dark:border-surface-600"
                ></div>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-surface-500 dark:text-surface-400"
                  >Total</span
                >
                <span
                  class="text-surface-950 dark:text-surface-0 font-medium text-lg"
                  >\${{ cart.total().toFixed(2) }}</span
                >
              </div>
            </div>
          </div>

          <div class="xl:col-span-1">
            <div
              class="bg-white dark:bg-surface-800 rounded-3xl shadow-xl p-4 sm:p-8 space-y-6 xl:-mt-40"
            >
              <div
                class="h-44 relative bg-linear-to-br from-primary to-primary-400/80 rounded-2xl overflow-hidden backdrop-blur-sm"
              >
                <img
                  [src]="cardArt"
                  alt=""
                  class="absolute inset-0 w-full h-full"
                />
              </div>
              <app-custom-input
                class="block"
                id="checkout-email"
                type="email"
                label="Email"
                [labelClass]="labelClass"
                wrapperClass="flex flex-col gap-2"
                errorClass="text-red-500"
                [showClear]="false"
                [(ngModel)]="form.email"
                [invalid]="isInvalid('email')"
                [errorText]="form.email ? 'Enter a valid email address' : 'Email is required'"
              />
              <div class="flex flex-col gap-2">
                <label class="text-surface-900 dark:text-surface-0 text-base"
                  >Card Details</label
                >
                <div class="flex flex-col gap-3 w-full">
                  <p-inputmask
                    mask="9999 9999 9999 9999"
                    placeholder="1234 1234 1234 1234"
                    styleClass="w-full"
                    [(ngModel)]="form.cardNumber"
                    [invalid]="isInvalid('cardNumber')"
                  />
                  <div class="flex gap-3 w-full">
                    <p-inputmask
                      mask="99/99"
                      placeholder="MM/YY"
                      styleClass="w-full"
                      class="flex-1"
                      [(ngModel)]="form.expiryDate"
                      [invalid]="isInvalid('expiryDate')"
                    />
                    <p-inputmask
                      mask="999?9"
                      placeholder="CVV"
                      styleClass="w-full"
                      class="flex-1 sm:flex-initial sm:w-36 xl:w-24"
                      [(ngModel)]="form.cvv"
                      [invalid]="isInvalid('cvv')"
                    />
                  </div>
                  @if (
                    isInvalid('cardNumber') ||
                    isInvalid('expiryDate') ||
                    isInvalid('cvv')
                  ) {
                    <small class="text-red-500"
                      >Enter complete card details</small
                    >
                  }
                </div>
              </div>
              <app-custom-input
                class="block"
                id="checkout-cardholder-name"
                label="Cardholder Name"
                [labelClass]="labelClass"
                wrapperClass="flex flex-col gap-2"
                errorClass="text-red-500"
                [showClear]="false"
                [(ngModel)]="form.cardholderName"
                [invalid]="isInvalid('cardholderName')"
                errorText="Cardholder name is required"
              />
              <app-custom-dropdown
                class="block"
                id="checkout-country"
                label="Country"
                [labelClass]="labelClass"
                wrapperClass="flex flex-col gap-2"
                [options]="countries"
                labelField="label"
                valueField="value"
                placeholder="United States"
                appendTo="self"
                [panelStyle]="null"
                [showClear]="false"
                [(ngModel)]="form.country"
              />
              <app-custom-input
                class="block"
                id="checkout-tax-id"
                label="Tax ID number"
                [labelClass]="labelClass"
                wrapperClass="flex flex-col gap-2"
                [showClear]="false"
                [(ngModel)]="form.taxId"
              />
              <app-custom-input
                class="block"
                id="checkout-discount-code"
                label="Discount code"
                [labelClass]="labelClass"
                wrapperClass="flex flex-col gap-2"
                [showClear]="false"
                [(ngModel)]="form.discountCode"
                (blur)="applyDiscount()"
              />
              <app-custom-button
                class="block"
                [label]="'Pay $' + cart.total().toFixed(2)"
                styleClass="w-full px-3 rounded-xl text-base leading-[normal] font-medium"
                [loading]="paying()"
                (clicked)="pay()"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CheckoutForm {
  readonly cart = inject(CartStore);
  private readonly router = inject(Router);
  private readonly messages = inject(MessageService);

  readonly countries = CHECKOUT_COUNTRIES;
  readonly labelClass = 'text-surface-900 dark:text-surface-0 text-base';
  readonly cardArt = CHECKOUT_CARD_ART;
  readonly shippingOriginal = CART_SUMMARY.shippingOriginal;
  form = { ...CHECKOUT_FORM_DEFAULT };
  readonly submitted = signal(false);
  readonly paying = signal(false);

  readonly items = computed(() =>
    this.cart.items().map((i) => {
      const meta = CHECKOUT_ITEM_META[i.id];
      return {
        ...i,
        thumb: meta?.image ?? i.image,
        discount:
          meta?.discount ?? Math.round((i.earnings / i.originalPrice) * 100),
      };
    }),
  );
  readonly originalTotal = computed(() =>
    this.cart.items().reduce((s, i) => s + i.originalPrice * i.quantity, 0),
  );
  readonly savings = computed(
    () => this.cart.totalEarnings() + this.cart.discount(),
  );

  private valid(f: Field): boolean {
    const v = this.form;
    switch (f) {
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim());
      case 'cardNumber':
        return /^\d{4} \d{4} \d{4} \d{4}$/.test(v.cardNumber ?? '');
      case 'expiryDate': {
        const m = /^(\d{2})\/(\d{2})$/.exec(v.expiryDate ?? '');
        return !!m && +m[1] >= 1 && +m[1] <= 12;
      }
      case 'cvv':
        return /^\d{3,4}$/.test((v.cvv ?? '').replace(/_/g, ''));
      case 'cardholderName':
        return !!v.cardholderName.trim();
      default:
        return true;
    }
  }

  isInvalid(f: Field): boolean {
    return this.submitted() && !this.valid(f);
  }

  back(): void {
    this.router.navigate(['/ecommerce/shopping-cart']);
  }

  applyDiscount(): void {
    if (this.form.discountCode.trim())
      this.cart.applyPromo(this.form.discountCode);
  }

  pay(): void {
    this.submitted.set(true);
    const fields: Field[] = [
      'email',
      'cardNumber',
      'expiryDate',
      'cvv',
      'cardholderName',
    ];
    if (!fields.every((f) => this.valid(f))) {
      this.messages.add({
        severity: 'error',
        summary: 'Payment failed',
        detail: 'Please check the highlighted fields',
        life: 2500,
      });
      return;
    }
    this.paying.set(true);
    setTimeout(() => {
      this.paying.set(false);
      this.messages.add({
        severity: 'success',
        summary: 'Payment successful',
        detail: `Charged $${this.cart.total().toFixed(2)}`,
        life: 2500,
      });
      setTimeout(() => this.router.navigate(['/ecommerce/order-summary']), 800);
    }, 800);
  }
}
