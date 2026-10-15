export type WatchCollection =
  | 'mens'
  | 'womens'
  | 'luxury'
  | 'automatic'
  | 'chronograph'
  | 'dress'
  | 'sports'
  | 'limited';

export type WatchMovement =
  | 'Automatic'
  | 'Manual Mechanical'
  | 'High-Precision Quartz';

export interface Watch {
  id: string;
  name: string;
  brand: string;
  referenceNumber: string;
  collection: WatchCollection;
  price: number; // In USD
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  movement: WatchMovement;
  caseSize: string;
  caseMaterial: string;
  dialColor: string;
  strapMaterial: string;
  waterResistance: string;
  crystal: string;
  powerReserve?: string;
  warranty: string;
  stock: number;
  isNewArrival?: boolean;
  isLimitedEdition?: boolean;
  description: string;
  craftsmanshipDetails: string;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
  selectedStrap?: string;
}

export type PaymentMethod = 'cod' | 'bank_wire' | 'card';

export type OrderStatus =
  | 'confirmed'
  | 'vault_verification'
  | 'chronometric_test'
  | 'armored_dispatch'
  | 'in_transit'
  | 'delivered'
  | 'cancelled';

export interface OrderItem {
  watchId: string;
  watchName: string;
  brand: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  currency: 'USD' | 'PKR';
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending_verification' | 'pending_cod';
  orderStatus: OrderStatus;
  createdAt: string;
  trackingNumber: string;
  estimatedDelivery: string;
  notes?: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  savedAddresses?: Array<{
    id: string;
    label: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  }>;
  joinedDate: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'unread' | 'replied' | 'archived';
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minSpend: number;
  description: string;
}
