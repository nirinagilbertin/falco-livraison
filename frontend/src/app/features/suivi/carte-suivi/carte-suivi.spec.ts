import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteSuivi } from './carte-suivi';

describe('CarteSuivi', () => {
  let component: CarteSuivi;
  let fixture: ComponentFixture<CarteSuivi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteSuivi],
    }).compileComponents();

    fixture = TestBed.createComponent(CarteSuivi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
