import { useCounter } from './hooks/useCounter';
import { AnaSayfaSayac } from './screens/AnaSayfaSayac';
import { BaslangicDurumuBos } from './screens/BaslangicDurumuBos';
import { HataDurumuSessizFallback } from './screens/HataDurumuSessizFallback';

export default function App() {
  const { value, isHydrated, storageError, increment, decrement, reset } = useCounter();

  // Expose state for testing
  if (typeof window !== 'undefined') {
    (window as Window & { app?: Record<string, unknown> }).app = {
      value,
      isHydrated,
      storageError,
      increment,
      decrement,
      reset,
    };
  }

  let screen: React.ReactNode;

  if (storageError) {
    screen = (
      <HataDurumuSessizFallback
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
    );
  } else if (!isHydrated) {
    screen = (
      <BaslangicDurumuBos
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
    );
  } else {
    screen = (
      <AnaSayfaSayac
        value={value}
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
    );
  }

  return (
    <div data-setfarm-root="us-001" className="min-h-screen bg-slate-950 text-on-surface">
      {screen}
    </div>
  );
}
