import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivraisonDetail } from './livraison-detail';

describe('LivraisonDetail', () => {
  let component: LivraisonDetail;
  let fixture: ComponentFixture<LivraisonDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivraisonDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(LivraisonDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
