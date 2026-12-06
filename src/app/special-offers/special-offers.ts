import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: '../products/products.css'
})
export class SpecialOffers {
  readonly productService = inject(ProductService);
  readonly offers = this.productService.getProducts().filter(product => product.discount > 0);
}
