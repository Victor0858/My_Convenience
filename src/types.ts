export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type ShippingMethod = 'home_delivery' | 'store_pickup';
export type PaymentMethod = 'electronic' | 'credit_card' | 'store_payment';
