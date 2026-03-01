import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoookingHistory } from './boooking-history';

describe('BoookingHistory', () => {
  let component: BoookingHistory;
  let fixture: ComponentFixture<BoookingHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoookingHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(BoookingHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
