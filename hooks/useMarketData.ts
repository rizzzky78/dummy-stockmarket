'use client';

import { useState, useEffect, useCallback } from 'react';
import { MarketData, NewsItem } from '@/app/types/market';
import { getMarketDataSimulator } from '@/lib/market-data';

export function useMarketData(round: number) {
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const simulator = getMarketDataSimulator();

  // Initialize market data
  useEffect(() => {
    const data = simulator.getMarketData();
    setMarketData(data);
    setNewsItems(simulator.getNews());
    setIsLoading(false);
  }, [simulator]);

  // Update prices and news on each round change
  useEffect(() => {
    simulator.updatePrices(round);
    const newNews = simulator.generateNews(round);
    
    const data = simulator.getMarketData();
    setMarketData(data);
    setNewsItems(simulator.getNews());
  }, [round, simulator]);

  // Periodic price updates (every 2 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      simulator.updatePrices(round);
      const data = simulator.getMarketData();
      setMarketData(data);
    }, 2000);

    return () => clearInterval(interval);
  }, [round, simulator]);

  const getFilteredNews = useCallback(
    (category?: string) => {
      if (!category) return newsItems;
      return newsItems.filter(item => item.category === category);
    },
    [newsItems]
  );

  const getPriceHistory = useCallback(
    (rounds?: number) => {
      return simulator.getPriceHistory(rounds);
    },
    [simulator]
  );

  return {
    marketData,
    newsItems,
    isLoading,
    getFilteredNews,
    getPriceHistory,
  };
}
