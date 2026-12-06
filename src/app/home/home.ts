import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  productService = inject(ProductService);

  featuredProducts: Product[] = [];
  totalProducts = 0;
  discountedProducts = 0;
  availableProducts = 0;

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(products => {
      this.featuredProducts = products;
      this.discountedProducts = products.filter(product => product.discount > 0).length;
      this.totalProducts = this.productService.getProductCount();
      this.availableProducts = products.filter(product => product.isAvailable).length;
    });
  }

}
