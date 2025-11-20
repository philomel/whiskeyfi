export interface NFT {
  id: string;
  name: string;
  collection: string;
  image: string;
  price: number;
  currency: string;
  likes: number;
}

export interface OTCDeal {
  id: string;
  project: string;
  logo: string;
  type: 'WANT_TO_SELL' | 'WANT_TO_BUY';
  fdv: string;
  amount: string;
  dealType: string; // e.g., VESTING
  listedDate: string;
}

export interface ActivityItem {
  id: string;
  type: 'SALE' | 'LISTING' | 'OFFER' | 'TRANSFER';
  user: string;
  item: string;
  image: string;
  price?: string;
  time: string;
}
