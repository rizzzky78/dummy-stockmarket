export interface PricePoint {
  timestamp: number;
  price: number;
  round: number;
}

export interface MarketData {
  symbol: string;
  currentPrice: number;
  previousPrice: number;
  percentChange: number;
  priceHistory: PricePoint[];
  lastUpdate: number;
}

export interface NewsItem {
  id: string;
  title: string;
  timestamp: number;
  round: number;
  category: 'earnings' | 'market' | 'corporate' | 'economic';
}

export interface RoundState {
  currentRound: number;
  totalRounds: number;
  timeRemaining: number;
  roundStartTime: number;
  roundDuration: number;
}
