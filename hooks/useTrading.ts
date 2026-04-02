'use client';

import { useState, useCallback } from 'react';

export interface TradingState {
  quantity: number;
  selectedAction: 'buy' | 'sell' | 'hold' | null;
  isProcessing: boolean;
  error: string | null;
}

export function useTrading() {
  const [tradingState, setTradingState] = useState<TradingState>({
    quantity: 1,
    selectedAction: null,
    isProcessing: false,
    error: null,
  });

  const setQuantity = useCallback((quantity: number) => {
    setTradingState(prev => ({
      ...prev,
      quantity: Math.max(1, quantity),
    }));
  }, []);

  const incrementQuantity = useCallback(() => {
    setTradingState(prev => ({
      ...prev,
      quantity: prev.quantity + 1,
    }));
  }, []);

  const decrementQuantity = useCallback(() => {
    setTradingState(prev => ({
      ...prev,
      quantity: Math.max(1, prev.quantity - 1),
    }));
  }, []);

  const selectAction = useCallback((action: 'buy' | 'sell' | 'hold') => {
    setTradingState(prev => ({
      ...prev,
      selectedAction: action,
      error: null,
    }));
  }, []);

  const clearAction = useCallback(() => {
    setTradingState(prev => ({
      ...prev,
      selectedAction: null,
      error: null,
    }));
  }, []);

  const setError = useCallback((error: string | null) => {
    setTradingState(prev => ({
      ...prev,
      error,
    }));
  }, []);

  const setProcessing = useCallback((processing: boolean) => {
    setTradingState(prev => ({
      ...prev,
      isProcessing: processing,
    }));
  }, []);

  const reset = useCallback(() => {
    setTradingState({
      quantity: 1,
      selectedAction: null,
      isProcessing: false,
      error: null,
    });
  }, []);

  return {
    tradingState,
    setQuantity,
    incrementQuantity,
    decrementQuantity,
    selectAction,
    clearAction,
    setError,
    setProcessing,
    reset,
  };
}
