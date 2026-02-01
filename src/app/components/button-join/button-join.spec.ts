import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonJoin } from './button-join';

describe('ButtonJoin', () => {
  let component: ButtonJoin;
  let fixture: ComponentFixture<ButtonJoin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonJoin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonJoin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
