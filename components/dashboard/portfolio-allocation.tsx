'use client';

import { Portfolio } from '@/app/types/portfolio';
import { formatCurrency } from '@/lib/portfolio';

interface PortfolioAllocationProps {
  portfolio: Portfolio | null;
}

export function PortfolioAllocation({ portfolio }: PortfolioAllocationProps) {
  if (!portfolio) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-muted-foreground text-sm">Loading allocation...</div>
      </div>
    );
  }

  const stockValue = portfolio.positions.reduce(
    (sum, pos) => sum + pos.quantity * pos.currentPrice,
    0
  );
  const totalValue = portfolio.cash + stockValue;

  const cashPercent = totalValue > 0 ? (portfolio.cash / totalValue) * 100 : 0;
  const stockPercent = totalValue > 0 ? (stockValue / totalValue) * 100 : 0;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-4">Asset Allocation</h3>

      {/* Allocation Bar */}
      <div className="flex gap-2 mb-6 h-6 rounded-full overflow-hidden bg-muted">
        {cashPercent > 0 && (
          <div
            className="bg-green-500 transition-all"
            style={{ width: `${cashPercent}%` }}
            title={`Cash: ${cashPercent.toFixed(1)}%`}
          />
        )}
        {stockPercent > 0 && (
          <div
            className="bg-yellow-500 transition-all"
            style={{ width: `${stockPercent}%` }}
            title={`Stocks: ${stockPercent.toFixed(1)}%`}
          />
        )}
        {totalValue === 0 && (
          <div className="w-full bg-gray-300" />
        )}
      </div>

      {/* Legend */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-muted-foreground">Cash</span>
          </div>
          <div className="font-semibold">
            <span className="text-foreground">{cashPercent.toFixed(1)}%</span>
            <span className="text-xs text-muted-foreground ml-2">({formatCurrency(portfolio.cash)})</span>
          </div>
        </div>

        {portfolio.positions.map((position) => {
          const positionValue = position.quantity * position.currentPrice;
          const positionPercent = totalValue > 0 ? (positionValue / totalValue) * 100 : 0;

          return (
            <div key={position.symbol} className="flex items-center justify-between text-sm py-1 border-t">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="text-muted-foreground">{position.symbol}</span>
              </div>
              <div className="font-semibold">
                <span className="text-foreground">{positionPercent.toFixed(1)}%</span>
                <span className="text-xs text-muted-foreground ml-2">
                  ({position.quantity} @ {formatCurrency(position.currentPrice)})
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total */}
      <div className="flex items-center justify-between text-sm py-2 border-t mt-3 pt-3 font-bold">
        <span className="text-foreground">Total Value</span>
        <span className="text-foreground">{formatCurrency(totalValue)}</span>
      </div>
    </div>
  );
}
