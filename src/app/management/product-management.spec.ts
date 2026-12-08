import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductManagement } from './product-management';

describe('Product Management', () => {
  it('loads details, saves edits and deletes only after confirmation and success', async () => {
    TestBed.configureTestingModule({
      declarations: [ProductManagement],
      imports: [CommonModule, FormsModule],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ProductManagement);
    const page: HTMLElement = fixture.nativeElement;
    const url = 'https://dummyjson.com/products';
    const product = { id: 42, title: 'Phone', category: 'smartphones', price: 90,
      thumbnail: 'https://example.com/phone.png', stock: 4, discountPercentage: 5,
      brand: 'Example', description: 'Original description' };
    http.expectOne({ method: 'GET', url: url + '?limit=0' }).flush({products: [product]});
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('tbody button')!.click();
    http.expectOne({ method: 'GET', url: url + '/42' }).flush({...product, title: 'Fetched phone'});
    fixture.detectChanges();
    await fixture.whenStable();
    const title = page.querySelector<HTMLInputElement>('[name=title]')!;
    expect(title.value).toBe('Fetched phone');
    title.value = 'Updated phone';
    title.dispatchEvent(new Event('input'));
    page.querySelector('form')!.dispatchEvent(new Event('submit', {cancelable: true}));
    const put = http.expectOne({method:'PUT', url:url + '/42'});
    expect(put.request.body.title).toBe('Updated phone');
    put.flush({...product, title:'Updated phone'});
    fixture.detectChanges();
    expect(page.querySelector('tbody')!.textContent).toContain('Updated phone');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    try {
      const remove = page.querySelector<HTMLButtonElement>('.delete')!;
      remove.click();
      http.expectNone({method:'DELETE', url:url + '/42'});
      confirm.mockReturnValue(true);
      remove.click();
      http.expectOne({method:'DELETE', url:url + '/42'}).flush({}, {status:503,statusText:'Unavailable'});
      fixture.detectChanges();
      expect(page.querySelector('tbody')!.textContent).toContain('Updated phone');
      remove.click();
      http.expectOne({method:'DELETE', url:url + '/42'}).flush({id:42,isDeleted:true});
      fixture.detectChanges();
      expect(page.querySelector('tbody')!.textContent).not.toContain('Updated phone');
      expect(page.querySelector('[role=status]')!.textContent).toContain('deleted successfully');
      http.verify();
    } finally { confirm.mockRestore(); }
  });
});
