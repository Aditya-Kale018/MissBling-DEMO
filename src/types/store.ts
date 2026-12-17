export type ProductCategory = 'Earrings' | 'Rings' | 'Neck Pieces' | 'Hair Accessories';

export interface ProductFinish {
  name: string;
  swatchHex: string;
  borderHex?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  newestRank: number;
  badge?: string;
  image: string;
  alt: string;
  finishes: ProductFinish[];
  sizes?: string[];
  shortDescription: string;
  craftDetails: string[];
  material: string;
  weight: string;
  inStock: boolean;
  isTrendingGrid?: boolean;
}

export interface CategoryDivision {
  id: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  finish: string;
  size?: string;
  qty: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  quote: string;
  image: string;
  alt: string;
  productId: string;
}

export interface InstagramLook {
  id: string;
  image: string;
  alt: string;
  productId: string;
  handleTag: string;
}

export type PaymentMethod = 'UPI' | 'CARD' | 'NETBANKING' | 'COD';

export type OrderStage =
  | 'Confirmed'
  | 'Atelier Packed'
  | 'In Transit'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  deliveryMethod: 'express' | 'sameday';
  paymentMethod: PaymentMethod;
  paymentDetail: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  codFee: number;
  giftWrap: boolean;
  giftMessage?: string;
  total: number;
  stage: OrderStage;
  estimatedDelivery: string;
  whatsappUpdates: boolean;
}

export interface LookbookPlate {
  id: string;
  plateNumber: string;
  title: string;
  collection: string;
  season: string;
  artDirection: string;
  stylingNote: string;
  image: string;
  alt: string;
  featuredProductIds: string[];
}
