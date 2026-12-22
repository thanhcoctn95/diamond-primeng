/** Mock trang E-Commerce / New Product (1:1 với Diamond). */

export const NEW_PRODUCT_DEFAULT = {
  name: '',
  code: '158692',
  category: null as string | null,
  brand: '',
  gender: 'women',
  price: '',
  cargoCompany: null as string[] | null,
};

export const PRODUCT_CATEGORIES = [
  { label: 'Jackets', value: 'jackets' },
  { label: 'Coats', value: 'coats' },
  { label: 'Dresses', value: 'dresses' },
  { label: 'Suits', value: 'suits' },
];

export const CARGO_COMPANIES = [
  { label: 'FedEx', value: 'fedex' },
  { label: 'DHL', value: 'dhl' },
  { label: 'UPS', value: 'ups' },
  { label: 'USPS', value: 'usps' },
];

export const GENDER_OPTIONS = [
  { label: 'Women', value: 'women' },
  { label: 'Men', value: 'men' },
  { label: 'Unisex', value: 'unisex' },
];

export const NEW_PRODUCT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const COLOR_OPTIONS = [
  { name: 'Red', value: 'red', class: 'bg-red-500' },
  { name: 'Blue', value: 'blue', class: 'bg-blue-500' },
  { name: 'Green', value: 'green', class: 'bg-green-500' },
  { name: 'Yellow', value: 'yellow', class: 'bg-yellow-500' },
  { name: 'Purple', value: 'purple', class: 'bg-purple-500' },
  { name: 'Pink', value: 'pink', class: 'bg-pink-500' },
  { name: 'Indigo', value: 'indigo', class: 'bg-indigo-500' },
  { name: 'Gray', value: 'gray', class: 'bg-gray-500' },
  { name: 'Black', value: 'black', class: 'bg-black' },
  { name: 'White', value: 'white', class: 'bg-white border border-gray-300' },
];

export const DEFAULT_COLORS = ['blue', 'red'];
