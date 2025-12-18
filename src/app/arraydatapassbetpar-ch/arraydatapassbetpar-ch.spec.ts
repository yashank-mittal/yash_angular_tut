import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArraydatapassbetparCh } from './arraydatapassbetpar-ch';

describe('ArraydatapassbetparCh', () => {
  let component: ArraydatapassbetparCh;
  let fixture: ComponentFixture<ArraydatapassbetparCh>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArraydatapassbetparCh]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArraydatapassbetparCh);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
