import { Injectable, computed, signal } from '@angular/core';
import {
  CART_ITEMS,
  CART_SUMMARY,
  CartItem,
} from '../../mock/ecommerce/shopping-cart.mock';

/** Giỏ hàng trong bộ nhớ (dùng chung cho Product Overview / Product List / Shopping Cart / Checkout). */
@Injectable({ providedIn: 'root' })
export class CartStore {
  readonly items = signal<CartItem[]>(CART_ITEMS.map((i) => ({ ...i })));
  readonly discountPercent = signal(0);

  readonly count = computed(() =>
    this.items().reduce((n, i) => n + i.quantity, 0),
  );
  readonly subtotal = computed(() =>
    this.items().reduce((s, i) => s + i.currentPrice * i.quantity, 0),
  );
  readonly totalEarnings = computed(() =>
    this.items().reduce((s, i) => s + i.earnings * i.quantity, 0),
  );
  readonly vat = computed(() => (this.items().length ? CART_SUMMARY.vat : 0));
  readonly discount = computed(
    () => (this.subtotal() * this.discountPercent()) / 100,
  );
  readonly total = computed(
    () => this.subtotal() - this.discount() + this.vat(),
  );

  updateQuantity(id: number, qty: number): void {
    if (!qty || qty < 1) return;
    this.items.update((list) =>
      list.map((i) =>
        i.id === id
          ? { ...i, quantity: Math.min(qty, CART_SUMMARY.maxQuantity) }
          : i,
      ),
    );
  }

  remove(id: number): void {
    this.items.update((list) => list.filter((i) => i.id !== id));
  }

  /** Thêm sản phẩm; nếu trùng tên thì tăng số lượng. */
  add(p: {
    name: string;
    description?: string;
    price: number;
    originalPrice?: number;
    image: string;
  }): void {
    const exist = this.items().find((i) => i.name === p.name);
    if (exist) {
      this.updateQuantity(exist.id, exist.quantity + 1);
      return;
    }
    const id = Math.max(0, ...this.items().map((i) => i.id)) + 1;
    const original = p.originalPrice ?? p.price;
    this.items.update((list) => [
      ...list,
      {
        id,
        name: p.name,
        description: p.description ?? '',
        originalPrice: original,
        currentPrice: p.price,
        earnings: +(original - p.price).toFixed(2),
        quantity: 1,
        deliveryDate: CART_ITEMS[0].deliveryDate,
        image: p.image,
      },
    ]);
  }

  /** Áp mã giảm giá; trả về % giảm (0 nếu mã không hợp lệ). */
  applyPromo(code: string): number {
    const pct = CART_SUMMARY.promoCodes[code.trim().toUpperCase()] ?? 0;
    this.discountPercent.set(pct);
    return pct;
  }
}
