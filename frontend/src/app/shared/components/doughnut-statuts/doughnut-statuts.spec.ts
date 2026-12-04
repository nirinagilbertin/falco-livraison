import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoughnutStatuts } from './doughnut-statuts';

describe('DoughnutStatuts', () => {
  let component: DoughnutStatuts;
  let fixture: ComponentFixture<DoughnutStatuts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoughnutStatuts],
    }).compileComponents();

    fixture = TestBed.createComponent(DoughnutStatuts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
