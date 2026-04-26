import { useState, useEffect, useCallback } from 'react';
import { getStoredValue, setStoredValue, removeStoredValue } from '../utils/storage';
import type { CounterState } from '../types/counter';

export interface UseCounterReturn extends CounterState {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export function useCounter(): UseCounterReturn {
  const [state, setState] = useState<CounterState>({
    value: 0,
    isHydrated: false,
    storageError: false,
  });

  useEffect(() => {
    const stored = getStoredValue();
    setState({
      value: stored ?? 0,
      isHydrated: true,
      storageError: false,
    });
  }, []);

  useEffect(() => {
    if (!state.isHydrated) return;
    const ok = setStoredValue(state.value);
    if (!ok) {
      setState((prev) => ({ ...prev, storageError: true }));
    }
  }, [state.value, state.isHydrated]);

  const increment = useCallback(() => {
    setState((prev) => ({ ...prev, value: prev.value + 1, storageError: false }));
  }, []);

  const decrement = useCallback(() => {
    setState((prev) => ({ ...prev, value: prev.value - 1, storageError: false }));
  }, []);

  const reset = useCallback(() => {
    removeStoredValue();
    setState((prev) => ({ ...prev, value: 0, storageError: false }));
  }, []);

  return {
    ...state,
    increment,
    decrement,
    reset,
  };
}
