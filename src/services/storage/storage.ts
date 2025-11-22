export interface Storage {
  getItem: <T = unknown>(key: string) => Promise<T | null>
  setItem: <T = unknown>(key: string, value: T) => Promise<void>
  removeItem: <T = unknown>(key: string, value: T) => Promise<void>
}

export let storage: Storage

export function initializeStorage(storageImplementation: Storage): void {
  storage = storageImplementation
}
