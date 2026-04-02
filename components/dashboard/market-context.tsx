'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MarketData, RoundState } from '@/app/types/market';
import { Portfolio } from '@/app/types/portfolio';
import { useMarketData } from '@/hooks/useMarketData';
import { usePortfolio } from '@/hooks/usePortfolio';
import { useTrading } from '@/hooks/useTrading';

const ROUND_DURATION = 120000; // 2 minutes in milliseconds
const TOTAL_ROUNDS = 20;

interface MarketContextType {
  marketData: MarketData | null;
  portfolio: Portfolio | null;
  roundState: RoundState;
  tradingState: ReturnType<typeof useTrading>;
  portfolioHooks: ReturnType<typeof usePortfolio>;
  marketHooks: ReturnType<typeof useMarketData>;
}

const MarketContext = createContext<MarketContextType | undefined>(undefined);

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [roundState, setRoundState] = useState<RoundState>({
    currentRound: 1,
    totalRounds: TOTAL_ROUNDS,
    timeRemaining: ROUND_DURATION,
    roundStartTime: Date.now(),
    roundDuration: ROUND_DURATION,
  });

  const portfolioHooks = usePortfolio();
  const tradingState = useTrading();
  const marketHooks = useMarketData(roundState.currentRound);

  // Update round timer
  useEffect(() => {
    const interval = setInterval(() => {
      setRoundState(prev => {
        const elapsed = Date.now() - prev.roundStartTime;
        const timeRemaining = Math.max(0, prev.roundDuration - elapsed);

        if (timeRemaining === 0 && prev.currentRound < prev.totalRounds) {
          // Move to next round
          return {
            ...prev,
            currentRound: prev.currentRound + 1,
            timeRemaining: prev.roundDuration,
            roundStartTime: Date.now(),
          };
        }

        return {
          ...prev,
          timeRemaining,
        };
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Update portfolio prices when market data changes
  useEffect(() => {
    if (!marketHooks.marketData || !portfolioHooks.portfolio) return;

    const prices = new Map();
    prices.set('Stock A', marketHooks.marketData.currentPrice);
    portfolioHooks.updateCurrentPrices(prices);
  }, [marketHooks.marketData, portfolioHooks]);

  return (
    <MarketContext.Provider
      value={{
        marketData: marketHooks.marketData,
        portfolio: portfolioHooks.portfolio,
        roundState,
        tradingState,
        portfolioHooks,
        marketHooks,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
}

export function useMarketContext() {
  const context = useContext(MarketContext);
  if (!context) {
    throw new Error('useMarketContext must be used within a MarketProvider');
  }
  return context;
}
