import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTrains } from './view-trains';

describe('ViewTrains', () => {
  let component: ViewTrains;
  let fixture: ComponentFixture<ViewTrains>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTrains],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewTrains);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
