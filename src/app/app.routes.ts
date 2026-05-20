import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { Main } from './components/main/main';
import { Ecosystem } from './components/ecosystem/ecosystem';
import { VenomArt } from './components/venom-art/venom-art';
import { VenomGame } from './components/venom-game/venom-game';
import { Support } from './components/support/support';
import { NFTs } from './components/nfts/nfts';
import { Gaming } from './components/gaming/gaming';
import { Faq } from './components/faq/faq';
import { Blog } from './components/blog/blog';
import { Contact } from './components/contact/contact';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Profile } from './components/profile/profile';
import { Wallet } from './components/wallet/wallet';
import { Dashboard } from './components/dashboard/dashboard';
import { NftDetails } from './components/nft-details/nft-details';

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
  { path: 'contact', component: Contact },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'wallet', component: Wallet, canActivate: [authGuard] },
  { path: 'dashboard', component: Dashboard},
  { path: 'nft-details/:id', component: NftDetails },

  { path: '**', redirectTo: '', pathMatch: 'full' }

];
