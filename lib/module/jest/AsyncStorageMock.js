"use strict";

class AsyncStorageMemoryImpl {
  store = new Map();
  getItem = async key => {
    return this.store.get(key) ?? null;
  };
  setItem = async (key, value) => {
    this.store.set(key, value);
  };
  removeItem = async key => {
    this.store.delete(key);
  };
  getMany = async keys => {
    return Object.fromEntries(keys.map(key => [key, this.store.get(key) ?? null]));
  };
  setMany = async entries => {
    for (const [key, value] of Object.entries(entries)) {
      this.store.set(key, value);
    }
  };
  removeMany = async keys => {
    for (const key of keys) {
      this.store.delete(key);
    }
  };
  getAllKeys = async () => {
    return Array.from(this.store.keys());
  };
  clear = async () => {
    this.store.clear();
  };
}
const inMemoryDbRegistry = new Map();
export function createAsyncStorage(databaseName) {
  if (!inMemoryDbRegistry.has(databaseName)) {
    inMemoryDbRegistry.set(databaseName, new AsyncStorageMemoryImpl());
  }
  return inMemoryDbRegistry.get(databaseName);
}
export function clearAllMockStorages() {
  for (const storage of inMemoryDbRegistry.values()) {
    void storage.clear();
  }
  inMemoryDbRegistry.clear();
  inMemoryDbRegistry.set("legacy", legacyStorage);
}
const legacyStorage = createAsyncStorage("legacy");
export default legacyStorage;
//# sourceMappingURL=AsyncStorageMock.js.map