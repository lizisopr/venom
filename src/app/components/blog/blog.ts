import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  imports: [CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {

activeTab: string = 'innovation';

  infoData: any = {
    innovation: {
      title: 'How Venom is Transforming Our Digital World',
      text: 'Venom Network is no longer a concept of the future—it\'s a reality reshaping how we interact, build, and scale decentralized ecosystems.',
      image: 'https://s3-ap-northeast-1.amazonaws.com/exchange-prod-coins-landing/coins-landing-blog-ph-en/2024/10/VENOM-Buy-HODL-and-Earn_Blog_1--1-.png',
      date: '06 May 2026'
    },
    technology: {
      title: 'The Core of Venom: Sharding & Scalability',
      text: 'Dynamic sharding allows the network to process millions of transactions per second by splitting the workload across multiple chains.',
      image: 'https://dam-media.reply.com/production/7/7/4c5137f6-aa2c-52a2-46c9-7f454c9f5cce/c384abd3-4f3c-4065-9a16-7ccd5755a2f7.jpg', 
      date: '07 May 2026'
    },
    experience: {
      title: 'Seamless User Journey in Web3',
      text: 'Our focus is on making blockchain invisible. Experience the speed and security of Venom without the complexity of traditional crypto.',
      image: 'https://i.pinimg.com/736x/d3/34/57/d334571d675bef8c2776215e6a2453d6.jpg', 
      date: '08 May 2026'
    }
  };

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
