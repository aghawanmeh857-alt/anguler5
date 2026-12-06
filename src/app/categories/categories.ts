import { Component, OnInit } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { ProductService } from '../services/product.service';

import { Product } from '../models/product.model';

interface Category {
  name: string;
  count: number;
}

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {
  categories: Category[] = [];
  selected!: Category;
  results!: Observable<Product[] | null>;

  constructor(private catalog: ProductService) {}

  ngOnInit(): void {
    for (const product of this.catalog.getProducts()) {
      const category = this.getCategory(product.category);
      category.count++;
    }
    for (const name of this.catalog.electronicsCategories) {
      this.getCategory(name);
    }
    this.select(this.categories[0]);
  }

  private getCategory(name: string): Category {
    for (const category of this.categories) {
      if (category.name === name) return category;
    }
    const category = { name, count: 0 };
    this.categories.push(category);
    return category;
  }

  select(category: Category): void {
    this.selected = category;
    this.results = this.catalog.fetchCategory(category.name).pipe(catchError(() => of(null)));
  }
}
