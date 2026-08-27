"use strict";

import { openDB } from "idb";
const WebStorageTableName = "entries";
/**
 * Registry to keep one IndexedDB connection per database name.
 */
class IndexedDBConnectionRegistry {
  registry = new Map();
  TableName = WebStorageTableName;
  getOrCreate(dbName) {
    if (this.registry.has(dbName)) {
      return this.registry.get(dbName);
    }
    const db = openDB(dbName, 1, {
      upgrade: db => {
        if (!db.objectStoreNames.contains(WebStorageTableName)) {
          db.createObjectStore(WebStorageTableName);
        }
      },
      blocking: () => {
        void db.then(connection => connection.close());
        if (this.registry.get(dbName) === db) {
          this.registry.delete(dbName);
        }
      },
      terminated: () => {
        if (this.registry.get(dbName) === db) {
          this.registry.delete(dbName);
        }
      }
    }).catch(err => {
      // Return the rejection to callers while allowing a later open to retry.
      if (this.registry.get(dbName) === db) {
        this.registry.delete(dbName);
      }
      throw err;
    });
    this.registry.set(dbName, db);
    return db;
  }
}
export default new IndexedDBConnectionRegistry();
//# sourceMappingURL=IndexedDBConnectionRegistry.js.map