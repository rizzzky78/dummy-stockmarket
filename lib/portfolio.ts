import { Portfolio, StockPosition, Transaction, PortfolioMetrics } from '@/app/types/portfolio';

const INITIAL_CASH = 12500;
const INITIAL_HOLDINGS = 50;
const INITIAL_PRICE = 100;

export function createInitialPortfolio(): Portfolio {
  return {
    cash: INITIAL_CASH,
    positions: [
      {
        symbol: 'Stock A',
        quantity: INITIAL_HOLDINGS,
        averagePrice: INITIAL_PRICE,
        currentPrice: INITIAL_PRICE,
      },
    ],
    transactions: [],
    totalValue: INITIAL_CASH + INITIAL_HOLDINGS * INITIAL_PRICE,
    lastUpdate: Date.now(),
  };
}

export function executeTransaction(
  portfolio: Portfolio,
  symbol: string,
  type: 'buy' | 'sell' | 'hold',
  quantity: number,
  price: number,
  round: number
): { success: boolean; portfolio?: Portfolio; error?: string } {
  const newPortfolio = JSON.parse(JSON.stringify(portfolio)) as Portfolio;

  if (type === 'hold') {
    // Record hold action in transactions
    const transaction: Transaction = {
      id: `tx-${Date.now()}-${Math.random()}`,
      symbol,
      type: 'hold',
      quantity: 0,
      price,
      timestamp: Date.now(),
      round,
    };
    newPortfolio.transactions.unshift(transaction);
    newPortfolio.lastUpdate = Date.now();
    return { success: true, portfolio: newPortfolio };
  }

  if (type === 'buy') {
    const totalCost = quantity * price;
    if (newPortfolio.cash < totalCost) {
      return { success: false, error: 'Insufficient cash' };
    }

    newPortfolio.cash -= totalCost;

    let position = newPortfolio.positions.find(p => p.symbol === symbol);
    if (!position) {
      position = {
        symbol,
        quantity: 0,
        averagePrice: price,
        currentPrice: price,
      };
      newPortfolio.positions.push(position);
    }

    const oldValue = position.quantity * position.averagePrice;
    position.quantity += quantity;
    position.averagePrice = (oldValue + totalCost) / position.quantity;
    position.currentPrice = price;

    const transaction: Transaction = {
      id: `tx-${Date.now()}-${Math.random()}`,
      symbol,
      type: 'buy',
      quantity,
      price,
      timestamp: Date.now(),
      round,
    };
    newPortfolio.transactions.unshift(transaction);
  } else if (type === 'sell') {
    const position = newPortfolio.positions.find(p => p.symbol === symbol);
    if (!position || position.quantity < quantity) {
      return { success: false, error: 'Insufficient holdings' };
    }

    const proceeds = quantity * price;
    newPortfolio.cash += proceeds;
    position.quantity -= quantity;
    position.currentPrice = price;

    if (position.quantity === 0) {
      newPortfolio.positions = newPortfolio.positions.filter(p => p.symbol !== symbol);
    }

    const transaction: Transaction = {
      id: `tx-${Date.now()}-${Math.random()}`,
      symbol,
      type: 'sell',
      quantity,
      price,
      timestamp: Date.now(),
      round,
    };
    newPortfolio.transactions.unshift(transaction);
  }

  newPortfolio.totalValue = calculateTotalValue(newPortfolio);
  newPortfolio.lastUpdate = Date.now();

  return { success: true, portfolio: newPortfolio };
}

export function calculateTotalValue(portfolio: Portfolio): number {
  const stockValue = portfolio.positions.reduce(
    (sum, position) => sum + position.quantity * position.currentPrice,
    0
  );
  return portfolio.cash + stockValue;
}

export function updatePrices(portfolio: Portfolio, prices: Map<string, number>): Portfolio {
  const newPortfolio = JSON.parse(JSON.stringify(portfolio)) as Portfolio;

  newPortfolio.positions.forEach(position => {
    const newPrice = prices.get(position.symbol);
    if (newPrice !== undefined) {
      position.currentPrice = newPrice;
    }
  });

  newPortfolio.totalValue = calculateTotalValue(newPortfolio);
  newPortfolio.lastUpdate = Date.now();

  return newPortfolio;
}

export function getPortfolioMetrics(portfolio: Portfolio, initialValue: number = 17615): PortfolioMetrics {
  const stockValue = portfolio.positions.reduce(
    (sum, position) => sum + position.quantity * position.currentPrice,
    0
  );
  const totalValue = portfolio.cash + stockValue;
  const percentGain = ((totalValue - initialValue) / initialValue) * 100;

  return {
    totalValue: parseFloat(totalValue.toFixed(2)),
    cashRemaining: parseFloat(portfolio.cash.toFixed(2)),
    stockValue: parseFloat(stockValue.toFixed(2)),
    percentGain: parseFloat(percentGain.toFixed(2)),
    dayGain: parseFloat((totalValue - initialValue).toFixed(2)),
  };
}

export function getRecentTransactions(portfolio: Portfolio, limit: number = 5): Transaction[] {
  return portfolio.transactions.slice(0, limit);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}
