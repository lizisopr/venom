import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VenomArt } from './venom-art';

describe('VenomArt', () => {
  let component: VenomArt;
  let fixture: ComponentFixture<VenomArt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VenomArt],
    }).compileComponents();

    fixture = TestBed.createComponent(VenomArt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
