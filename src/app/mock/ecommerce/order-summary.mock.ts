/** Mock trang E-Commerce / Order Summary (1:1 với Diamond). */

const IMG = '/demo/images/ecommerce/shopping-cart/ecommerce-shoppingcart-';

export const ORDER_SUMMARY = {
  thanks: 'Thanks!',
  title: 'Successful Order',
  message:
    "Your order is on the way. It'll be shipped today. We'll inform you.",
  items: [
    {
      name: 'AeroShield™ Storm Jacket',
      description: 'Storm-FIT Windproof & Water-Resistant Jacket',
      price: 279.99,
      delivery: 'Estimated Saturday, January 18th',
      image: IMG + '1.jpg',
    },
    {
      name: 'StormEdge™ Midnight Coat',
      description: 'Storm-FIT Windproof Coat Jacket',
      price: 289.99,
      delivery: 'Estimated Saturday, January 18th',
      image: IMG + '2.jpg',
    },
    {
      name: 'AeroFlex™ All-Weather Jacket',
      description: 'Storm-FIT Linen Jacket',
      price: 319.99,
      delivery: 'Estimated Saturday, January 18th',
      image: IMG + '3.jpg',
    },
  ],
  card: {
    number: '5200 19****** 1089',
    brand: 'Mastercard',
    art: '/demo/images/ecommerce/checkoutform/credit-card.svg',
  },
  address: {
    line: '1234 Elm Street, Apt 56 Springfield, IL 62704 USA',
    contact: 'Robert Fox +1 (123) 456-7890',
  },
  shippingOriginal: 18,
  discount: 111.5,
  vat: 20,
  total: 909.97,
};
