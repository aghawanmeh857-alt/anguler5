import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  loadError = false;

  constructor(
    public productService: ProductService,
    private changeDetector: ChangeDetectorRef
  ) {}

  featuredProducts: Product[] = [];
  totalProducts = 0;
  discountedProducts = 0;
  availableProducts = 0;

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe({
      next: products => {
        this.featuredProducts = products;
        this.totalProducts = products.length;
        this.discountedProducts = 0;
        this.availableProducts = 0;
        for (const product of products) {
          if (product.discountPercentage > 0) this.discountedProducts++;
          if (product.stock > 0) this.availableProducts++;
        }
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.loadError = true;
        this.changeDetector.markForCheck();
      }
    });
  }

}
