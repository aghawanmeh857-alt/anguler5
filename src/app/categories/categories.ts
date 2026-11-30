import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  categories: any[] = [];

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {

    this.categories = [
      {
        id: 1,
        name: 'Smartphones',
        icon: '📱',
        description: 'Latest smartphones and mobile devices'
      },
      {
        id: 2,
        name: 'Laptops',
        icon: '💻',
        description: 'Laptops for work, study and gaming'
      },
      {
        id: 3,
        name: 'Accessories',
        icon: '🎧',
        description: 'Headphones, keyboards and accessories'
      },
      {
        id: 4,
        name: 'TVs',
        icon: '📺',
        description: 'Smart TVs and entertainment devices'
      }
    ];

  }

}