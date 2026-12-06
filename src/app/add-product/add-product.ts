import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  constructor(private productService: ProductService, private router: Router) {}

  product: Product = {
    id: 0,
    title: '',
    description: '',
    price: 0,
    category: '',
    images: [],
    rating: 0,
    thumbnail: '',
    stock: 1,
    discountPercentage: 0
  };

  addProduct(): void {

    this.product.id = Date.now();
    this.product.images = [this.product.thumbnail];

    this.productService.addProduct(this.product);

    this.router.navigate(['/products']);

  }

}