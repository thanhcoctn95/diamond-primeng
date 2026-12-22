import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { NotificationToastComponent } from '../../shared/components/notification-toast/notification-toast.component';
import {
  PRODUCT_DESCRIPTION,
  PRODUCT_FEATURES,
  PRODUCT_OVERVIEW,
  PRODUCT_QA,
  PRODUCT_RATING,
  PRODUCT_REVIEWS,
  PRODUCT_SIZES,
  REVIEW_MENU,
} from '../../mock/ecommerce/product-overview.mock';
import { CartStore } from './cart.store';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-product-overview',
  standalone: true,
  imports: [
    CurrencyPipe,
    ButtonModule,
    MenuModule,
    TabsModule,
    TagModule,
    NotificationToastComponent,
  ],
  providers: [MessageService],
  template: `
    <app-notification-toast />
    <div class="md:p-6 card">
      <div class="flex flex-col xl:flex-row justify-start items-start gap-6">
        <div class="w-full xl:flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
          @for (img of p.gallery; track img; let i = $index) {
            <img
              class="w-full aspect-square object-cover rounded-3xl border border-surface-200 dark:border-surface-700"
              [src]="img"
              [alt]="'Product image ' + (i + 1)"
            />
          }
        </div>

        <div
          class="w-full xl:w-96 shrink-0 flex flex-col justify-start items-start gap-6"
        >
          <div
            class="w-full bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-3xl overflow-hidden"
          >
            <div
              class="p-6 border-b border-surface-200 dark:border-surface-700 flex flex-col justify-start items-start gap-4"
            >
              <p-tag
                [value]="p.tag"
                severity="warn"
                class="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
              />
              <div class="w-full flex flex-col justify-start items-start">
                <h1
                  class="text-surface-950 dark:text-surface-0 text-xl font-medium leading-7 mb-1"
                >
                  {{ p.name }}
                </h1>
                <p
                  class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                >
                  {{ p.subtitle }}
                </p>
              </div>
              <div
                class="text-primary-600 dark:text-primary-400 text-2xl font-medium leading-loose"
              >
                {{ p.price | currency: 'USD' }}
              </div>
              <div
                class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
              >
                {{ p.views }}
              </div>
            </div>

            <div
              class="p-6 border-b border-surface-200 dark:border-surface-700 flex flex-col justify-start items-start gap-4"
            >
              <div
                class="text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
              >
                Recommendations
              </div>
              <div class="w-full flex justify-start items-center gap-3">
                @for (img of p.recommendations; track img; let i = $index) {
                  <div
                    class="flex-1 h-20 rounded-xl transition-all cursor-pointer"
                    [class]="
                      selectedRec() === i
                        ? 'dark:ring-offset-surface-900 dark:ring-primary-400 ring-2 ring-offset-2 ring-offset-surface-0 ring-primary-500'
                        : 'dark:ring-surface-700 ring-1 ring-surface-200'
                    "
                    (click)="selectedRec.set(i)"
                  >
                    <img
                      class="w-full h-full object-cover rounded-xl"
                      [src]="img"
                      [alt]="'Recommendation ' + (i + 1)"
                    />
                  </div>
                }
              </div>
            </div>

            <div
              class="p-6 border-b border-surface-200 dark:border-surface-700 flex flex-col justify-start items-start gap-4"
            >
              <div
                class="text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
              >
                Select Number/Size
              </div>
              <div class="w-full flex justify-start items-center gap-2">
                @for (s of sizes; track s.label) {
                  <div
                    class="flex-1 h-8 p-1 rounded-xl transition-colors border flex items-center justify-center"
                    [class]="
                      selectedSize() === s.label
                        ? 'border-primary-500 cursor-pointer dark:border-primary-400'
                        : 'border-surface-200 dark:border-surface-700 ' +
                          (s.available ? 'cursor-pointer' : 'cursor-default')
                    "
                    (click)="s.available ? selectedSize.set(s.label) : null"
                  >
                    <div
                      class="relative w-full h-full flex justify-center items-center rounded-lg"
                      [class]="
                        selectedSize() === s.label
                          ? 'bg-primary-600 text-white'
                          : 'bg-surface-200 dark:bg-surface-700'
                      "
                    >
                      <span
                        class="text-sm leading-none font-medium"
                        [class]="
                          selectedSize() === s.label
                            ? 'text-white'
                            : s.available
                              ? 'dark:text-surface-0 text-surface-950'
                              : 'dark:text-surface-400 text-surface-500'
                        "
                      >
                        {{ s.label }}
                      </span>
                      @if (!s.available) {
                        <div
                          class="absolute inset-0 flex items-center justify-center"
                        >
                          <div
                            class="w-6 h-0.5 bg-surface-500 dark:bg-surface-400"
                          ></div>
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>

            <div class="p-6 flex justify-start items-center gap-2">
              <button
                pButton
                class="font-medium flex-1 w-full self-stretch"
                (click)="addToCart()"
              >
                Add to cart
              </button>
              <button
                pButton
                severity="secondary"
                [outlined]="true"
                class="p-button-icon-only self-stretch"
                aria-label="Add to favorites"
                (click)="favorite.set(!favorite())"
              >
                <i
                  [class]="favorite() ? 'pi pi-heart-fill' : 'pi pi-heart'"
                ></i>
              </button>
              <button
                pButton
                severity="secondary"
                [outlined]="true"
                class="p-button-icon-only self-stretch"
                aria-label="Share"
              >
                <i class="pi pi-share-alt"></i>
              </button>
            </div>
          </div>

          <div
            class="w-full bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-3xl overflow-hidden"
          >
            <div
              class="p-6 border-b border-surface-200 dark:border-surface-700 flex flex-col justify-start items-start gap-4"
            >
              <div class="w-full flex justify-start items-center gap-3">
                <div
                  class="flex-1 text-surface-950 dark:text-surface-0 text-lg font-medium leading-7"
                >
                  Delivery Options
                </div>
                <div class="flex justify-center items-center gap-2">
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
                    class="text-surface-500 dark:text-surface-400 text-base font-semibold leading-none tracking-tight"
                  >
                    {{ p.delivery.brand }}
                  </div>
                </div>
              </div>
              <div class="flex justify-start items-center gap-2">
                <i
                  class="pi pi-calendar text-surface-500 dark:text-surface-400"
                ></i>
                <div
                  class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                >
                  {{ p.delivery.estimate }}
                </div>
              </div>
            </div>
            <div class="px-6 py-4">
              <button
                pButton
                severity="secondary"
                [outlined]="true"
                class="font-medium w-full rounded-full"
              >
                Track the cargo
              </button>
            </div>
          </div>

          <div
            class="w-full p-6 bg-surface-50 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-3xl"
          >
            <div class="flex justify-between items-center mb-4">
              <div class="flex justify-center items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="25"
                  viewBox="0 0 24 25"
                  fill="none"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 24.1299C18.6274 24.1299 24 18.7573 24 12.1299C24 5.50247 18.6274 0.129883 12 0.129883C5.37258 0.129883 0 5.50247 0 12.1299C0 18.7573 5.37258 24.1299 12 24.1299ZM15.7436 5.71999C15.9258 5.07272 15.2977 4.68996 14.724 5.09867L6.71588 10.8036C6.09374 11.2469 6.1916 12.1299 6.86288 12.1299H8.97164V12.1136H13.0815L9.73274 13.2951L8.25644 18.5398C8.07422 19.1871 8.7023 19.5698 9.27602 19.1611L17.2842 13.4562C17.9063 13.013 17.8084 12.1299 17.1372 12.1299H13.9393L15.7436 5.71999Z"
                    class="fill-surface-800 dark:fill-surface-0"
                  />
                </svg>
                <div
                  class="text-surface-950 dark:text-surface-0 text-base font-semibold leading-7 tracking-tight"
                >
                  {{ p.installment.brand }}
                </div>
              </div>
              <button
                pButton
                class="font-medium p-button-link p-2 text-primary-600 dark:text-primary-400"
              >
                Explore<i class="pi pi-arrow-right"></i>
              </button>
            </div>
            <div
              class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
            >
              {{ p.installment.text }}
            </div>
          </div>
        </div>
      </div>

      <div
        class="w-full p-6 bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-3xl grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-6"
      >
        @for (f of features; track f.text) {
          <div class="flex justify-center items-center gap-2">
            <i
              class="text-surface-500 dark:text-surface-400 text-xl"
              [class]="f.icon"
            ></i>
            <div
              class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
            >
              {{ f.text }}
            </div>
          </div>
        }
      </div>

      <div
        class="w-full bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-3xl overflow-hidden mt-6"
      >
        <p-tabs [value]="tab()" (valueChange)="tab.set($any($event))">
          <p-tablist
            class="border-b border-surface-200 dark:border-surface-700"
          >
            @for (t of tabs; track t.value) {
              <p-tab [value]="t.value" class="flex-1 p-4 text-center">
                <span
                  class="text-base"
                  [class]="
                    tab() === t.value
                      ? 'font-medium dark:text-primary-400 text-primary-600'
                      : 'font-normal dark:text-surface-400 text-surface-500'
                  "
                  >{{ t.label }}</span
                >
              </p-tab>
            }
          </p-tablist>
          <p-tabpanels>
            <p-tabpanel value="description" class="block p-6">
              <div class="flex flex-col justify-start items-start gap-8">
                <div class="w-full flex justify-start items-center gap-4">
                  <div class="w-18 h-18 rounded-3xl">
                    <img
                      [src]="p.recommendations[0]"
                      alt="Product thumbnail"
                      class="w-full h-full object-cover rounded-2xl shadow-sm"
                    />
                  </div>
                  <div
                    class="flex-1 flex flex-col justify-start items-start gap-1"
                  >
                    <h3
                      class="text-surface-950 dark:text-surface-0 text-xl font-medium leading-7"
                    >
                      {{ p.name }}
                    </h3>
                    <p
                      class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                    >
                      {{ p.subtitle }}
                    </p>
                  </div>
                </div>
                <div
                  class="w-full flex flex-col justify-start items-start gap-4"
                >
                  <h2
                    class="text-surface-950 dark:text-surface-0 text-2xl font-medium leading-loose"
                  >
                    {{ p.name }}
                  </h2>
                  <p
                    class="text-surface-500 dark:text-surface-400 text-lg font-normal leading-7"
                  >
                    {{ d.intro }}<br /><br />{{ d.body }}
                  </p>
                </div>
                <div
                  class="w-full flex flex-col justify-start items-start gap-4"
                >
                  <h3
                    class="text-surface-950 dark:text-surface-0 text-2xl font-medium leading-loose"
                  >
                    Key Features:
                  </h3>
                  <div class="flex flex-col gap-3">
                    @for (k of d.keyFeatures; track k.title) {
                      <p
                        class="text-surface-500 dark:text-surface-400 text-lg font-normal leading-7"
                      >
                        <strong>{{ k.title }}</strong> – {{ k.text }}
                      </p>
                    }
                  </div>
                </div>
                <div
                  class="w-full flex flex-col justify-start items-start gap-4"
                >
                  <h3
                    class="text-surface-950 dark:text-surface-0 text-2xl font-medium leading-loose"
                  >
                    Designed for Versatility
                  </h3>
                  <div class="flex flex-col gap-3">
                    @for (v of d.versatility; track v) {
                      <p
                        class="text-surface-500 dark:text-surface-400 text-lg font-normal leading-7"
                      >
                        {{ v }}
                      </p>
                    }
                  </div>
                </div>
              </div>
            </p-tabpanel>

            <p-tabpanel value="evaluations" class="block p-0">
              <div class="w-full flex flex-col">
                <div class="w-full flex flex-col xl:flex-row">
                  <div
                    class="w-full xl:w-80 flex flex-col border-b border-surface-200 dark:border-surface-700"
                  >
                    <div class="relative h-80">
                      <div
                        class="absolute left-5 top-4 text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
                      >
                        Average Rating
                      </div>
                      <div
                        class="absolute left-1/2 top-16 transform -translate-x-1/2 w-52 h-52"
                      >
                        <svg
                          viewBox="0 0 100 100"
                          class="w-52 h-52 transform -rotate-90"
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r="35"
                            stroke="rgb(229, 231, 235)"
                            stroke-width="10"
                            fill="none"
                            class="dark:stroke-surface-700"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="35"
                            stroke="rgb(234, 179, 8)"
                            stroke-width="10"
                            fill="none"
                            [attr.stroke-dasharray]="dashArray"
                            stroke-dashoffset="0"
                            stroke-linecap="round"
                          />
                        </svg>
                        <div
                          class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
                        >
                          <i
                            class="pi pi-star-fill text-yellow-500 text-xl"
                          ></i>
                          <div
                            class="text-center text-surface-900 dark:text-surface-0 text-2xl font-medium leading-loose"
                          >
                            {{ rating.average }} / 5
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      class="border-t border-surface-200 dark:border-surface-700 flex min-h-[36px]"
                    >
                      <div
                        class="flex-1 p-2 flex justify-center items-center gap-2"
                      >
                        <div
                          class="w-3 h-3 bg-yellow-500 rounded-sm border border-surface-0 dark:border-surface-800"
                        ></div>
                        <div
                          class="text-center text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
                        >
                          Positive ({{ rating.positive }}%)
                        </div>
                      </div>
                      <div
                        class="w-px bg-surface-200 dark:bg-surface-700"
                      ></div>
                      <div
                        class="flex-1 p-2 flex justify-center items-center gap-2"
                      >
                        <div
                          class="w-3 h-3 bg-surface-200 dark:bg-surface-700 rounded-sm border border-surface-0 dark:border-surface-800"
                        ></div>
                        <div
                          class="text-center text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
                        >
                          Negative ({{ rating.negative }}%)
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    class="flex-1 flex flex-col border-b border-surface-200 dark:border-surface-700 xl:border-l"
                  >
                    <div class="p-6 flex-1 flex flex-col">
                      <div class="flex flex-col gap-4 mb-4">
                        <div
                          class="text-surface-950 dark:text-surface-0 text-base font-medium leading-normal"
                        >
                          Our customer satisfaction
                        </div>
                        <div
                          class="w-full h-px bg-surface-200 dark:bg-surface-700"
                        ></div>
                      </div>
                      <div class="flex-1 flex flex-col justify-between gap-4">
                        @for (b of rating.bars; track b.star) {
                          <div class="flex items-center gap-2">
                            <i
                              class="pi pi-star-fill text-yellow-500 text-sm"
                            ></i>
                            <span
                              class="w-3 text-center text-surface-500 dark:text-surface-400 text-sm font-normal leading-tight"
                              >{{ b.star }}</span
                            >
                            <div
                              class="flex-1 h-1 bg-surface-200 dark:bg-surface-700 rounded-full relative"
                            >
                              <div
                                class="h-full bg-yellow-500 rounded-full"
                                [class]="b.width"
                              ></div>
                            </div>
                          </div>
                        }
                      </div>
                    </div>
                    <div
                      class="border-t border-surface-200 dark:border-surface-700 flex items-stretch min-h-[36px]"
                    >
                      @for (b of starFilters; track b.star; let last = $last) {
                        <div
                          class="flex-1 flex justify-center items-center gap-2 p-2 cursor-pointer transition-colors"
                          [class]="
                            ratingFilter() === b.star
                              ? 'bg-surface-100 dark:bg-surface-700'
                              : 'dark:hover:bg-surface-800 hover:bg-surface-50'
                          "
                          (click)="toggleRating(b.star)"
                        >
                          <i
                            class="pi pi-star-fill text-yellow-500 text-sm"
                          ></i>
                          <span
                            class="hidden sm:inline text-surface-950 dark:text-surface-0 text-base font-medium"
                            >{{ b.star }} ({{ b.count }})</span
                          >
                          <span
                            class="sm:hidden text-surface-950 dark:text-surface-0 text-base font-medium"
                            >{{ b.star }}</span
                          >
                        </div>
                        @if (!last) {
                          <div
                            class="w-px bg-surface-200 dark:bg-surface-700"
                          ></div>
                        }
                      }
                    </div>
                  </div>
                </div>

                <div class="w-full">
                  @for (r of reviews(); track r.email; let last = $last) {
                    <div
                      class="px-6 pt-6 pb-8"
                      [class]="
                        last
                          ? ''
                          : 'border-b border-surface-200 dark:border-surface-700'
                      "
                    >
                      <div class="flex gap-3">
                        <img
                          class="w-8 h-8 mt-1 rounded-full shrink-0"
                          [src]="r.avatar"
                          [alt]="r.name"
                        />
                        <div class="flex-1 min-w-0">
                          <div class="flex items-center gap-2 mb-3">
                            <div
                              class="flex-1 flex flex-col md:flex-row md:items-center gap-2 min-w-0"
                            >
                              <div class="flex items-center gap-2 flex-wrap">
                                <div
                                  class="text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
                                >
                                  {{ r.name }}
                                </div>
                                <div
                                  class="text-surface-500 dark:text-surface-400 text-sm md:text-base font-normal leading-normal"
                                >
                                  ({{ r.email }})
                                </div>
                              </div>
                              <div
                                class="flex items-center gap-2 md:gap-3 md:ml-auto shrink-0"
                              >
                                <div class="flex items-center gap-2">
                                  <div
                                    class="text-surface-500 dark:text-surface-400 text-sm md:text-base font-normal leading-normal whitespace-nowrap"
                                  >
                                    {{ r.date }}
                                  </div>
                                  <div
                                    class="hidden sm:block w-px h-2 bg-surface-200 dark:bg-surface-700"
                                  ></div>
                                  <div
                                    class="text-surface-500 dark:text-surface-400 text-sm md:text-base font-normal leading-normal whitespace-nowrap"
                                  >
                                    {{ r.time }}
                                  </div>
                                </div>
                                <div
                                  class="hidden md:block w-px h-2 bg-surface-200 dark:bg-surface-700"
                                ></div>
                                <div class="flex items-center gap-2">
                                  <span
                                    class="text-surface-950 dark:text-surface-0 text-sm font-medium leading-tight"
                                    >({{ r.rating }})</span
                                  >
                                  <i
                                    class="pi pi-star-fill text-yellow-500 text-sm"
                                  ></i>
                                </div>
                              </div>
                            </div>
                            <div class="relative shrink-0">
                              <button
                                pButton
                                [text]="true"
                                size="small"
                                severity="secondary"
                                class="p-button-icon-only p-2! h-auto!"
                                aria-label="Review actions"
                                (click)="reviewMenu.toggle($event)"
                              >
                                <i class="pi pi-ellipsis-v"></i>
                              </button>
                            </div>
                          </div>
                          <div
                            class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                          >
                            {{ r.text }}
                          </div>
                        </div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </p-tabpanel>

            <p-tabpanel value="qa" class="block p-6">
              <div class="flex flex-col gap-7">
                @for (q of qa; track q.question) {
                  <div class="flex flex-col gap-2">
                    <div
                      class="h-5 px-4 flex justify-between items-center gap-2"
                    >
                      <div
                        class="flex-1 text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
                      >
                        Question
                      </div>
                      <div
                        class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                      >
                        {{ q.questionDate }}
                      </div>
                    </div>
                    <div
                      class="p-4 bg-surface-50 dark:bg-surface-900 rounded-2xl border border-surface-100 dark:border-surface-700"
                    >
                      <div
                        class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                      >
                        {{ q.question }}
                      </div>
                    </div>
                  </div>
                  <div class="pl-16 flex flex-col gap-2">
                    <div
                      class="h-5 px-4 flex justify-between items-center gap-2"
                    >
                      <div
                        class="flex-1 text-surface-900 dark:text-surface-0 text-base font-medium leading-normal"
                      >
                        Answer
                      </div>
                      <div
                        class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                      >
                        {{ q.answerDate }}
                      </div>
                    </div>
                    <div
                      class="p-4 bg-surface-0 dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700"
                    >
                      <div
                        class="text-surface-500 dark:text-surface-400 text-base font-normal leading-normal"
                      >
                        {{ q.answer }}
                      </div>
                    </div>
                  </div>
                }
              </div>
            </p-tabpanel>
          </p-tabpanels>
        </p-tabs>
      </div>
    </div>
    <p-menu
      #reviewMenu
      [model]="reviewMenuItems"
      [popup]="true"
      appendTo="body"
      styleClass="w-48!"
    />
  `,
})
export class ProductOverview {
  private readonly messages = inject(MessageService);
  private readonly cart = inject(CartStore);

