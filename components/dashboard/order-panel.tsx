'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatCurrency } from '@/lib/portfolio';

interface OrderPanelProps {
  currentPrice: number;
  cash: number;
  holdings: number;
  quantity: number;
  selectedAction: 'buy' | 'sell' | 'hold' | null;
  timeRemaining: number;
  round: number;
  totalRounds: number;
  onBuy: () => void;
  onSell: () => void;
  onHold: () => void;
  onConfirm: () => void;
  onQuantityChange: (quantity: number) => void;
  onIncrement: () => void;
  onDecrement: () => void;
  isLoading?: boolean;
}

export function OrderPanel({
  currentPrice,
  cash,
  holdings,
  quantity,
  selectedAction,
  timeRemaining,
  round,
  totalRounds,
  onBuy,
  onSell,
  onHold,
  onConfirm,
  onQuantityChange,
  onIncrement,
  onDecrement,
  isLoading = false,
}: OrderPanelProps) {
  const totalCost = currentPrice * quantity;
  const canBuy = cash >= totalCost && selectedAction === 'buy';
  const canSell = holdings >= quantity && selectedAction === 'sell';
  const canConfirm = selectedAction && (
    (selectedAction === 'buy' && canBuy) ||
    (selectedAction === 'sell' && canSell) ||
    selectedAction === 'hold'
  );

  const seconds = Math.ceil(timeRemaining / 1000);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-4">Order Panel</h3>

      {/* Error Message */}
      {selectedAction && !canConfirm && (
        <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 text-xs rounded">
          {selectedAction === 'buy' && cash < currentPrice * quantity
            ? 'Insufficient cash for this purchase'
            : selectedAction === 'sell' && holdings < quantity
            ? 'Insufficient holdings to sell'
            : 'Unable to process this order'}
        </div>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <Button
          variant={selectedAction === 'buy' ? 'default' : 'outline'}
          onClick={onBuy}
          disabled={isLoading || cash < currentPrice}
          className={selectedAction === 'buy' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          BUY
        </Button>
        <Button
          variant={selectedAction === 'sell' ? 'default' : 'outline'}
          onClick={onSell}
          disabled={isLoading || holdings === 0}
          className={selectedAction === 'sell' ? 'bg-red-600 hover:bg-red-700' : ''}
        >
          SELL
        </Button>
        <Button
          variant={selectedAction === 'hold' ? 'default' : 'outline'}
          onClick={onHold}
          disabled={isLoading}
          className={selectedAction === 'hold' ? 'bg-gray-600 hover:bg-gray-700' : ''}
        >
          HOLD
        </Button>
      </div>

      {/* Quantity Selector */}
      {selectedAction && selectedAction !== 'hold' && (
        <div className="mb-6 pb-6 border-b">
          <label className="block text-sm font-semibold text-foreground mb-3">Quantity</label>
          <div className="flex items-center gap-2 mb-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onDecrement}
              disabled={isLoading || quantity <= 1}
              className="h-10 w-10 p-0"
            >
              −
            </Button>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => onQuantityChange(Math.max(1, parseInt(e.target.value) || 1))}
              className="text-center font-bold text-lg flex-1 h-10"
              disabled={isLoading}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={onIncrement}
              disabled={isLoading}
              className="h-10 w-10 p-0"
            >
              +
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onIncrement}
              disabled={isLoading}
              className="h-10 w-10 p-0"
            >
              +
            </Button>
          </div>
          
          {/* Cost Estimate */}
          <div className="text-sm text-muted-foreground space-y-1">
            <div>@ ${currentPrice.toFixed(2)} per share</div>
            <div className="text-base font-semibold text-foreground">
              Total: {formatCurrency(totalCost)}
            </div>
          </div>
        </div>
      )}

      {/* Confirm Button */}
      <Button
        onClick={onConfirm}
        disabled={!canConfirm || isLoading}
        className="w-full mb-6 bg-yellow-500 hover:bg-yellow-600 text-foreground font-bold py-2 h-12 text-lg"
      >
        CONFIRM
      </Button>

      {/* Round Info */}
      <div className="mb-4 p-4 bg-muted rounded">
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold text-foreground">ROUND {round}/{totalRounds}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">⏱</span>
            <span className="text-sm font-semibold text-foreground">{seconds} sec</span>
          </div>
        </div>
        <div className="flex justify-between text-sm mb-3 text-foreground font-semibold">
          <span>Cash: {formatCurrency(cash)}</span>
          <span>Stocks: {holdings}</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-200 rounded overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-200"
            style={{ width: `${Math.max(0, Math.min(100, (seconds / 120) * 100))}%` }}
          />
        </div>
      </div>

      {/* Decision Needed Warning */}
      {seconds < 30 && (
        <div className="text-center text-xs text-red-600 font-semibold">
          Decision needed within {seconds} seconds.
        </div>
      )}
    </div>
  );
}
