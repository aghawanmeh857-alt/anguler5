import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, of, shareReplay, tap } from 'rxjs';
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

  private readonly edits = new Map<number, Product>();

  managementProducts(): Observable<Product[]> {
    return this.http.get<{ products: Product[] }>(this.apiBaseUrl + '/products?limit=0').pipe(
      map(({ products }) => products.filter(p => !this.deletedIds.has(p.id)).map(p => this.edits.get(p.id) ?? p))
    );
  }

  managementProduct(id: number): Observable<Product> {
    return this.http.get<Product>(this.apiBaseUrl + '/products/' + id).pipe(
      map(product => this.edits.get(id) ?? product)
    );
  }

  saveManagedProduct(product: Product): Observable<Product> {
    const { id, title, description, price, brand, category, stock, discountPercentage, thumbnail } = product;
    const changes = { title, description, price, brand, category, stock, discountPercentage, thumbnail };
    return this.http.put<Partial<Product>>(this.apiBaseUrl + '/products/' + id, changes).pipe(
      map(response => {
        const saved = { ...product, ...changes, ...response, id };
        this.edits.set(id, saved);
        const index = this.products.findIndex(p => p.id === id);
        if (this.electronicsCategories.includes(saved.category)) {
          if (index < 0) this.products.push(saved);
          else this.updateProduct(id, saved);
        } else if (index >= 0) {
          this.products.splice(index, 1);
        }
        return saved;
      })
    );
  }

  removeManagedProduct(id: number): Observable<unknown> {
    return this.http.delete(this.apiBaseUrl + '/products/' + id).pipe(
      tap(() => { this.edits.delete(id); this.deleteProduct(id); })
    );
  }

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

    for (const original of allProducts) {
      if (this.deletedIds.has(original.id)) continue;
      const product = this.edits.get(original.id) ?? original;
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
      map(product => this.edits.get(id) ?? product),
      map(product => this.electronicsCategories.includes(product.category) ? product : undefined)
    );
  }

  fetchCategory(category: string): Observable<Product[]> {
    const local = this.products.filter(product => this.isLocal(product.id) && product.category === category);
    const edited = [...this.edits.values()].filter(p => p.category === category);
    if (!this.electronicsCategories.includes(category)) return of([...local, ...edited]);
    const url = this.apiBaseUrl + '/products/category/' + encodeURIComponent(category) + '?limit=0';
    return this.http.get<{ products: Product[] }>(url).pipe(
      map(response => [...response.products.filter(product => !this.deletedIds.has(product.id) && !this.edits.has(product.id)), ...edited, ...local])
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
