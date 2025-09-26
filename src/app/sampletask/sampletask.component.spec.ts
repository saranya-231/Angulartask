import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SampletaskComponent } from './sampletask.component';

describe('SampletaskComponent', () => {
  let component: SampletaskComponent;
  let fixture: ComponentFixture<SampletaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SampletaskComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SampletaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
