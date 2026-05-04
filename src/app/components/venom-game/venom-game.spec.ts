import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VenomGame } from './venom-game';

describe('VenomGame', () => {
  let component: VenomGame;
  let fixture: ComponentFixture<VenomGame>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VenomGame],
    }).compileComponents();

    fixture = TestBed.createComponent(VenomGame);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
