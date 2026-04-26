import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

declare global {
  interface Window {
    app?: Record<string, unknown>;
  }
}

describe('Sayaç Uygulaması', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('başlangıçta 0 değerini gösterir', () => {
    render(<App />);
    expect(screen.getByTestId('counter-display')).toHaveTextContent('0');
  });

  it('Artır butonuna tıklayınca değeri 1 arttırır', async () => {
    render(<App />);
    const btn = screen.getByTestId('increment-btn');
    fireEvent.click(btn);
    await waitFor(() => {
      expect(screen.getByTestId('counter-display')).toHaveTextContent('1');
    });
  });

  it('Azalt butonuna tıklayınca değeri 1 azaltır', async () => {
    render(<App />);
    const inc = screen.getByTestId('increment-btn');
    const dec = screen.getByTestId('decrement-btn');
    fireEvent.click(inc);
    fireEvent.click(inc);
    fireEvent.click(dec);
    await waitFor(() => {
      expect(screen.getByTestId('counter-display')).toHaveTextContent('1');
    });
  });

  it('Sıfırla butonuna tıklayınca değeri 0 yapar', async () => {
    render(<App />);
    const inc = screen.getByTestId('increment-btn');
    const reset = screen.getByTestId('reset-btn');
    fireEvent.click(inc);
    fireEvent.click(inc);
    fireEvent.click(inc);
    await waitFor(() => {
      expect(screen.getByTestId('counter-display')).toHaveTextContent('3');
    });
    fireEvent.click(reset);
    await waitFor(() => {
      expect(screen.getByTestId('counter-display')).toHaveTextContent('0');
    });
  });

  it('localStorage\'dan önceki değeri yükler', async () => {
    localStorage.setItem('counter_value', JSON.stringify({ value: 42, updatedAt: new Date().toISOString() }));
    render(<App />);
    await waitFor(() => {
      expect(screen.getByTestId('counter-display')).toHaveTextContent('42');
    });
  });

  it('negatif değerleri destekler', async () => {
    render(<App />);
    const dec = screen.getByTestId('decrement-btn');
    fireEvent.click(dec);
    fireEvent.click(dec);
    await waitFor(() => {
      expect(screen.getByTestId('counter-display')).toHaveTextContent('-2');
    });
  });

  it('window.app üzerinden state erişilebilir', async () => {
    render(<App />);
    await waitFor(() => {
      expect(window.app).toBeDefined();
      expect(window.app!.value).toBe(0);
      expect(typeof window.app!.increment).toBe('function');
    });
  });
});
