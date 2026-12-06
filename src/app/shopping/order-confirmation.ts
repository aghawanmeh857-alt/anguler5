import { Component } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({ standalone: false, templateUrl: './order-confirmation.html', styleUrl: './shopping.css' })
export class OrderConfirmation {
  constructor(public cart: CartService) {}
}
