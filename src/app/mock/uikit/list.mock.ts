// Demo data for /uikit/list (Diamond UI Kit).

export interface ListProduct {
  id: string;
  code: string;
  name: string;
  image: string;
  price: number;
  category: string;
  quantity: number;
  inventoryStatus: string;
  rating: number;
}
export interface TeamMember { name: string; role: string; avatar: string; }
export interface Movie { title: string; }

export const LIST_PRODUCT_IMAGE_PATH = '/demo/images/product/';

/** DataView: first 6 products (ProductService.getProductsSmall().slice(0, 6)). */
export const DATAVIEW_PRODUCTS: ListProduct[] = [
  {"id": "1000", "code": "f230fh0g3", "name": "Bamboo Watch", "image": "bamboo-watch.jpg", "price": 65, "category": "Accessories", "quantity": 24, "inventoryStatus": "INSTOCK", "rating": 5},
  {"id": "1001", "code": "nvklal433", "name": "Black Watch", "image": "black-watch.jpg", "price": 72, "category": "Accessories", "quantity": 61, "inventoryStatus": "INSTOCK", "rating": 4},
  {"id": "1002", "code": "zz21cz3c1", "name": "Blue Band", "image": "blue-band.jpg", "price": 79, "category": "Fitness", "quantity": 2, "inventoryStatus": "LOWSTOCK", "rating": 3},
  {"id": "1003", "code": "244wgerg2", "name": "Blue T-Shirt", "image": "blue-t-shirt.jpg", "price": 29, "category": "Clothing", "quantity": 25, "inventoryStatus": "INSTOCK", "rating": 5},
  {"id": "1004", "code": "h456wer53", "name": "Bracelet", "image": "bracelet.jpg", "price": 15, "category": "Accessories", "quantity": 73, "inventoryStatus": "INSTOCK", "rating": 4},
  {"id": "1005", "code": "av2231fwg", "name": "Brown Purse", "image": "brown-purse.jpg", "price": 120, "category": "Accessories", "quantity": 0, "inventoryStatus": "OUTOFSTOCK", "rating": 4},
];

export const DATAVIEW_LAYOUT_OPTIONS = ['list', 'grid'];

/** PickList source (Available Members). Diamond loads avatars from the primevue CDN; local copies are used here. */
export const PICKLIST_SOURCE_MEMBERS: TeamMember[] = [
  {"name": "Amy Elsner", "role": "Designer", "avatar": "/demo/images/avatar/amyelsner.png"},
  {"name": "Asiya Javayant", "role": "Engineer", "avatar": "/demo/images/avatar/asiyajavayant.png"},
  {"name": "Onyama Limba", "role": "Product Manager", "avatar": "/demo/images/avatar/onyamalimba.png"},
  {"name": "Anna Fali", "role": "Engineer", "avatar": "/demo/images/avatar/annafali.png"},
  {"name": "Bernardo Dominic", "role": "Designer", "avatar": "/demo/images/avatar/bernardodominic.png"},
  {"name": "Elwin Sharvill", "role": "Engineer", "avatar": "/demo/images/avatar/elwinsharvill.png"},
  {"name": "Ioni Bowcher", "role": "QA", "avatar": "/demo/images/avatar/ionibowcher.png"},
  {"name": "Stephen Shaw", "role": "Engineer", "avatar": "/demo/images/avatar/stephenshaw.png"},
];

export const PICKLIST_TARGET_MEMBERS: TeamMember[] = [];

export const ORDERLIST_MOVIES: Movie[] = [
  {"title": "The Shawshank Redemption"},
  {"title": "Inception"},
  {"title": "Interstellar"},
  {"title": "The Dark Knight"},
  {"title": "Pulp Fiction"},
  {"title": "Baby Driver"},
  {"title": "Whiplash"},
  {"title": "Eternal Sunshine of the Spotless Mind"},
  {"title": "La La Land"},
  {"title": "Parasite"},
];
