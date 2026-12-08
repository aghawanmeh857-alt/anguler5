import { Injectable, NgModule } from '@angular/core';
import { RedirectCommand, Resolve, Router, RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';

import { Cart } from './shopping/cart';
import { Checkout } from './shopping/checkout';
import { OrderConfirmation } from './shopping/order-confirmation';
import { SpecialOffers } from './special-offers/special-offers';

import { catchError, of } from 'rxjs';
import { ProductService } from './services/product.service';

import { Product } from './models/product.model';

// These pages read the shared catalog as soon as they open.
@Injectable({ providedIn: 'root' })
class CatalogResolver implements Resolve<Product[]> {
  constructor(private products: ProductService, private router: Router) {}

  resolve() {
    return this.products.getProductsObservable().pipe(
      catchError(() => of(new RedirectCommand(this.router.parseUrl('/products'))))
    );
  }
}

import { ProductManagement } from './management/product-management';

const routes: Routes = [
  { path: 'product-management', component: ProductManagement },
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories, resolve: { catalog: CatalogResolver } },
  { path: 'products/:id', component: ProductDetails },
  { path: 'add-product', component: AddProduct, resolve: { catalog: CatalogResolver } },
  { path: 'special-offers', component: SpecialOffers, resolve: { catalog: CatalogResolver } },
  { path: 'cart', component: Cart },
  { path: 'checkout', component: Checkout },
  { path: 'order-confirmation', component: OrderConfirmation },
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
