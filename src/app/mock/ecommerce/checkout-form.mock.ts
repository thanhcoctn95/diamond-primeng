/** Mock trang E-Commerce / Checkout Form (1:1 với Diamond). */

const IMG = '/demo/images/ecommerce/checkoutform/ecommerce-checkoutform-';

/** Ảnh thumbnail + % giảm giá hiển thị cho từng sản phẩm trong giỏ (theo id CartItem). */
export const CHECKOUT_ITEM_META: Record<
  number,
  { image: string; discount: number }
> = {
  1: { image: IMG + '1.jpg', discount: 15 },
  2: { image: IMG + '2.jpg', discount: 10 },
  3: { image: IMG + '3.jpg', discount: 10 },
};

export const CHECKOUT_CARD_ART =
  '/demo/images/ecommerce/checkoutform/credit-card.svg';

export const CHECKOUT_COUNTRIES = [
  { label: 'United States', value: 'us' },
  { label: 'Canada', value: 'ca' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Germany', value: 'de' },
  { label: 'France', value: 'fr' },
  { label: 'Spain', value: 'es' },
  { label: 'Italy', value: 'it' },
  { label: 'Japan', value: 'jp' },
  { label: 'Australia', value: 'au' },
];

export const CHECKOUT_FORM_DEFAULT = {
  email: '',
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  cardholderName: '',
  country: null as string | null,
  taxId: '',
  discountCode: '',
};
