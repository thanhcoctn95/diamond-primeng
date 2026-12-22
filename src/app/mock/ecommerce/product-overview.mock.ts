/** Mock trang E-Commerce / Product Overview (1:1 với Diamond). */

const IMG = '/demo/images/ecommerce/productoverview/ecommerce-productoverview-';

export interface SizeOption {
  label: string;
  available: boolean;
}

export interface ProductReview {
  name: string;
  email: string;
  avatar: string;
  date: string;
  time: string;
  rating: number;
  text: string;
}

export interface ProductQa {
  question: string;
  questionDate: string;
  answer: string;
  answerDate: string;
}

export const PRODUCT_OVERVIEW = {
  tag: 'High Score',
  name: 'AeroShield™ Storm Jacket',
  subtitle: 'Storm-FIT Windproof & Water-Resistant Jacket',
  price: 279.99,
  views: 'More than 7,000 views in the last 30 days',
  gallery: [1, 2, 3, 4].map((i) => IMG + i + '.jpg'),
  recommendations: [5, 6, 7, 8].map((i) => IMG + i + '.jpg'),
  delivery: {
    brand: 'BriteMank',
    estimate: 'Estimated Saturday, January 18th',
  },
  installment: {
    brand: 'ZenTrailMs',
    text: 'Buy Now with your Ready to Spend Limit, 6 after 60 Days Pay in installments',
  },
};

export const PRODUCT_SIZES: SizeOption[] = [
  { label: 'XS', available: false },
  { label: 'S', available: true },
  { label: 'M', available: true },
  { label: 'L', available: true },
  { label: 'XL', available: false },
  { label: 'XXL', available: true },
];

export const PRODUCT_FEATURES = [
  { icon: 'pi pi-truck', text: 'Free shipping on all orders' },
  { icon: 'pi pi-shield', text: 'Safe Shopping' },
  { icon: 'pi pi-refresh', text: 'Free returns up to 60 days' },
  { icon: 'pi pi-star-fill', text: 'High Quality' },
];

export const PRODUCT_DESCRIPTION = {
  intro: 'Premium Performance for Every Adventure',
  body: 'The AeroShield™ Storm Jacket is engineered with high-performance materials to keep you warm, dry, and comfortable in extreme weather conditions. Designed for outdoor enthusiasts and city commuters alike.',
  keyFeatures: [
    {
      title: 'StormGuard™ Fabric',
      text: 'Advanced water-resistant coating to repel rain and snow.',
    },
    {
      title: 'FeatherLight Insulation',
      text: 'Provides warmth without bulk, ensuring all-day comfort.',
    },
    {
      title: 'Adjustable Fit & Hood',
      text: 'Customize your fit with an elastic drawcord and detachable hood.',
    },
    {
      title: 'Breathable & Moisture-Wicking Lining',
      text: 'Regulates body temperature and prevents overheating.',
    },
    {
      title: 'Ergonomic Slim-Fit Design',
      text: 'Tailored for a modern and stylish look without compromising flexibility.',
    },
    {
      title: 'Zippered Security Pockets',
      text: 'Keep your essentials safe and dry, even in harsh weather.',
    },
  ],
  versatility: [
    'Perfect for hiking, traveling, and daily wear',
    'Durable, lightweight, and packable for easy storage',
    'Available in multiple colors and sizes',
  ],
};

export const PRODUCT_RATING = {
  average: 4.5,
  positive: 83,
  negative: 17,
  /** stroke-dasharray của vòng tròn r=35 (phần vàng / phần còn lại). */
  dashArray: '183.2 36.8',
  /** Tỉ lệ thanh (class Tailwind width) + số lượt theo sao. */
  bars: [
    { star: 5, width: 'w-4/5', count: 823 },
    { star: 4, width: 'w-3/5', count: 453 },
    { star: 3, width: 'w-2/5', count: 256 },
    { star: 2, width: 'w-1/5', count: 100 },
    { star: 1, width: 'w-1/12', count: 21 },
  ],
};

const AV = '/demo/images/ecommerce/reviews/';

export const PRODUCT_REVIEWS: ProductReview[] = [
  {
    name: 'David Brown',
    email: 'david.brown@email.com',
    avatar: AV + 'DB.png',
    date: 'January 5, 2025',
    time: '11:30',
    rating: 1,
    text: '"Very disappointed with this purchase. The jacket started showing wear after just a few uses. The zipper broke within a week. Would not recommend."',
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    avatar: AV + 'SJ.png',
    date: 'January 8, 2025',
    time: '16:45',
    rating: 2,
    text: '"The jacket looks nice but the sizing was off. Ordered a large but it fits more like a medium. The material is okay but not worth the price."',
  },
  {
    name: 'James Holland',
    email: 'jamesholland23@email.com',
    avatar: AV + 'JH.png',
    date: 'January 10, 2025',
    time: '09:15',
    rating: 3,
    text: '"Decent jacket, but not as warm as I expected. Works well for mild winter conditions, but in extreme cold, you might need an extra layer. The build quality is good, though."',
  },
  {
    name: 'Sophie Bennett',
    email: 'sophie.bennett@email.com',
    avatar: AV + 'SB.png',
    date: 'January 15, 2025',
    time: '12:30',
    rating: 4,
    text: '"Great quality and stylish design. The jacket is very comfortable, but I wish the hood was slightly larger. Other than that, it\'s a solid purchase for winter wear."',
  },
  {
    name: 'Michael Davis',
    email: 'michael.davis@email.com',
    avatar: AV + 'MD.png',
    date: 'January 12, 2025',
    time: '10:15',
    rating: 4,
    text: '"Very good jacket overall. Keeps me warm and dry. Only complaint is that it\'s a bit bulky, but the quality makes up for it."',
  },
  {
    name: 'Liam Carter',
    email: 'liam.carter92@email.com',
    avatar: AV + 'LC.png',
    date: 'January 18, 2025',
    time: '16:45',
    rating: 5,
    text: '"Absolutely fantastic jacket! The material feels premium, and it keeps me warm even in freezing temperatures. The fit is perfect, and I love the secure zippered pockets. Would definitely recommend!"',
  },
  {
    name: 'Emma Wilson',
    email: 'emma.wilson@email.com',
    avatar: AV + 'EW.png',
    date: 'January 16, 2025',
    time: '14:20',
    rating: 5,
    text: '"Outstanding quality! This jacket exceeded my expectations. Perfect for outdoor activities and looks great too. The waterproof feature really works!"',
  },
];

export const REVIEW_MENU = [
  { label: 'Report Review', icon: 'pi pi-flag' },
  { label: 'Share Review', icon: 'pi pi-share-alt' },
  { label: 'Mark as Helpful', icon: 'pi pi-thumbs-up' },
];

export const PRODUCT_QA: ProductQa[] = [
  {
    question: 'Is this jacket suitable for heavy rain?',
    questionDate: 'January 12, 2025 | 18:40',
    answer:
      'Yes, the AeroShield™ Storm Jacket features StormGuard™ Fabric, which is water-resistant and repels rain effectively. However, for extreme downpours, we recommend using an additional waterproof layer.',
    answerDate: 'January 12, 2025 | 18:45',
  },
  {
    question: 'Does the jacket run true to size?',
    questionDate: 'January 20, 2025 | 02:35',
    answer:
      'Yes, the jacket is designed with a standard slim-fit cut. If you prefer a looser fit, we recommend sizing up. Please refer to our size guide for exact measurements.',
    answerDate: 'January 20, 2025 | 02:40',
  },
];
