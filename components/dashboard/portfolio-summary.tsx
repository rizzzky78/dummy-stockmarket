'use client';

import { Portfolio } from '@/app/types/portfolio';
import { formatCurrency, formatPercent } from '@/lib/portfolio';
import { Card } from '@/components/ui/card';

interface PortfolioSummaryProps {
  portfolio: Portfolio | null;
  initialValue: number;
}

export function PortfolioSummary({ portfolio, initialValue }: PortfolioSummaryProps) {
  if (!portfolio) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-muted-foreground text-sm">Loading portfolio...</div>
      </div>
    );
  }

  const stockValue = portfolio.positions.reduce(
    (sum, pos) => sum + pos.quantity * pos.currentPrice,
    0
  );
  const totalValue = portfolio.cash + stockValue;
  const dayGain = totalValue - initialValue;
  const dayGainPercent = (dayGain / initialValue) * 100;

  return (
    <div className="space-y-4">
      {/* Cash Summary */}
      <div className="bg-green-600 text-white rounded-lg p-6">
        <h4 className="text-xs font-bold uppercase mb-2 opacity-80">Cash</h4>
        <div className="text-2xl font-bold">{formatCurrency(portfolio.cash)}</div>
        <div className="flex gap-3 mt-3 text-xs opacity-80">
          <button className="hover:opacity-100 transition">📊</button>
          <button className="hover:opacity-100 transition">💹</button>
          <button className="hover:opacity-100 transition">🔄</button>
        </div>
      </div>

      {/* Portfolio Details */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="text-xs font-bold uppercase text-muted-foreground mb-4">Portfolio</h4>
        
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b">
            <span className="text-sm text-muted-foreground">Cash:</span>
            <span className="text-sm font-semibold text-foreground">{formatCurrency(portfolio.cash)}</span>
          </div>

          {portfolio.positions.map(position => (
            <div key={position.symbol} className="flex justify-between py-2 border-b last:border-b-0">
              <div className="text-sm text-muted-foreground">
                {position.symbol}:
              </div>
              <div className="text-sm font-semibold text-foreground">
                {position.quantity} @ {formatCurrency(position.currentPrice)}
              </div>
            </div>
          ))}

          <div className="flex justify-between py-3 bg-muted rounded p-2 font-bold text-foreground mt-3">
            <span>Total Value:</span>
            <span>{formatCurrency(totalValue)}</span>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="text-xs font-bold uppercase text-muted-foreground mb-4">Performance</h4>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Day Gain:</span>
            <span className={`text-sm font-semibold ${dayGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {dayGain >= 0 ? '+' : ''}{formatCurrency(dayGain)} ({formatPercent(dayGainPercent)})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Stock Value:</span>
            <span className="text-sm font-semibold text-foreground">{formatCurrency(stockValue)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Total Return:</span>
            <span className={`text-sm font-semibold ${dayGainPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatPercent(dayGainPercent)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
