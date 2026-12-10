import { createStore, del, get, set } from "idb-keyval";

const KEY = "query-cache";
const WRITE_DELAY_MS = 1500;
let store;
const db = () => (store ??= createStore("loyanox-cache", "keyval"));

/**
 * Saves the selected query cache to IndexedDB so a reload (or a dropped connection) can show the
 * last known data instantly. Writes are batched; only queries marked `meta: { persist: true }` are saved
 * (see QueryProvider), never tokens.
 */
export function createIdbPersister() {
  let timer = null;
  let latest = null;
  return {
    persistClient: (client) => {
      latest = client;
      if (timer) return;
      timer = setTimeout(async () => {
        timer = null;
        try {
          await set(KEY, latest, db());
        } catch {
          // Private mode / quota: the app simply works without a saved copy.
        }
      }, WRITE_DELAY_MS);
    },
    restoreClient: async () => {
      try {
        return await get(KEY, db());
      } catch {
        return undefined;
      }
    },
    removeClient: async () => {
      try {
        await del(KEY, db());
      } catch {
        // ignore
      }
    },
  };
}

/** Wipes the saved copy (called on logout and when a different account signs in). */
export async function clearPersistedCache() {
  try {
    await del(KEY, db());
  } catch {
    // ignore
  }
}
