import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High performance laptop',
      price: 800,
      category: 'Laptops',
      image: 'https://placehold.co/300x200?text=Laptop',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Modern smartphone',
      price: 500,
      category: 'Smartphones',
      image: 'https://placehold.co/300x200?text=Phone',
      isAvailable: true,
      discount: 5,
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless headphones',
      price: 80,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Headphones',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 4,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 60,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Keyboard',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 5,
      name: 'Mouse',
      description: 'Wireless gaming mouse',
      price: 30,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Mouse',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 6,
      name: 'Monitor',
      description: '27 inch HD monitor',
      price: 250,
      category: 'Computers',
      image: 'https://placehold.co/300x200?text=Monitor',
      isAvailable: false,
      discount: 10,
    },
    {
      id: 7,
      name: 'Tablet',
      description: 'Portable smart tablet',
      price: 350,
      category: 'Tablets',
      image: 'https://placehold.co/300x200?text=Tablet',
      isAvailable: true,
      discount: 20,
    },
    {
      id: 8,
      name: 'Smart Watch',
      description: 'Digital smart watch',
      price: 120,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Watch',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 9,
      name: 'Camera',
      description: 'Digital SLR camera',
      price: 400,
      category: 'Cameras',
      image: 'https://placehold.co/300x200?text=Camera',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 10,
      name: 'Gaming Mouse',
      description: 'Wired gaming mouse with six buttons',
      price: 25,
      category: 'Gaming',
      image: 'https://placehold.co/300x200?text=Gaming+Mouse',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 11,
      name: 'Air Fryer',
      description: 'Digital air fryer for everyday cooking',
      price: 85,
      category: 'Home Appliances',
      image: 'https://placehold.co/300x200?text=Air+Fryer',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 12,
      name: 'Game Controller',
      description: 'Wireless controller for gaming',
      price: 35,
      category: 'Gaming',
      image: 'https://placehold.co/300x200?text=Game+Controller',
      isAvailable: true,
      discount: 0,
    },
  ];

  getProductsObservable(): Observable<Product[]> {
    return of([...this.products]);
  }

  // Discounts are stored as whole percentages, e.g. 15 means 15% off.
  finalPrice(product: Product): number {
    return product.price * (1 - product.discount / 100);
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

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex((p) => p.id === id);

    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter((p) => p.id !== id);
  }
}
