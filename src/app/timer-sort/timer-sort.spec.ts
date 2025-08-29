import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimerSort } from './timer-sort';

describe('TimerSort', () => {
  let component: TimerSort;
  let fixture: ComponentFixture<TimerSort>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimerSort]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimerSort);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
