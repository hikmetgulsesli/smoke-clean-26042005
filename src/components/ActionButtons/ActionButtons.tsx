import styles from './ActionButtons.module.css';

interface ActionButtonsProps {
  onIncrement: () => void;
  onDecrement: () => void;
}

export function ActionButtons({ onIncrement, onDecrement }: ActionButtonsProps) {
  return (
    <div className={styles.container}>
      <button
        className={styles.decreaseBtn}
        onClick={onDecrement}
        aria-label="Azalt"
        accessKey="z"
        data-testid="decrement-btn"
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          remove
        </span>
        <span className={styles.btnLabel}>Azalt</span>
      </button>
      <button
        className={styles.increaseBtn}
        onClick={onIncrement}
        aria-label="Artır"
        accessKey="a"
        data-testid="increment-btn"
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          add
        </span>
        <span className={styles.btnLabel}>Artır</span>
      </button>
    </div>
  );
}
