import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IfElseCon } from './if-else-con';

describe('IfElseCon', () => {
  let component: IfElseCon;
  let fixture: ComponentFixture<IfElseCon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IfElseCon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IfElseCon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
