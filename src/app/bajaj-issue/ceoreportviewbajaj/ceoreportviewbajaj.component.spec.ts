import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CeoreportviewbajajComponent } from './ceoreportviewbajaj.component';

describe('CeoreportviewbajajComponent', () => {
  let component: CeoreportviewbajajComponent;
  let fixture: ComponentFixture<CeoreportviewbajajComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CeoreportviewbajajComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CeoreportviewbajajComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
