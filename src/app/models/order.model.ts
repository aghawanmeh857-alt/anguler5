import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Order {
  id: number;
  customer: Customer;
  items: CartItem[];
  total: number;
}
