import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeclarerIncidentDialog } from './declarer-incident-dialog';

describe('DeclarerIncidentDialog', () => {
  let component: DeclarerIncidentDialog;
  let fixture: ComponentFixture<DeclarerIncidentDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclarerIncidentDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(DeclarerIncidentDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
