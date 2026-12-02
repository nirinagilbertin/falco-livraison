import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuiviLivraison } from './suivi-livraison';

describe('SuiviLivraison', () => {
  let component: SuiviLivraison;
  let fixture: ComponentFixture<SuiviLivraison>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuiviLivraison],
    }).compileComponents();

    fixture = TestBed.createComponent(SuiviLivraison);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
