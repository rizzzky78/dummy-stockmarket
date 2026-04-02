'use client';

import { useState, useEffect, useCallback } from 'react';
import { Portfolio, Transaction, PortfolioMetrics } from '@/app/types/portfolio';
import {
  createInitialPortfolio,
  executeTransaction,
  updatePrices,
  getPortfolioMetrics,
  getRecentTransactions,
} from '@/lib/portfolio';

export function usePortfolio() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize portfolio
  useEffect(() => {
    const initial = createInitialPortfolio();
    setPortfolio(initial);
    setIsLoading(false);
  }, []);

  const buy = useCallback(
    (symbol: string, quantity: number, price: number, round: number) => {
      if (!portfolio) return { success: false, error: 'Portfolio not initialized' };
      const result = executeTransaction(portfolio, symbol, 'buy', quantity, price, round);
      if (result.success && result.portfolio) {
        setPortfolio(result.portfolio);
      }
      return result;
    },
    [portfolio]
  );

  const sell = useCallback(
    (symbol: string, quantity: number, price: number, round: number) => {
      if (!portfolio) return { success: false, error: 'Portfolio not initialized' };
      const result = executeTransaction(portfolio, symbol, 'sell', quantity, price, round);
      if (result.success && result.portfolio) {
        setPortfolio(result.portfolio);
      }
      return result;
    },
    [portfolio]
  );

  const hold = useCallback(
    (symbol: string, price: number, round: number) => {
      if (!portfolio) return { success: false, error: 'Portfolio not initialized' };
      const result = executeTransaction(portfolio, symbol, 'hold', 0, price, round);
      if (result.success && result.portfolio) {
        setPortfolio(result.portfolio);
      }
      return result;
    },
    [portfolio]
  );

  const updateCurrentPrices = useCallback(
    (prices: Map<string, number>) => {
      if (!portfolio) return;
      const updated = updatePrices(portfolio, prices);
      setPortfolio(updated);
    },
    [portfolio]
  );

  const getMetrics = useCallback((): PortfolioMetrics | null => {
    if (!portfolio) return null;
    return getPortfolioMetrics(portfolio);
  }, [portfolio]);

  const getRecentTx = useCallback((limit: number = 5): Transaction[] => {
    if (!portfolio) return [];
    return getRecentTransactions(portfolio, limit);
  }, [portfolio]);

  return {
    portfolio,
    isLoading,
    buy,
    sell,
    hold,
    updateCurrentPrices,
    getMetrics,
    getRecentTransactions: getRecentTx,
  };
}
