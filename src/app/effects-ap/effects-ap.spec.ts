import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EffectsAP } from './effects-ap';

describe('EffectsAP', () => {
  let component: EffectsAP;
  let fixture: ComponentFixture<EffectsAP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EffectsAP]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EffectsAP);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
