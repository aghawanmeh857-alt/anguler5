import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High performance laptop',
      price: 800,
      category: 'Computers',
      image: 'https://placehold.co/300x200?text=Laptop',
      isAvailable: true,
      discount: 10
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Modern smartphone',
      price: 500,
      category: 'Phones',
      image: 'https://placehold.co/300x200?text=Phone',
      isAvailable: true,
      discount: 5
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless headphones',
      price: 80,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Headphones',
      isAvailable: true,
      discount: 0
    },
    {
      id: 4,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 60,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Keyboard',
      isAvailable: false,
      discount: 0
    },
    {
      id: 5,
      name: 'Mouse',
      description: 'Wireless gaming mouse',
      price: 30,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Mouse',
      isAvailable: true,
      discount: 15
    },
    {
      id: 6,
      name: 'Monitor',
      description: '27 inch HD monitor',
      price: 250,
      category: 'Computers',
      image: 'https://placehold.co/300x200?text=Monitor',
      isAvailable: false,
      discount: 10
    },
    {
      id: 7,
      name: 'Tablet',
      description: 'Portable smart tablet',
      price: 350,
      category: 'Tablets',
      image: 'https://placehold.co/300x200?text=Tablet',
      isAvailable: true,
      discount: 20
    },
    {
      id: 8,
      name: 'Smart Watch',
      description: 'Digital smart watch',
      price: 120,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Watch',
      isAvailable: false,
      discount: 0
    }
  ];


  getProductsObservable(): Observable<Product[]> {
    return of([...this.products]);
  }

  getProductCount(): number {
    return this.products.length;
  }

  getProducts(): Product[] {
  return this.products;
}

getProductById(id: number): Product | undefined {
  return this.products.find(p => p.id === id);
}

addProduct(product: Product): void {
  this.products.push(product);
}

updateProduct(id: number, updatedProduct: Product): void {

  const index = this.products.findIndex(p => p.id === id);

  if (index !== -1) {
    this.products[index] = updatedProduct;
  }

}


deleteProduct(id: number): void {
  this.products = this.products.filter(p => p.id !== id);
}
}