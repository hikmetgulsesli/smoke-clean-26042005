import styles from './CounterDisplay.module.css';

interface CounterDisplayProps {
  value: number;
  label?: string;
}

export function CounterDisplay({ value, label = 'Güncel Değer' }: CounterDisplayProps) {
  const formatted = new Intl.NumberFormat('tr-TR').format(value);

  return (
    <div className={styles.container}>
      <span className={styles.label}>{label}</span>
      <div
        className={styles.value}
        aria-live="polite"
        aria-atomic="true"
        data-testid="counter-display"
      >
        {formatted}
      </div>
    </div>
  );
}
