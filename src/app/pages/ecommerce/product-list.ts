import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { NotificationToastComponent } from '../../shared/components/notification-toast/notification-toast.component';
import { CartStore } from './cart.store';
import {
  CATEGORY_LABELS,
  CATEGORY_OPTIONS,
  LIST_PRODUCTS,
  ListProduct,
  SORT_OPTIONS,
} from '../../mock/ecommerce/product-list.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CurrencyPipe,
    FormsModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    SelectModule,
    TagModule,
    NotificationToastComponent,
  ],
  providers: [MessageService],
  template: `
    <app-notification-toast />
    <div class="p-6 card">
      <div
        class="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-7 mb-7"
      >
        <div
          class="flex flex-col sm:flex-row justify-end items-stretch sm:items-center gap-4 w-full ml-auto"
        >
          <div class="w-full sm:w-[217px]">
            <p-iconfield iconPosition="left">
              <p-inputicon class="pi pi-search" />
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
          <div class="w-full sm:w-[148px]">
            <p-select
              [options]="categoryOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Category"
              class="w-full rounded-xl border border-surface-200 dark:border-surface-700"
              [ngModel]="category()"
              (ngModelChange)="category.set($event)"
            />
          </div>
          <div class="w-full sm:w-[148px]">
            <p-select
              [options]="sortOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Sort By"
              class="w-full rounded-xl border border-surface-200 dark:border-surface-700"
              [ngModel]="sort()"
              (ngModelChange)="sort.set($event)"
            />
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        @for (p of products(); track p.id) {
          <div
            class="h-120 p-4 rounded-3xl flex flex-col justify-end items-start gap-2 overflow-hidden relative group cursor-pointer"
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
              <div class="w-full flex justify-between items-center gap-2">
                <p-tag
                  severity="secondary"
                  class="text-xs font-medium"
                  [value]="labels[p.category]"
                />
                <div class="flex justify-start items-center gap-2">
                  <div
                    class="p-2 rounded-lg border border-surface-200 dark:border-surface-700 flex justify-center items-center cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
                    (click)="toggleFavorite(p.id)"
                  >
                    <i
                      class="text-sm sm:text-base"
                      [class]="
                        favorites().has(p.id)
                          ? 'pi pi-heart-fill text-red-500'
                          : 'pi pi-heart text-surface-500 dark:text-surface-400'
                      "
                    ></i>
                  </div>
                  <div
                    class="p-2 rounded-lg border border-surface-200 dark:border-surface-700 flex justify-center items-center cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
                    (click)="addToCart(p)"
                  >
                    <i
                      class="pi pi-shopping-cart text-surface-500 dark:text-surface-400 text-sm sm:text-base"
                    ></i>
                  </div>
                </div>
              </div>
              <div class="w-full flex flex-col gap-2">
                <div
                  class="w-full text-surface-500 dark:text-surface-400 text-base sm:text-lg font-medium leading-6 sm:leading-7"
                >
                  {{ p.name }}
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
  `,
})
export class ProductList {
  private readonly messages = inject(MessageService);
  private readonly cart = inject(CartStore);

  readonly categoryOptions = CATEGORY_OPTIONS;
  readonly sortOptions = SORT_OPTIONS;
  readonly labels = CATEGORY_LABELS;

  readonly search = signal('');
  readonly category = signal<string | null>(null);
  readonly sort = signal<string | null>(null);
  readonly favorites = signal(new Set<number>());

  readonly products = computed(() => {
    let list = LIST_PRODUCTS;
    const q = this.search().trim().toLowerCase();
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
    const c = this.category();
    if (c && c !== 'all') list = list.filter((p) => p.category === c);
    switch (this.sort()) {
      case 'price_asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price_desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'newest':
        return [...list].sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  });

  toggleFavorite(id: number): void {
    const s = new Set(this.favorites());
    s.has(id) ? s.delete(id) : s.add(id);
    this.favorites.set(s);
  }

  addToCart(p: ListProduct): void {
    this.cart.add({ name: p.name, price: p.price, image: p.image });
    this.messages.add({
      severity: 'success',
      summary: 'Added to cart',
      detail: p.name,
      life: 2500,
    });
  }
}
