import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';

import { Product } from '../models/product.model';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: '../products/products.css'
})
export class SpecialOffers implements OnInit {
  offers: Product[] = [];

  constructor(public productService: ProductService) {}

  ngOnInit(): void {
    for (const product of this.productService.getProducts()) {
      if (product.discountPercentage > 0) this.offers.push(product);
    }
  }
}
