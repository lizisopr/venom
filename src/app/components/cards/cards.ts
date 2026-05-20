import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VenomNFT } from '../../model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cards.html',
  styleUrls: ['./cards.css']
})
export class Cards {
  @Input() nft!: VenomNFT;
}
