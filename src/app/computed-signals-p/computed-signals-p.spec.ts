import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComputedSignalsP } from './computed-signals-p';

describe('ComputedSignalsP', () => {
  let component: ComputedSignalsP;
  let fixture: ComponentFixture<ComputedSignalsP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComputedSignalsP]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComputedSignalsP);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
