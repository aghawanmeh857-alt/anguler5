import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit, OnDestroy {
  product?: Product;
  loading = true;
  failed = false;
  private routeChanges?: Subscription;
  private request?: Subscription;

  constructor(
    public cart: CartService,
    public productService: ProductService,
    private route: ActivatedRoute,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.routeChanges = this.route.paramMap.subscribe(params => {
      this.loadProduct(Number(params.get('id')));
    });
  }

  private loadProduct(id: number): void {
    this.request?.unsubscribe();
    this.loading = true;
    this.failed = false;
    this.changeDetector.markForCheck();
    this.request = this.productService.fetchProduct(id).subscribe({
      next: product => {
        this.product = product;
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: error => {
        this.product = undefined;
        this.failed = error.status !== 404;
        this.loading = false;
        this.changeDetector.markForCheck();
      }
    });
  }

  ngOnDestroy(): void {
    this.request?.unsubscribe();
    this.routeChanges?.unsubscribe();
  }
}
