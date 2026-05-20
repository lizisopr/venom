import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NftService } from '../../service';
import { VenomNFT } from '../../model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {
  isAuthorized = false;
  password = '';
  
  newNft: any = {
    name: '',
    collection: 'Venom Apes',
    price: null,
    rarity: 'Common',
    image: '',
    attributes: []
  };

  constructor(private nftService: NftService) {}

  login() {
    if (this.password === 'venom') {
      this.isAuthorized = true;
    } else {
      alert('Access Denied!');
    }
  }

  onSubmit() {
    this.nftService.addNft(this.newNft).subscribe({
      next: () => {
        alert('NFT Successfully Added!');
        this.newNft = { 
          name: '', 
          collection: 'Venom Apes', 
          price: null, 
          rarity: 'Common', 
          image: '', 
          attributes: [] 
        };
      },
      error: (err) => {
        console.error(err);
        alert('Error adding NFT');
      }
    });
  }

  nfts: VenomNFT[] = [];

ngOnInit() {
  this.loadAllNfts();
}

loadAllNfts() {
  this.nftService.getNfts().subscribe(data => this.nfts = data);
}

onDelete(id: number | string) {
  if(confirm('Are you sure you want to delete this NFT?')) {
    this.nftService.deleteNft(id).subscribe(() => {
      this.nfts = this.nfts.filter(n => n.id !== id);
      alert('NFT Deleted!');
    });
  }
}
}
