import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NftService } from '../../service';
import { Cards } from '../cards/cards';
import { VenomNFT } from '../../model';
import { Observable, BehaviorSubject, combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-nfts',
  standalone: true,
  imports: [CommonModule, Cards, RouterLink ],
  templateUrl: './nfts.html',
  styleUrls: ['./nfts.css']
})
export class NFTs implements OnInit {
  nfts$!: Observable<VenomNFT[]>;
  
  searchFilter$ = new BehaviorSubject<string>('');
  collectionFilter$ = new BehaviorSubject<string>('All');
  rarityFilter$ = new BehaviorSubject<string>('All');
  priceFilter$ = new BehaviorSubject<number>(200);

  constructor(private nftService: NftService) {}

  ngOnInit() {
    this.nfts$ = combineLatest([
      this.nftService.getNfts(),
      this.searchFilter$,
      this.collectionFilter$,
      this.rarityFilter$,
      this.priceFilter$
    ]).pipe(
      map(([nfts, search, collection, rarity, price]) => {
        return nfts.filter(nft => {
          const matchesSearch = nft.name.toLowerCase().includes(search.toLowerCase());
          const matchesCol = collection === 'All' || nft.collection === collection;
          const matchesRarity = rarity === 'All' || nft.rarity === rarity;
          const matchesPrice = nft.price <= price;
          return matchesSearch && matchesCol && matchesRarity && matchesPrice;
        });
      })
    );
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchFilter$.next(value);
  }

  onCollectionChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.collectionFilter$.next(value);
  }

  onRarityChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.rarityFilter$.next(value);
  }

  onPriceChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.priceFilter$.next(Number(value));
  }
}