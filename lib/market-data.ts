import { MarketData, PricePoint, NewsItem } from '@/app/types/market';

interface MarketState {
  basePrice: number;
  lastPrice: number;
  volatility: number;
  trend: number;
}

const STOCK_SYMBOL = 'Stock A';
const INITIAL_PRICE = 100;
const NEWS_HEADLINES = [
  'Earnings Report Beats Expectations!',
  'Market Rally Continues on Strong Economic Data',
  'Tech Stocks Lead Gains in Today\'s Session',
  'Federal Reserve Maintains Interest Rates',
  'Corporate Merger Announced',
  'Quarterly Earnings Up 15%',
  'Market Shows Resilience Amid Inflation Concerns',
  'Sector Rotation Favors Financials',
  'Growth Stocks Rally on Positive Forecasts',
  'Portfolio Rebalancing Opportunities Emerge',
];

const NEWS_CATEGORIES: ('earnings' | 'market' | 'corporate' | 'economic')[] = [
  'earnings',
  'market',
  'corporate',
  'economic',
];

class MarketDataSimulator {
  private marketState: MarketState = {
    basePrice: INITIAL_PRICE,
    lastPrice: INITIAL_PRICE,
    volatility: 0.02,
    trend: 0.0001,
  };

  private priceHistory: PricePoint[] = [];
  private newsItems: NewsItem[] = [];
  private newsIdCounter = 0;

  constructor() {
    this.initializePriceHistory();
    this.generateInitialNews();
  }

  private initializePriceHistory() {
    const now = Date.now();
    for (let i = 0; i < 20; i++) {
      const price = this.generatePrice(i);
      this.priceHistory.push({
        timestamp: now - (20 - i) * 6000,
        price,
        round: Math.floor(i / 2) + 1,
      });
    }
  }

  private generateInitialNews() {
    const now = Date.now();
    for (let i = 0; i < 4; i++) {
      this.newsItems.push({
        id: `news-${this.newsIdCounter++}`,
        title: NEWS_HEADLINES[i % NEWS_HEADLINES.length],
        timestamp: now - i * 60000,
        round: Math.floor(i / 2) + 1,
        category: NEWS_CATEGORIES[i % NEWS_CATEGORIES.length],
      });
    }
  }

  private generatePrice(iteration: number): number {
    // Mean reversion model with trend
    const random = Math.sin(iteration * 0.5) * Math.cos(iteration * 0.3);
    const reversion = (INITIAL_PRICE - this.marketState.lastPrice) * 0.01;
    const trendComponent = this.marketState.trend * (iteration - 10);
    const volatilityComponent = random * this.marketState.volatility * this.marketState.basePrice;

    const newPrice = Math.max(
      INITIAL_PRICE * 0.9,
      this.marketState.lastPrice + reversion + trendComponent + volatilityComponent
    );

    this.marketState.lastPrice = newPrice;
    return parseFloat(newPrice.toFixed(2));
  }

  getMarketData(): MarketData {
    const now = Date.now();
    const currentPrice = this.priceHistory.length > 0
      ? this.priceHistory[this.priceHistory.length - 1].price
      : INITIAL_PRICE;

    const previousPrice = this.priceHistory.length > 1
      ? this.priceHistory[this.priceHistory.length - 2].price
      : INITIAL_PRICE;

    const percentChange = ((currentPrice - INITIAL_PRICE) / INITIAL_PRICE) * 100;

    return {
      symbol: STOCK_SYMBOL,
      currentPrice,
      previousPrice,
      percentChange: parseFloat(percentChange.toFixed(2)),
      priceHistory: [...this.priceHistory],
      lastUpdate: now,
    };
  }

  updatePrices(round: number): void {
    const now = Date.now();
    const newPrice = this.generatePrice(this.priceHistory.length);

    this.priceHistory.push({
      timestamp: now,
      price: newPrice,
      round,
    });

    // Keep only last 60 data points
    if (this.priceHistory.length > 60) {
      this.priceHistory.shift();
    }
  }

  generateNews(round: number): NewsItem {
    const newsItem: NewsItem = {
      id: `news-${this.newsIdCounter++}`,
      title: NEWS_HEADLINES[Math.floor(Math.random() * NEWS_HEADLINES.length)],
      timestamp: Date.now(),
      round,
      category: NEWS_CATEGORIES[Math.floor(Math.random() * NEWS_CATEGORIES.length)],
    };

    this.newsItems.unshift(newsItem);

    // Keep only last 10 news items
    if (this.newsItems.length > 10) {
      this.newsItems.pop();
    }

    return newsItem;
  }

  getNews(limit: number = 10): NewsItem[] {
    return this.newsItems.slice(0, limit);
  }

  getPriceHistory(rounds?: number): PricePoint[] {
    if (!rounds) return [...this.priceHistory];

    const start = Math.max(0, this.priceHistory.length - rounds * 3);
    return this.priceHistory.slice(start);
  }
}

// Singleton instance
let simulatorInstance: MarketDataSimulator | null = null;

export function getMarketDataSimulator(): MarketDataSimulator {
  if (!simulatorInstance) {
    simulatorInstance = new MarketDataSimulator();
  }
  return simulatorInstance;
}
