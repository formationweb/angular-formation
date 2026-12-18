import { provideRouter } from '@angular/router';
import { UserCard } from './user-card';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { User } from '../core/interfaces/user';

describe('Tester Mytest component', () => {
  let fixture: ComponentFixture<UserCard>;
  let component: UserCard;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCard],
      providers: [provideRouter([])]
    }).compileComponents();
    fixture = TestBed.createComponent(UserCard);
    fixture.componentRef.setInput('user', {
        id: 1,
        name: 'ben',
        email: 'ana@gmail.com'
    } as User)
    fixture.detectChanges();
    component = fixture.componentInstance;
    el = fixture.nativeElement;
  });

  it('affiche le nom', () => {
      expect(el.textContent).toContain('ben');
  });

  it('affiche le email', () => {
      expect(el.textContent).toContain('ana@gmail.com');
  });

  it('emet id quand suppression confirmée', () => {
    window.confirm = () => true

    let id = null

    component.onDelete.subscribe(() => {
        id = 1
    })

    el.querySelector<HTMLButtonElement>('[test-delete]')?.click()

    expect(id).toBe(1)
  })

  it('emet rien quand suppression annulée', () => {
    window.confirm = () => false

    let id = null

    component.onDelete.subscribe(() => {
        id = 1
    })

    el.querySelector<HTMLButtonElement>('[test-delete]')?.click()

    expect(id).toBe(null)
  })
});
