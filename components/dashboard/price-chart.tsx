'use client';

import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Button } from '@/components/ui/button';
import { MarketData } from '@/app/types/market';

interface PriceChartProps {
  marketData: MarketData | null;
  currentPrice: number;
  newsHeadline: string;
}

type TimeRange = '1D' | '5D' | '1M' | '3M' | '1Y';

export function PriceChart({ marketData, currentPrice, newsHeadline }: PriceChartProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>('1D');

  const chartData = useMemo(() => {
    if (!marketData?.priceHistory) return [];

    return marketData.priceHistory.map((point, index) => ({
      index: index,
      price: point.price,
      round: point.round,
    }));
  }, [marketData]);

  const maxPrice = useMemo(() => {
    if (chartData.length === 0) return currentPrice;
    return Math.max(...chartData.map(d => d.price));
  }, [chartData, currentPrice]);

  const minPrice = useMemo(() => {
    if (chartData.length === 0) return currentPrice;
    return Math.min(...chartData.map(d => d.price));
  }, [chartData, currentPrice]);

  const yDomain = [Math.floor(minPrice - 2), Math.ceil(maxPrice + 2)];

  return (
    <div className="bg-card border border-border rounded-lg p-6 fade-in">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-muted-foreground mb-1">Price Chart</h3>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary transition-all duration-300">${currentPrice.toFixed(2)}</span>
              <span className={`text-lg font-bold transition-all duration-300 ${
                marketData?.percentChange ?? 0 >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {marketData?.percentChange ?? 0 >= 0 ? '▲' : '▼'} {Math.abs(marketData?.percentChange ?? 0).toFixed(2)}%
              </span>
            </div>
          </div>
          <div className="text-right max-w-xs">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Market News</h4>
            <p className="text-sm font-semibold text-foreground leading-tight text-balance">
              "{newsHeadline}"
            </p>
          </div>
        </div>

        {/* Time Range Buttons */}
        <div className="flex gap-2 border-t pt-4">
          {(['1D', '5D', '1M', '3M', '1Y'] as TimeRange[]).map(range => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeRange(range)}
              className="text-xs font-semibold"
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-64">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#55c977" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#55c977" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
              <XAxis
                dataKey="round"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#999' }}
              />
              <YAxis
                domain={yDomain}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#999' }}
                width={40}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  padding: '8px',
                }}
                formatter={(value) => `$${(value as number).toFixed(2)}`}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#55c977"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPrice)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            Loading chart...
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t text-xs text-muted-foreground text-right">
        Round {Math.floor(Math.random() * 10 + 1)}/20
      </div>
    </div>
  );
}
