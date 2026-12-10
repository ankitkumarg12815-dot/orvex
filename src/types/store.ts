export type Language = 'en' | 'hi';

export type ProductCategory =
  | 'All'
  | 'Jackets & Knitwear'
  | 'Hoodies'
  | 'Co-ords'
  | 'Tees & Tops'
  | 'Accessories';

export type GarmentSilhouette =
  | 'bomber'
  | 'hoodie'
  | 'coord'
  | 'tee'
  | 'cardigan'
  | 'trouser'
  | 'tote'
  | 'cap';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'Free';

export interface ProductColorVariant {
  name: string;
  nameHi: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  nameHi: string;
  category: Exclude<ProductCategory, 'All'>;
  categoryHi: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  tag?: string;
  tagHi?: string;
  colorFamily: 'Cobalt' | 'Saffron' | 'Emerald' | 'Crimson' | 'Multicolor' | 'Plum';
  primaryColorHex: string;
  colorwayName: string;
  colorwayNameHi: string;
  variants: ProductColorVariant[];
  sizes: GarmentSize[];
  imageUrl?: string;
  silhouette: GarmentSilhouette;
  description: string;
  descriptionHi: string;
  fabric: string;
  fabricHi: string;
  featured?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  nameHi: string;
  price: number;
  imageUrl?: string;
  silhouette: GarmentSilhouette;
  colorName: string;
  colorNameHi: string;
  colorHex: string;
  size: GarmentSize;
  quantity: number;
}

export type PaymentMethod = 'UPI' | 'Card' | 'COD';

export type OrderStatus = 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  pincode: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
}
