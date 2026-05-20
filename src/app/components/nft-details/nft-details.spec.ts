import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NftDetails } from './nft-details';

describe('NftDetails', () => {
  let component: NftDetails;
  let fixture: ComponentFixture<NftDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NftDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(NftDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
