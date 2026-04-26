import { describe, it, expect, beforeEach } from 'vitest';
import { getStoredValue, setStoredValue, removeStoredValue } from './storage';

describe('storage utils', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns null when key is missing', () => {
    expect(getStoredValue()).toBeNull();
  });

  it('returns stored value', () => {
    setStoredValue(5);
    expect(getStoredValue()).toBe(5);
  });

  it('returns null on corrupted JSON', () => {
    localStorage.setItem('counter_value', 'not-json');
    expect(getStoredValue()).toBeNull();
  });

  it('removeStoredValue deletes the key', () => {
    setStoredValue(10);
    removeStoredValue();
    expect(getStoredValue()).toBeNull();
  });
});
