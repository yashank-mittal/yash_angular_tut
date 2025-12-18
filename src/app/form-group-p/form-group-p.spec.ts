import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGroupP } from './form-group-p';

describe('FormGroupP', () => {
  let component: FormGroupP;
  let fixture: ComponentFixture<FormGroupP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGroupP]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGroupP);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
