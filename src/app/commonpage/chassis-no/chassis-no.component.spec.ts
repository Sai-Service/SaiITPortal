import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChassisNoComponent } from './chassis-no.component';

describe('ChassisNoComponent', () => {
  let component: ChassisNoComponent;
  let fixture: ComponentFixture<ChassisNoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChassisNoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChassisNoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
