export interface IStorageService {
  setItem(key: string, value: unknown): void

  getItem<T>(key: string): T | null
  removeItem(key: string): void
}

export class StorageService implements IStorageService {
  setItem(key: string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value))
  }

  getItem<T>(key: string): T | null {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  }

  removeItem(key: string) {
    localStorage.removeItem(key)
  }
}
