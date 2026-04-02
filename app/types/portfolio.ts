export interface StockPosition {
  symbol: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
}

export interface Transaction {
  id: string;
  symbol: string;
  type: 'buy' | 'sell' | 'hold';
  quantity: number;
  price: number;
  timestamp: number;
  round: number;
}

export interface Portfolio {
  cash: number;
  positions: StockPosition[];
  transactions: Transaction[];
  totalValue: number;
  lastUpdate: number;
}

export interface PortfolioMetrics {
  totalValue: number;
  cashRemaining: number;
  stockValue: number;
  percentGain: number;
  dayGain: number;
}
