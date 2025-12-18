import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwoWayBindingP } from './two-way-binding-p';

describe('TwoWayBindingP', () => {
  let component: TwoWayBindingP;
  let fixture: ComponentFixture<TwoWayBindingP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TwoWayBindingP]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TwoWayBindingP);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
