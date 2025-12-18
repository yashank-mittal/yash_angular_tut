import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoopIt } from './loop-it';

describe('LoopIt', () => {
  let component: LoopIt;
  let fixture: ComponentFixture<LoopIt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoopIt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoopIt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
