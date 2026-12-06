import { Component } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({ standalone: false, templateUrl: './cart.html', styleUrl: './shopping.css' })
export class Cart {
  constructor(public cart: CartService) {}
}
