import { Mytest } from './mytest';
import { ComponentFixture, TestBed } from '@angular/core/testing';

describe('Tester Mytest component', () => {
  let fixture: ComponentFixture<Mytest>;
  let component: Mytest;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mytest],
    }).compileComponents();
    fixture = TestBed.createComponent(Mytest);
    fixture.detectChanges();
    component = fixture.componentInstance;
    el = fixture.nativeElement;
  });

  it('Est ce titre == "Mon App"', () => {
    //  const h1 = el.querySelector('h1')
    //  expect(h1?.textContent).toBe('Mon App')
    expect(el.textContent).toContain('Mon App');
  });
});
