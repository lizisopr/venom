import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NftService } from '../../service';
import { VenomNFT } from '../../model';
import { Observable, switchMap, map } from 'rxjs';

@Component({
  selector: 'app-nft-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './nft-details.html',
  styleUrls: ['./nft-details.css']
})
export class NftDetails implements OnInit {

  nft$!: Observable<VenomNFT>;

  constructor(
    private route: ActivatedRoute,
    private nftService: NftService
  ) {}

  ngOnInit(): void {
    this.nft$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id')!;
        return this.nftService.getNftById(id);
      })
    );
  }
}
