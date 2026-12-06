import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories {
  private readonly products = inject(ProductService).getProducts();
  // Keep the original departments visible even when they have no products.
  readonly categories = [...new Set([
    ...this.products.map(product => product.category),
    'Smartphones', 'Laptops', 'Accessories', 'TVs'
  ])].map(name => ({
    name,
    products: this.products.filter(product => product.category === name)
  }));

  selected = this.categories[0];
}
