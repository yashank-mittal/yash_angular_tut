import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTypeVar } from './data-type-var';

describe('DataTypeVar', () => {
  let component: DataTypeVar;
  let fixture: ComponentFixture<DataTypeVar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTypeVar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataTypeVar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
