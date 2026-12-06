import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../models/order.model';
import { CartService } from '../services/cart.service';

@Component({ standalone: false, templateUrl: './checkout.html', styleUrl: './shopping.css' })
export class Checkout {
  error = '';

  constructor(public cart: CartService, private router: Router, private changeDetector: ChangeDetectorRef) {}
  customer: Customer = { name: '', email: '', phone: '', address: '' };

  submit(valid: boolean | null): void {
    if (!valid || !this.cart.items.length || this.cart.sending) return;
    this.error = '';
    this.cart.placeOrder(this.customer).subscribe({
      next: () => {
        this.changeDetector.markForCheck();
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.error = 'Could not submit your order. Your cart is saved for another attempt.';
        this.changeDetector.markForCheck();
      }
    });
  }
}
