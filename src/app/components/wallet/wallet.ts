import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletService, WalletInfo, Transaction } from '../../service/wallet.service';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wallet.html',
  styleUrls: ['./wallet.css']
})
export class Wallet implements OnInit {
  walletData!: WalletInfo;
  transactions: Transaction[] = [];

  constructor(private walletService: WalletService) {}

  ngOnInit(): void {
    this.walletService.getWalletInfo().subscribe(data => this.walletData = data);
    this.walletService.getTransactionHistory().subscribe(data => this.transactions = data);
  }

  copyAddress(): void {
    if (this.walletData?.address) {
      navigator.clipboard.writeText(this.walletData.address);
    }
  }
}
