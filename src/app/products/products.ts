import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  loadError = false;

  constructor(
    public productService: ProductService,
    public cart: CartService,
    private changeDetector: ChangeDetectorRef
  ) {}

  products: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.productService.getProductsObservable().subscribe({
      next: products => {
        this.products = products;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.loadError = true;
        this.changeDetector.markForCheck();
      }
    });
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }

}
