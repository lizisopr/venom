import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VenomNFT } from './model';
import { EcoVenomNFT } from './model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NftService {

  private apiUrl =
  'https://69f8a8c2f7044aa0103e407a.mockapi.io/nfts/nfts';

  private ecoApi =
  'https://69fca8d830ad0a6fd1bff6b2.mockapi.io/venomeconfts/eco';

  constructor(private http: HttpClient) {}

  getNfts(): Observable<VenomNFT[]> {
    return this.http.get<VenomNFT[]>(this.apiUrl);
  }

  getEcoNFTs(): Observable<EcoVenomNFT[]> {
    return this.http.get<EcoVenomNFT[]>(this.ecoApi);
  }

  addNft(nft: any): Observable<VenomNFT> {
    return this.http.post<VenomNFT>(this.apiUrl, nft);
  }

  getNftById(id: string): Observable<VenomNFT> {
  return this.http.get<VenomNFT[]>(this.apiUrl).pipe(
    map(list => {
      const nft = list.find(n => n.id == id);

      if (!nft) {
        throw new Error('NFT not found');
      }

      return nft;
    })
  );
}

  deleteNft(id: number | string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}

