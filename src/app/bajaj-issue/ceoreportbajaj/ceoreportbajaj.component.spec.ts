import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CeoreportbajajComponent } from './ceoreportbajaj.component';

describe('CeoreportbajajComponent', () => {
  let component: CeoreportbajajComponent;
  let fixture: ComponentFixture<CeoreportbajajComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CeoreportbajajComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CeoreportbajajComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