  readonly p = PRODUCT_OVERVIEW;
  readonly d = PRODUCT_DESCRIPTION;
  readonly sizes = PRODUCT_SIZES;
  readonly features = PRODUCT_FEATURES;
  readonly rating = PRODUCT_RATING;
  readonly starFilters = PRODUCT_RATING.bars;
  readonly qa = PRODUCT_QA;
  readonly reviewMenuItems = REVIEW_MENU;
  readonly tabs = [
    { value: 'description', label: 'Product Description' },
    { value: 'evaluations', label: 'Evaluations' },
    { value: 'qa', label: 'Question and Answer' },
  ];

  readonly dashArray = PRODUCT_RATING.dashArray;

  readonly tab = signal('description');
  readonly selectedRec = signal(0);
  readonly selectedSize = signal('S');
  readonly favorite = signal(false);
  readonly ratingFilter = signal<number | null>(null);
  readonly reviews = computed(() => {
    const f = this.ratingFilter();
    return f == null
      ? PRODUCT_REVIEWS
      : PRODUCT_REVIEWS.filter((r) => r.rating === f);
  });

  toggleRating(star: number): void {
    this.ratingFilter.set(this.ratingFilter() === star ? null : star);
  }

  addToCart(): void {
    this.cart.add({
      name: this.p.name,
      description: this.p.subtitle,
      price: this.p.price,
      image: this.p.gallery[0],
    });
    this.messages.add({
      severity: 'success',
      summary: 'Added to cart',
      detail: `${this.p.name} (${this.selectedSize()})`,
      life: 2500,
    });
  }
}
