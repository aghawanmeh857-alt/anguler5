import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from '../app-module';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Categories } from './categories';

describe('Categories', () => {
  let component: Categories;
  let fixture: ComponentFixture<Categories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Categories);
    component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/products/category/smartphones?limit=0').flush({ products: [] });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
