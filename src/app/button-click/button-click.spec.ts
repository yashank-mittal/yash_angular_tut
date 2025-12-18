import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonCLick } from './button-click';

describe('ButtonCLick', () => {
  let component: ButtonCLick;
  let fixture: ComponentFixture<ButtonCLick>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonCLick]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonCLick);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
