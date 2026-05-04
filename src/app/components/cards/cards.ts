import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VenomNFT } from '../../model';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrls: ['./cards.css']
})
export class Cards {
  @Input() nft!: VenomNFT;
}
