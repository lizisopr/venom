import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VenomNFT } from './model';

@Injectable({
  providedIn: 'root'
})
export class NftService {

  private apiUrl = 'https://69f8a8c2f7044aa0103e407a.mockapi.io/nfts/nfts';

  constructor(private http: HttpClient) {}

  getNfts(): Observable<VenomNFT[]> {
    return this.http.get<VenomNFT[]>(this.apiUrl);
  }
}
