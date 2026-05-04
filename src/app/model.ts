export interface Attribute {
  trait: string;
  value: string;
}

export interface VenomNFT {
  id: number;
  collection: string;
  name: string;
  price: number;
  rarity: string;
  attributes: Attribute[];
  image: string;
}