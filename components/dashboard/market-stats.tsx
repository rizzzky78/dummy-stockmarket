'use client';

import { Portfolio } from '@/app/types/portfolio';
import { MarketData } from '@/app/types/market';

interface MarketStatsProps {
  marketData: MarketData | null;
  portfolio: Portfolio | null;
  currentPrice: number;
  volume?: number;
}

export function MarketStats({ marketData, portfolio, currentPrice, volume = 0 }: MarketStatsProps) {
  const stockValue = portfolio?.positions.reduce((sum, pos) => sum + pos.quantity * pos.currentPrice, 0) ?? 0;
  const totalValue = (portfolio?.cash ?? 0) + stockValue;

  const stats = [
    {
      label: 'Current Price',
      value: `$${currentPrice.toFixed(2)}`,
      change: marketData?.percentChange ?? 0,
    },
    {
      label: 'Portfolio Value',
      value: `$${totalValue.toFixed(0)}`,
      change: ((totalValue - 17615) / 17615) * 100,
    },
    {
      label: 'Available Cash',
      value: `$${(portfolio?.cash ?? 0).toFixed(0)}`,
      change: 0,
    },
    {
      label: 'Holdings',
      value: `${portfolio?.positions[0]?.quantity ?? 0}`,
      change: 0,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="bg-card border border-border rounded-lg p-4 fade-in"
          style={{ animationDelay: `${idx * 50}ms` }}
        >
          <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">
            {stat.label}
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">
            {stat.value}
          </div>
          {stat.change !== 0 && (
            <div className={`text-xs font-semibold ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change >= 0 ? '▲' : '▼'} {Math.abs(stat.change).toFixed(2)}%
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
