const STORAGE_KEY = 'counter_value';

export function getStoredValue(): number | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed.value === 'number') {
      return parsed.value;
    }
    return null;
  } catch {
    return null;
  }
}

export function setStoredValue(value: number): boolean {
  try {
    const data = { value, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function removeStoredValue(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
