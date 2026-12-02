import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffecterDialog } from './affecter-dialog';

describe('AffecterDialog', () => {
  let component: AffecterDialog;
  let fixture: ComponentFixture<AffecterDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AffecterDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(AffecterDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
