import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { finalize, tap } from 'rxjs';
import { CartItem, Customer, Order } from '../models/order.model';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  items: CartItem[] = [];
  sending = false;
  lastOrder: Order | null = null;

  constructor(private http: HttpClient, private catalog: ProductService) {}

  count(): number {
    let count = 0;
    for (const item of this.items) {
      count += item.quantity;
    }
    return count;
  }

  total(): number {
    let total = 0;
    for (const item of this.items) {
      total += this.subtotal(item);
    }
    return total;
  }

  unitPrice(product: Product): number {
    return Math.round(this.catalog.finalPrice(product) * 100) / 100;
  }

  subtotal(item: CartItem): number {
    return Math.round(this.unitPrice(item.product) * 100) * item.quantity / 100;
  }

  quantity(id: number): number {
    for (const item of this.items) {
      if (item.product.id === id) return item.quantity;
    }
    return 0;
  }

  add(product: Product): void {
    const quantity = this.quantity(product.id);
    if (this.sending || quantity >= product.stock) return;
    if (quantity === 0) {
      this.items.push({ product, quantity: 1 });
    } else {
      this.setQuantity(product, quantity + 1);
    }
  }

  setQuantity(product: Product, quantity: number): void {
    if (this.sending || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) return;
    for (const item of this.items) {
      if (item.product.id === product.id) {
        item.quantity = quantity;
        return;
      }
    }
  }

  remove(id: number): void {
    if (this.sending) return;
    this.items = this.items.filter(item => item.product.id !== id);
  }

  placeOrder(customer: Customer) {
    const items = this.items;
    const total = Math.round(this.total() * 100) / 100;
    const products = [];
    for (const item of items) {
      products.push({ id: item.product.id, quantity: item.quantity });
    }
    // DummyJSON uses a sample user ID to simulate checkout.
    const body = { userId: 1, products, customer: { ...customer }, total };
    this.sending = true;
    return this.http.post<{ id: number }>(this.catalog.apiBaseUrl + '/carts/add', body).pipe(
      tap(response => {
        if (!Number.isInteger(response?.id)) throw new Error('Missing order ID');
        this.lastOrder = { id: response.id, customer: body.customer, items, total };
        this.items = [];
      }),
      finalize(() => this.sending = false)
    );
  }
}
