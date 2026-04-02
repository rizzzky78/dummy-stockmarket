'use client';

import { Transaction } from '@/app/types/portfolio';
import { formatCurrency } from '@/lib/portfolio';

interface ActionLogProps {
  transactions: Transaction[];
}

export function ActionLog({ transactions }: ActionLogProps) {
  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const mins = date.getMinutes().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    return `${hours}:${mins}:${seconds}`;
  };

  const getActionColor = (type: string) => {
    switch (type) {
      case 'buy':
        return 'text-green-600';
      case 'sell':
        return 'text-red-600';
      case 'hold':
        return 'text-gray-600';
      default:
        return 'text-foreground';
    }
  };

  const getActionLabel = (type: string, quantity: number, price: number, symbol: string) => {
    if (type === 'hold') {
      return `HELD at ${formatCurrency(price)}`;
    }
    return `${type.toUpperCase()} ${quantity} @ ${formatCurrency(price)}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-4">Action Log</h3>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {transactions.length > 0 ? (
          transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between py-3 border-b last:border-b-0 text-sm">
              <div className="flex-1">
                <div className={`font-bold uppercase ${getActionColor(tx.type)}`}>
                  Round {tx.round}: {getActionLabel(tx.type, tx.quantity, tx.price, tx.symbol)}
                </div>
              </div>
              <div className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                {formatTime(tx.timestamp)}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No transactions yet
          </div>
        )}
      </div>
    </div>
  );
}
