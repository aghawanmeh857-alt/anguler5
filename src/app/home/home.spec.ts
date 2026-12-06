import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from '../app-module';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/products?limit=0').flush({
      products: [
        { id: 1, title: 'Test Laptop', category: 'laptops', description: 'Laptop', stock: 1, price: 10, discountPercentage: 0 },
        { id: 2, title: 'Test Chair', category: 'furniture' }
      ]
    });
    await fixture.whenStable();
  });

  it('should display only electronics from the API', () => {
    expect(fixture.nativeElement.textContent.toLowerCase()).toContain('test laptop');
    expect(fixture.nativeElement.textContent.toLowerCase()).not.toContain('test chair');
  });
});
