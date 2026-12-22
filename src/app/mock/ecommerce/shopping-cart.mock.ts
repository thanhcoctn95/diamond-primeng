/** Mock trang E-Commerce / Shopping Cart (1:1 với Diamond). */

export interface CartItem {
  id: number;
  name: string;
  description: string;
  originalPrice: number;
  currentPrice: number;
  earnings: number;
  quantity: number;
  deliveryDate: string;
  image: string;
}

const IMG = '/demo/images/ecommerce/shopping-cart/ecommerce-shoppingcart-';

export const CART_ITEMS: CartItem[] = [
  {
    id: 1,
    name: 'AeroShield™ Storm Jacket',
    description: 'Storm-FIT Windproof & Water-Resistant Jacket',
    originalPrice: 330.99,
    currentPrice: 279.99,
    earnings: 51,
    quantity: 1,
    deliveryDate: 'Saturday, January 18th',
    image: IMG + '1.jpg',
  },
  {
    id: 2,
    name: 'StormEdge™ Midnight Coat',
    description: 'Storm-FIT Windproof Coat Jacket',
    originalPrice: 320.49,
    currentPrice: 289.99,
    earnings: 30.5,
    quantity: 1,
    deliveryDate: 'Saturday, January 18th',
    image: IMG + '2.jpg',
  },
  {
    id: 3,
    name: 'AeroFlex™ All-Weather Jacket',
    description: 'Storm-FIT Linen Jacket',
    originalPrice: 349.99,
    currentPrice: 319.99,
    earnings: 30,
    quantity: 1,
    deliveryDate: 'Saturday, January 18th',
    image: IMG + '3.jpg',
  },
];

export const CART_SUMMARY = {
  vat: 20,
  shippingOriginal: 18,
  carrier: 'BriteMank',
  deliveryNote:
    'Estimated delivery of your selected products varies between Saturday, January 18 and Thursday, January 23.',
  /** Mã giảm giá hợp lệ (demo) → % giảm trên subtotal. */
  promoCodes: { DIAMOND10: 10, WELCOME5: 5 } as Record<string, number>,
  maxQuantity: 10,
};

/** id sản phẩm (trong LIST_PRODUCTS) hiển thị ở "Recommended For You". */
export const RECOMMENDED_IDS = [1, 5, 6];
