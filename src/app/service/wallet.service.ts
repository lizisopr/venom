import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Transaction {
  date: string;
  type: 'Deposit' | 'Withdraw' | 'Mint';
  amount: number;
  status: 'On Time' | 'Late' | 'Absent' | 'Completed' | 'Pending';
  hash: string;
}

export interface WalletInfo {
  address: string;
  balance: number;
  type: string;
  totalTransactions: number;
  avgDeposit: number;
  avgWithdraw: number;
  predicate: string;
}

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  
  getWalletInfo(): Observable<WalletInfo> {
    return of({
      address: '0:B5d3...cDdB',
      balance: 99.00,
      type: 'Multisignature',
      totalTransactions: 309,
      avgDeposit: 154.20,
      avgWithdraw: 45.10,
      predicate: 'Active Holder'
    });
  }

  getTransactionHistory(): Observable<Transaction[]> {
    return of([
      { date: 'March 08, 2026', type: 'Deposit', amount: 25.00, status: 'Completed', hash: '0x4f...89a1' },
      { date: 'March 07, 2026', type: 'Mint', amount: 12.50, status: 'Completed', hash: '0x7e...32b4' },
      { date: 'March 06, 2026', type: 'Withdraw', amount: 50.00, status: 'Pending', hash: '0x1a...65c9' }
    ]);
  }
}