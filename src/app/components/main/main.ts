import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './main.html',
  styleUrls: ['./main.css']
})
export class Main {
  constructor(private router: Router) {}
  scrollToMain() {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  }

  goToNFTs() {
    this.router.navigate(['/nfts']);
  }

  selectedPeriod: '24H' | '7D' | '3M' = '3M';

  charts = {
    '24H': 'M0,300 L100,220 L250,280 L400,120 L600,200 L800,80 L1000,180',
    '7D': 'M0,320 Q200,150 400,280 T800,180 T1000,80',
    '3M': 'M0,280 Q150,260 300,310 T600,240 T1000,300'
  };

  getFill(path: string) {
    return `${path} V350 H0 Z`;
  }

  setPeriod(period: '24H' | '7D' | '3M') {
    this.selectedPeriod = period;
  }
}