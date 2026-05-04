import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NFTs } from './nfts';

describe('NFTs', () => {
  let component: NFTs;
  let fixture: ComponentFixture<NFTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NFTs],
    }).compileComponents();

    fixture = TestBed.createComponent(NFTs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
