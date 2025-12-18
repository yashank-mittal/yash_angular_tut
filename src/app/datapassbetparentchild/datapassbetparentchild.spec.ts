import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Datapassbetparentchild } from './datapassbetparentchild';

describe('Datapassbetparentchild', () => {
  let component: Datapassbetparentchild;
  let fixture: ComponentFixture<Datapassbetparentchild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Datapassbetparentchild]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Datapassbetparentchild);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
