import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuiviExpediteur } from './suivi-expediteur';

describe('SuiviExpediteur', () => {
  let component: SuiviExpediteur;
  let fixture: ComponentFixture<SuiviExpediteur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuiviExpediteur],
    }).compileComponents();

    fixture = TestBed.createComponent(SuiviExpediteur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
