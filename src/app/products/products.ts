import { Component } from '@angular/core';
import { products } from '../products-data';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  products = products;

}