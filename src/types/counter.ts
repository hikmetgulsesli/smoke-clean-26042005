export interface CounterState {
  value: number;
  isHydrated: boolean;
  storageError: boolean;
}

export interface CounterStorageData {
  value: number;
  updatedAt: string;
}
