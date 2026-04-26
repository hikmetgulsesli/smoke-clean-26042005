import styles from './ResetButton.module.css';

interface ResetButtonProps {
  onReset: () => void;
}

export function ResetButton({ onReset }: ResetButtonProps) {
  return (
    <button
      className={styles.resetBtn}
      onClick={onReset}
      aria-label="Sıfırla"
      accessKey="s"
      data-testid="reset-btn"
    >
      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
        restart_alt
      </span>
      <span className={styles.btnLabel}>Sıfırla</span>
    </button>
  );
}
