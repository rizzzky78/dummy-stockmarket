'use client';

import { useState } from 'react';
import { NewsItem } from '@/app/types/market';
import { Button } from '@/components/ui/button';

interface MarketNewsProps {
  newsItems: NewsItem[];
}

type NewsCategory = 'all' | 'earnings' | 'market' | 'corporate' | 'economic';

export function MarketNews({ newsItems }: MarketNewsProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('all');

  const filteredNews = selectedCategory === 'all'
    ? newsItems
    : newsItems.filter(item => item.category === selectedCategory);

  const formatTime = (timestamp: number): string => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (minutes === 0) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-4">Action Log</h3>

      {/* Category Filter */}
      <div className="flex gap-2 mb-4 pb-4 border-b">
        {(['all', 'earnings', 'market', 'corporate', 'economic'] as NewsCategory[]).map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="text-xs font-semibold capitalize"
          >
            {category === 'all' ? 'All' : category}
          </Button>
        ))}
      </div>

      {/* News List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredNews.length > 0 ? (
          filteredNews.map(item => (
            <div key={item.id} className="flex items-start justify-between py-3 border-b last:border-b-0">
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-foreground mb-1">{item.title}</h4>
                <div className="flex gap-2 text-xs text-muted-foreground">
                  <span>Round {item.round}</span>
                  <span>•</span>
                  <span>{formatTime(item.timestamp)}</span>
                </div>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-semibold capitalize whitespace-nowrap ml-2
                ${item.category === 'earnings' ? 'bg-blue-100 text-blue-800' : ''}
                ${item.category === 'market' ? 'bg-green-100 text-green-800' : ''}
                ${item.category === 'corporate' ? 'bg-purple-100 text-purple-800' : ''}
                ${item.category === 'economic' ? 'bg-orange-100 text-orange-800' : ''}
              `}>
                {item.category}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No news available
          </div>
        )}
      </div>
    </div>
  );
}
