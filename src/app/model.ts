export interface Attribute {
  trait: string;
  value: string;
}

export interface NftStats {
  rank: number;
  total_supply: number;
  floor_price: number;
}

export interface BlockchainInfo {
  network: string;
  token_standard: string;
  contract_address: string;
}

export interface VenomNFT {
  id: string;
  collection: string;
  name: string;
  price: number;
  currency: string;
  rarity: string;
  owner: string;
  description: string;
  attributes: Attribute[];
  image: string;
  stats: NftStats;
  blockchain: BlockchainInfo;
}


export interface EcoVenomNFT {
  id: string;
  image: string;
  name: string;
  price: number;
  description: string;
  collectionId: string;
}