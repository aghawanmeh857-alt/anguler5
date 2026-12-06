import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';
import { FormsModule } from '@angular/forms';

import { SpecialOffers } from './special-offers/special-offers';

@NgModule({
  declarations: [App, Home, Products, Categories, ProductDetails, NotFound, AddProduct, SpecialOffers],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],

  
})
export class AppModule {}
