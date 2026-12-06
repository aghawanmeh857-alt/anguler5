import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { Product } from '../models/product.model';

describe('Cart checkout', () => {
  const product: Product = { id: 78, title: 'Laptop', description: '', category: 'laptops',
    thumbnail: '', images: [], stock: 2, price: 100, discountPercentage: 15, rating: 4 };
  const customer = { name: 'Demo', address: 'Test address', phone: '000000', email: 'demo@example.com' };

  it('limits stock, retains a failed order and records the successful receipt', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const cart = TestBed.inject(CartService);
    const http = TestBed.inject(HttpTestingController);
    cart.add(product);
    cart.add(product);
    cart.add(product);
    expect(cart.count()).toBe(2);
    expect(cart.total()).toBe(170);
    cart.placeOrder(customer).subscribe({ error: () => {} });
    http.expectOne('https://dummyjson.com/carts/add').flush({}, { status: 503, statusText: 'Unavailable' });
    expect(cart.count()).toBe(2);
    expect(cart.sending).toBe(false);
    cart.placeOrder(customer).subscribe();
    const request = http.expectOne('https://dummyjson.com/carts/add');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ userId: 1, customer, total: 170, products: [{ id: 78, quantity: 2 }] });
    request.flush({ id: 51 });
    expect(cart.lastOrder?.id).toBe(51);
    expect(cart.lastOrder?.items[0].quantity).toBe(2);
    expect(cart.lastOrder?.customer.address).toBe(customer.address);
    expect(cart.total()).toBe(0);
    http.verify();
  });
});
