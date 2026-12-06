import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, of, shareReplay } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [];
  readonly electronicsCategories = ['smartphones', 'laptops', 'tablets', 'mobile-accessories'];
  private readonly localIds = new Set<number>();
  private readonly deletedIds = new Set<number>();
  readonly apiBaseUrl = 'https://dummyjson.com';

  private catalog?: Observable<Product[]>;

  constructor(private http: HttpClient) {}

  getProductsObservable(): Observable<Product[]> {
    if (this.catalog) {
      return this.catalog;
    }

    const url = this.apiBaseUrl + '/products?limit=0';
    this.catalog = this.http.get<{ products: Product[] }>(url).pipe(
      map(response => this.saveElectronics(response.products)),
      shareReplay(1)
    );

    return this.catalog;
  }

  private saveElectronics(allProducts: Product[]): Product[] {
    const electronics: Product[] = [];

    for (const product of allProducts) {
      if (this.electronicsCategories.includes(product.category)) {
        electronics.push(product);
      }
    }

    this.products = electronics;
    return this.products;
  }

  // Discounts are stored as whole percentages, e.g. 15 means 15% off.
  finalPrice(product: Product): number {
    return product.price * (1 - product.discountPercentage / 100);
  }

  getProductCount(): number {
    return this.products.length;
  }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  isLocal(id: number): boolean {
    return this.localIds.has(id);
  }

  fetchProduct(id: number): Observable<Product | undefined> {
    if (!Number.isSafeInteger(id) || id < 1 || this.deletedIds.has(id)) return of(undefined);
    if (this.isLocal(id)) return of(this.getProductById(id));
    return this.http.get<Product>(this.apiBaseUrl + '/products/' + id).pipe(
      map(product => this.electronicsCategories.includes(product.category) ? product : undefined)
    );
  }

  fetchCategory(category: string): Observable<Product[]> {
    const local = this.products.filter(product => this.isLocal(product.id) && product.category === category);
    if (!this.electronicsCategories.includes(category)) return of(local);
    const url = this.apiBaseUrl + '/products/category/' + encodeURIComponent(category) + '?limit=0';
    return this.http.get<{ products: Product[] }>(url).pipe(
      map(response => [...response.products.filter(product => !this.deletedIds.has(product.id)), ...local])
    );
  }

  addProduct(product: Product): void {
    this.localIds.add(product.id);
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex((p) => p.id === id);

    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number): void {
    this.deletedIds.add(id);
    const index = this.products.findIndex(product => product.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
    }
  }
}
