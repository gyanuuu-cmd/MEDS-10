export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  dosage: string;
  requiresPrescription: boolean;
  inStock: boolean;
  deliveryTimeMinutes: number;
}

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  address: string;
  role?: 'customer' | 'admin' | 'delivery';
}

export type OrderStatus = 'placed' | 'confirmed' | 'preparing' | 'dispatched' | 'arrived';

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  address: string;
  status: OrderStatus;
  timestamp: string;
  etaMinutes: number;
}

export interface CardDetails {
  number: string;
  holder: string;
  expiry: string;
  cvc: string;
}

export interface PaymentMethod {
  type: 'card' | 'upi' | 'cod';
  cardDetails?: CardDetails;
  upiId?: string;
}
