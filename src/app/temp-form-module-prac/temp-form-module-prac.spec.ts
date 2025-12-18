import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempFormModulePrac } from './temp-form-module-prac';

describe('TempFormModulePrac', () => {
  let component: TempFormModulePrac;
  let fixture: ComponentFixture<TempFormModulePrac>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TempFormModulePrac]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TempFormModulePrac);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
