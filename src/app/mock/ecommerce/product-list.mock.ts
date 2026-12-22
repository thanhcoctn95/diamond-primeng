/** Mock trang E-Commerce / Product List (1:1 với Diamond). */

export type ProductCategory = 'new' | 'sale' | 'featured';

export interface ListProduct {
  id: number;
  name: string;
  price: number;
  rating: number;
  category: ProductCategory;
  dateAdded: string;
  image: string;
}

const IMG = '/demo/images/ecommerce/product-list/ecommerce-productlist-';

export const LIST_PRODUCTS: ListProduct[] = [
  {
    id: 1,
    name: 'SkyLum™ Urban Trench Coat',
    price: 249.99,
    rating: 4.7,
    category: 'new',
    dateAdded: '2024-01-15',
    image: IMG + '1.jpg',
  },
  {
    id: 2,
    name: 'AeroFX™ All-Weather Jacket',
    price: 319.99,
    rating: 4.8,
    category: 'featured',
    dateAdded: '2024-01-10',
    image: IMG + '2.jpg',
  },
  {
    id: 3,
    name: 'AeroShield™ Storm Jacket',
    price: 279.99,
    rating: 4.6,
    category: 'sale',
    dateAdded: '2024-01-12',
    image: IMG + '3.jpg',
  },
  {
    id: 4,
    name: 'Nukie Windrunner PrimaLoft®',
    price: 299.99,
    rating: 4.9,
    category: 'featured',
    dateAdded: '2024-01-08',
    image: IMG + '4.jpg',
  },
  {
    id: 5,
    name: 'BreGD™ Lightweight Jacket',
    price: 199.99,
    rating: 4.5,
    category: 'sale',
    dateAdded: '2024-01-14',
    image: IMG + '5.jpg',
  },
  {
    id: 6,
    name: 'FlowMotion™ Cape Jacket',
    price: 349.99,
    rating: 4.7,
    category: 'new',
    dateAdded: '2024-01-16',
    image: IMG + '6.jpg',
  },
  {
    id: 7,
    name: 'Windianer® (Yellow Edition)',
    price: 269.99,
    rating: 4.4,
    category: 'featured',
    dateAdded: '2024-01-09',
    image: IMG + '7.jpg',
  },
  {
    id: 8,
    name: 'Stratos™ Monochrome Suit',
    price: 399.99,
    rating: 4.8,
    category: 'new',
    dateAdded: '2024-01-17',
    image: IMG + '8.jpg',
  },
  {
    id: 9,
    name: 'PueLoft® Summer White',
    price: 229.99,
    rating: 4.3,
    category: 'sale',
    dateAdded: '2024-01-11',
    image: IMG + '9.jpg',
  },
  {
    id: 10,
    name: 'LuxeBreeze™ Pink Dress',
    price: 189.99,
    rating: 4.6,
    category: 'featured',
    dateAdded: '2024-01-13',
    image: IMG + '10.jpg',
  },
  {
    id: 11,
    name: 'StormEdge™ Midnight Coat',
    price: 289.99,
    rating: 4.7,
    category: 'new',
    dateAdded: '2024-01-18',
    image: IMG + '11.jpg',
  },
  {
    id: 12,
    name: 'DieCR™ Classic Blue Jacket',
    price: 219.99,
    rating: 4.2,
    category: 'sale',
    dateAdded: '2024-01-07',
    image: IMG + '12.jpg',
  },
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  new: 'New',
  sale: 'Sale',
  featured: 'Featured',
};

export const CATEGORY_OPTIONS = [
  { label: 'All Products', value: 'all' },
  { label: 'New Product', value: 'new' },
  { label: 'Sale', value: 'sale' },
  { label: 'Featured', value: 'featured' },
];

export const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Newest First', value: 'newest' },
  { label: 'Rating: High to Low', value: 'rating' },
];
