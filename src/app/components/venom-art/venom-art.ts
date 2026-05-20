import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, map } from 'rxjs';
import { NftService } from '../../service';
import { EcoVenomNFT } from '../../model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-venomart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './venom-art.html',
  styleUrls: ['./venom-art.css']
})
export class VenomArt implements OnInit {
  nftsByCollection$!: Observable<{ [key: string]: EcoVenomNFT[] }>;
  selectedCollection: EcoVenomNFT[] | null = null;
  selectedNft: EcoVenomNFT | null = null;
  activeTab: string = '';

  constructor(private nftService: NftService) {}

  ngOnInit(): void {
    this.nftsByCollection$ = this.nftService.getEcoNFTs().pipe(
      map(nfts => {
        const grouped = nfts.reduce((acc, nft) => {
          if (!acc[nft.collectionId]) acc[nft.collectionId] = [];
          acc[nft.collectionId].push(nft);
          return acc;
        }, {} as { [key: string]: EcoVenomNFT[] });

        const keys = Object.keys(grouped);
        if (keys.length > 0) this.activeTab = keys[0];
        return grouped;
      })
    );
  }

  selectCollection(key: string): void {
    this.activeTab = key;
    this.selectedCollection = null;
  }

  openAlbum(nfts: EcoVenomNFT[]): void {
    this.selectedCollection = nfts;
    this.selectedNft = nfts[0];
  }

  closeAlbum(): void {
    this.selectedCollection = null;
  }

  selectNft(nft: EcoVenomNFT): void {
    this.selectedNft = nft;
  }
}