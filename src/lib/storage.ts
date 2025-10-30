const STORAGE_VERSION = 1;
const STORAGE_KEY_PREFIX = 'breadbox_';

interface StorageValue<T> {
  version: number;
  data: T;
}

export function saveToStorage<T>(key: string, data: T): void {
  try {
    const value: StorageValue<T> = {
      version: STORAGE_VERSION,
      data,
    };
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${key}`, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to storage:', error);
  }
}

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(`${STORAGE_KEY_PREFIX}${key}`);
    if (!item) return defaultValue;

    const parsed: StorageValue<T> = JSON.parse(item);

    if (parsed.version !== STORAGE_VERSION) {
      console.warn('Storage version mismatch, using default value');
      return defaultValue;
    }

    return parsed.data;
  } catch (error) {
    console.error('Failed to load from storage:', error);
    return defaultValue;
  }
}

export function removeFromStorage(key: string): void {
  try {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${key}`);
  } catch (error) {
    console.error('Failed to remove from storage:', error);
  }
}

export function clearAllStorage(): void {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(STORAGE_KEY_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  } catch (error) {
    console.error('Failed to clear storage:', error);
  }
}
