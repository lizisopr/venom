import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support.html',
  styleUrls: ['./support.css']
})
export class Support {

faqs: FAQ[] = [
  {
    id: '#V30001',
    question: 'What is Venom blockchain?',
    answer: 'Venom is a scalable Layer-1 blockchain designed for fast transactions, low fees, and decentralized applications.',
    isOpen: false
  },
  {
    id: '#V30002',
    question: 'How do I create a Venom wallet?',
    answer: 'You can create a Venom wallet using a compatible Web3 wallet app or official Venom-supported wallet extension.',
    isOpen: false
  },
  {
    id: '#V30003',
    question: 'What is $VENOM token used for?',
    answer: '$VENOM is used for transactions, staking, governance, and paying fees inside the Venom ecosystem.',
    isOpen: false
  },
  {
    id: '#V30004',
    question: 'What are NFTs on Venom?',
    answer: 'NFTs on Venom represent unique digital assets like collectibles, game items, and virtual ownership certificates.',
    isOpen: false
  },
  {
    id: '#V30005',
    question: 'How do I buy NFTs?',
    answer: 'You can buy NFTs through Venom-compatible marketplaces using your connected Web3 wallet.',
    isOpen: false
  },
  {
    id: '#V30006',
    question: 'How do I sell NFTs?',
    answer: 'List your NFT on a marketplace, set a price or auction, and wait for buyers to purchase it via smart contracts.',
    isOpen: false
  },
  {
    id: '#V30007',
    question: 'Are NFT transactions safe?',
    answer: 'Yes, NFT transactions are secured by blockchain technology and cannot be altered once confirmed.',
    isOpen: false
  },
  {
    id: '#V30008',
    question: 'What are gas fees?',
    answer: 'Gas fees are small payments required to process blockchain transactions on the Venom network.',
    isOpen: false
  },
  {
    id: '#V30009',
    question: 'Can I transfer NFTs to another wallet?',
    answer: 'Yes, NFTs can be transferred between wallets using the recipient’s wallet address.',
    isOpen: false
  },
  {
    id: '#V30010',
    question: 'What happens if I lose my wallet key?',
    answer: 'If you lose your private key or recovery phrase, you may permanently lose access to your assets.',
    isOpen: false
  },
  {
    id: '#V30011',
    question: 'Does Venom support staking?',
    answer: 'Yes, users can stake $VENOM tokens to earn rewards and participate in network validation.',
    isOpen: false
  },
  {
    id: '#V30012',
    question: 'What is NFT rarity?',
    answer: 'NFT rarity determines how unique or scarce a digital asset is, affecting its market value.',
    isOpen: false
  },
  {
    id: '#V30013',
    question: 'Can NFTs be copied?',
    answer: 'No, NFTs are unique on-chain assets and cannot be duplicated.',
    isOpen: false
  },
  {
    id: '#V30014',
    question: 'What is a smart contract?',
    answer: 'A smart contract is self-executing code that runs on the blockchain when conditions are met.',
    isOpen: false
  },
  {
    id: '#V30015',
    question: 'Is Venom decentralized?',
    answer: 'Yes, Venom operates on a decentralized network of validators ensuring transparency and security.',
    isOpen: false
  }
];

  activeChatId: string | null = null;

  toggleFAQ(item: FAQ): void {
    this.faqs.forEach(f => {
      if (f !== item) f.isOpen = false;
    });
    item.isOpen = !item.isOpen;
  }

  addNewTicket(): void {
    const newTicket: FAQ = {
      id: '#V' + Math.floor(10000 + Math.random() * 90000),
      question: '',
      answer: 'Venom AI Support is ready to assist you.',
      isOpen: true
    };

    this.faqs = [newTicket, ...this.faqs];
    this.activeChatId = newTicket.id;
  }

  sendQuestion(item: FAQ): void {
    const q = item.question?.trim().toLowerCase();

    if (!q) {
      item.answer = 'Please write your question first.';
      return;
    }

    if (q.includes('venom')) {
      item.answer = 'Venom is a blockchain ecosystem for crypto and NFTs.';
    } else if (q.includes('nft')) {
      item.answer = 'NFTs are unique digital assets stored on blockchain.';
    } else if (q.includes('wallet')) {
      item.answer = 'Wallets are used to store and manage crypto assets securely.';
    } else if (q.includes('gas')) {
      item.answer = 'Gas fees are required to process blockchain transactions.';
    } else {
      item.answer = 'Venom AI Support is processing your request.';
    }

    item.isOpen = true;
    item.question = '';
  }

  deleteTicket(id: string): void {
    this.faqs = this.faqs.filter(t => t.id !== id);
  }

  trackById(index: number, item: FAQ): string {
    return item.id;
  }

  openChat(item: FAQ): void {
    this.activeChatId = item.id;
    item.isOpen = true;
  }
}