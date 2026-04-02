'use client';

import { useEffect } from 'react';
import { MarketProvider, useMarketContext } from '@/components/dashboard/market-context';
import { PriceChart } from '@/components/dashboard/price-chart';
import { MarketNews } from '@/components/dashboard/market-news';
import { OrderPanel } from '@/components/dashboard/order-panel';
import { PortfolioSummary } from '@/components/dashboard/portfolio-summary';
import { ActionLog } from '@/components/dashboard/action-log';
import { RoundTracker } from '@/components/dashboard/round-tracker';
import { PortfolioAllocation } from '@/components/dashboard/portfolio-allocation';
import { MarketStats } from '@/components/dashboard/market-stats';

function DashboardContent() {
  const { marketData, portfolio, roundState, tradingState, portfolioHooks, marketHooks } = useMarketContext();

  const currentPrice = marketData?.currentPrice ?? 100;
  const newsHeadline = marketHooks?.newsItems?.[0]?.title ?? 'Market Update';

  const handleBuy = () => {
    tradingState.selectAction('buy');
  };

  const handleSell = () => {
    tradingState.selectAction('sell');
  };

  const handleHold = () => {
    tradingState.selectAction('hold');
  };

  const handleConfirm = () => {
    const { selectedAction, quantity } = tradingState.tradingState;

    if (!selectedAction || !portfolio) return;

    let result;
    if (selectedAction === 'buy') {
      result = portfolioHooks.buy('Stock A', quantity, currentPrice, roundState.currentRound);
    } else if (selectedAction === 'sell') {
      result = portfolioHooks.sell('Stock A', quantity, currentPrice, roundState.currentRound);
    } else {
      result = portfolioHooks.hold('Stock A', currentPrice, roundState.currentRound);
    }

    if (result.success) {
      tradingState.reset();
    } else if (result.error) {
      tradingState.setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Stock Market Dashboard</h1>
              <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded">
                LIVE
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              Round {roundState.currentRound}/{roundState.totalRounds}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="mb-8">
          <MarketStats
            marketData={marketData}
            portfolio={portfolio}
            currentPrice={currentPrice}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Charts and News */}
          <div className="md:col-span-2 space-y-6">
            {/* Price Chart */}
            <PriceChart
              marketData={marketData}
              currentPrice={currentPrice}
              newsHeadline={newsHeadline}
            />

            {/* News Section */}
            <MarketNews newsItems={marketHooks?.newsItems ?? []} />
          </div>

          {/* Right Column - Order Panel and Portfolio */}
          <div className="space-y-6">
            {/* Order Panel */}
            <OrderPanel
              currentPrice={currentPrice}
              cash={portfolio?.cash ?? 0}
              holdings={portfolio?.positions[0]?.quantity ?? 0}
              quantity={tradingState.tradingState.quantity}
              selectedAction={tradingState.tradingState.selectedAction}
              timeRemaining={roundState.timeRemaining}
              round={roundState.currentRound}
              totalRounds={roundState.totalRounds}
              onBuy={handleBuy}
              onSell={handleSell}
              onHold={handleHold}
              onConfirm={handleConfirm}
              onQuantityChange={tradingState.setQuantity}
              onIncrement={tradingState.incrementQuantity}
              onDecrement={tradingState.decrementQuantity}
              isLoading={tradingState.tradingState.isProcessing}
            />

            {/* Round Tracker */}
            <RoundTracker
              round={roundState.currentRound}
              totalRounds={roundState.totalRounds}
              timeRemaining={roundState.timeRemaining}
            />

            {/* Portfolio Summary */}
            <PortfolioSummary
              portfolio={portfolio}
              initialValue={17615}
            />

            {/* Portfolio Allocation */}
            <PortfolioAllocation portfolio={portfolio} />
          </div>
        </div>

        {/* Bottom Row - Action Log */}
        <div className="mt-6">
          <ActionLog transactions={portfolio?.transactions ?? []} />
        </div>
      </main>
    </div>
  );
}

export default function Dashboard() {
  return (
    <MarketProvider>
      <DashboardContent />
    </MarketProvider>
  );
}
