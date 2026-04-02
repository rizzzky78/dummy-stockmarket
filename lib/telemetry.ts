export interface TelemetryEvent {
  id: string;
  type: 'trade' | 'filter' | 'view_change' | 'time_range_selected' | 'news_viewed';
  timestamp: number;
  data: Record<string, any>;
}

class TelemetryCollector {
  private events: TelemetryEvent[] = [];
  private eventIdCounter = 0;

  recordEvent(
    type: TelemetryEvent['type'],
    data: Record<string, any>
  ): TelemetryEvent {
    const event: TelemetryEvent = {
      id: `event-${this.eventIdCounter++}`,
      type,
      timestamp: Date.now(),
      data,
    };

    this.events.push(event);
    
    // Keep only last 100 events
    if (this.events.length > 100) {
      this.events.shift();
    }

    return event;
  }

  recordTrade(
    action: 'buy' | 'sell' | 'hold',
    symbol: string,
    quantity: number,
    price: number,
    round: number
  ) {
    return this.recordEvent('trade', {
      action,
      symbol,
      quantity,
      price,
      round,
    });
  }

  recordFilterChange(category: string) {
    return this.recordEvent('filter', {
      category,
    });
  }

  recordViewChange(view: string) {
    return this.recordEvent('view_change', {
      view,
    });
  }

  recordTimeRangeSelect(range: string) {
    return this.recordEvent('time_range_selected', {
      range,
    });
  }

  recordNewsView(newsId: string, category: string) {
    return this.recordEvent('news_viewed', {
      newsId,
      category,
    });
  }

  getEvents(limit?: number): TelemetryEvent[] {
    if (!limit) return [...this.events];
    return this.events.slice(-limit);
  }

  getEventsByType(type: TelemetryEvent['type']): TelemetryEvent[] {
    return this.events.filter(e => e.type === type);
  }

  getTelemetrySummary() {
    return {
      totalEvents: this.events.length,
      trades: this.getEventsByType('trade').length,
      filters: this.getEventsByType('filter').length,
      viewChanges: this.getEventsByType('view_change').length,
      timeRanges: this.getEventsByType('time_range_selected').length,
      newsViewed: this.getEventsByType('news_viewed').length,
      recentEvents: this.getEvents(5),
    };
  }

  exportData() {
    return {
      events: this.events,
      summary: this.getTelemetrySummary(),
      exportedAt: new Date().toISOString(),
    };
  }

  clear() {
    this.events = [];
    this.eventIdCounter = 0;
  }
}

// Singleton instance
let collectorInstance: TelemetryCollector | null = null;

export function getTelemetryCollector(): TelemetryCollector {
  if (!collectorInstance) {
    collectorInstance = new TelemetryCollector();
  }
  return collectorInstance;
}

export function recordTelemetry(
  type: TelemetryEvent['type'],
  data: Record<string, any>
) {
  return getTelemetryCollector().recordEvent(type, data);
}

export function getTelemetrySummary() {
  return getTelemetryCollector().getTelemetrySummary();
}

export function exportTelemetryData() {
  return getTelemetryCollector().exportData();
}
