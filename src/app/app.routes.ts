import { Routes } from '@angular/router';
import { Main } from './components/main/main';
import { Ecosystem } from './components/ecosystem/ecosystem';
import { VenomArt } from './components/venom-art/venom-art';
import { VenomGame } from './components/venom-game/venom-game';
import { Support } from './components/support/support';
import { NFTs } from './components/nfts/nfts';
import { Gaming } from './components/gaming/gaming';
import { Faq } from './components/faq/faq';
import { Blog } from './components/blog/blog';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Cards } from './components/cards/cards';

export const routes: Routes = [
  { path: '', component: Main },

  { path: 'ecosystem', component: Ecosystem },
  { path: 'venom-art', component: VenomArt },
  { path: 'venom-game', component: VenomGame },

  { path: 'nfts', component: NFTs },
  { path: 'gaming', component: Gaming },

  { path: 'support', component: Support },
  { path: 'faq', component: Faq },
  { path: 'blog', component: Blog },
  { path: 'about', component: About },
  { path: 'contact', component: Contact},
  { path: 'cards', component: Cards},

  { path: '**', redirectTo: 'main', pathMatch: 'full' }
];
