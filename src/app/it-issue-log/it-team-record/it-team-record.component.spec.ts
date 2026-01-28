import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItTeamRecordComponent } from './it-team-record.component';

describe('ItTeamRecordComponent', () => {
  let component: ItTeamRecordComponent;
  let fixture: ComponentFixture<ItTeamRecordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ItTeamRecordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItTeamRecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
