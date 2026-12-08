import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgForm } from '@angular/forms';

import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css',
})
export class ProductManagement {
  private readonly service = inject(ProductService);
  private readonly destroyRef = inject(DestroyRef);
  readonly products = signal<Product[]>([]);
  readonly draft = signal<Product | null>(null);
  readonly busy = signal(false);
  readonly message = signal('');
  readonly error = signal('');
  readonly loaded = signal(false);

  constructor() { this.load(); }

  load(): void {
    this.start();
    this.service.managementProducts().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: rows => { this.products.set(rows); this.loaded.set(true); this.busy.set(false); },
      error: () => this.fail('Could not load products. Please retry.'),
    });
  }

  edit(product: Product): void {
    this.start();
    this.service.managementProduct(product.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: detail => { this.draft.set({ ...detail }); this.busy.set(false); },
      error: () => this.fail('Could not load product details. Please try again.'),
    });
  }

  save(form: NgForm): void {
    const product = this.draft();
    if (!product || form.invalid || this.busy() || !Number.isInteger(product.stock)) return;
    this.start();
    this.service.saveManagedProduct(product).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: saved => {
        this.products.update(rows => rows.map(row => row.id === saved.id ? saved : row));
        this.draft.set(null);
        this.message.set(saved.title + ' updated successfully.');
        this.busy.set(false);
      },
      error: () => this.fail('Update failed. Your changes are still in the form.'),
    });
  }

  remove(product: Product): void {
    if (this.busy() || !window.confirm('Delete ' + product.title + '?')) return;
    this.start();
    this.service.removeManagedProduct(product.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.products.update(rows => rows.filter(row => row.id !== product.id));
        this.message.set(product.title + ' deleted successfully.');
        this.busy.set(false);
      },
      error: () => this.fail('Delete failed. Please try again.'),
    });
  }

  private start(): void { this.busy.set(true); this.error.set(''); this.message.set(''); }
  private fail(message: string): void { this.error.set(message); this.busy.set(false); }
}
