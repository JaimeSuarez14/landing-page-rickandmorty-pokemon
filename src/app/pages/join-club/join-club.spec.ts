import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinClub } from './join-club';

describe('JoinClub', () => {
  let component: JoinClub;
  let fixture: ComponentFixture<JoinClub>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JoinClub]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JoinClub);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
