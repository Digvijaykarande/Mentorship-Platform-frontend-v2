import { createStore, del, entries, set } from "idb-keyval";

/**
 * The offline outbox: changes the person made while the server could not be reached.
 * Each operation is saved on this device first, shown as "waiting to sync", and sent later by syncManager.
 *
 *   operationId  unique id; also sent as the Idempotency-Key so a retry never runs twice
 *   userId       whose change it is; operations only ever sync under the same account
 *   status       pending | syncing | failed
 */
let store;
const db = () => (store ??= createStore("loyanox-outbox", "ops"));

const EMPTY = [];
let snapshot = EMPTY;
const listeners = new Set();
// Browser only: creating a channel during server rendering would keep the Node process alive.
const channel =
  typeof window !== "undefined" && typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("loyanox-outbox") : null;

const emit = () => listeners.forEach((listener) => listener());

const newId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `op-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

export async function loadOutbox() {
  try {
    const rows = await entries(db());
    snapshot = rows.map(([, value]) => value).sort((a, b) => a.createdAt - b.createdAt);
  } catch {
    snapshot = EMPTY;
  }
  emit();
  return snapshot;
}

const changed = async () => {
  await loadOutbox();
  channel?.postMessage("changed");
};

channel?.addEventListener("message", () => loadOutbox());

export async function enqueue({ userId, type, entityId = null, payload = {} }) {
  const op = {
    operationId: newId(),
    userId,
    type,
    entityId,
    payload,
    createdAt: Date.now(),
    retryCount: 0,
    status: "pending",
    nextAttemptAt: 0,
    lastError: "",
  };
  await set(op.operationId, op, db());
  await changed();
  return op;
}

export async function patchOp(operationId, patch) {
  const current = snapshot.find((op) => op.operationId === operationId);
  if (!current) return;
  await set(operationId, { ...current, ...patch }, db());
  await changed();
}

export async function removeOp(operationId) {
  await del(operationId, db());
  await changed();
}

export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const getSnapshot = () => snapshot;
export const getServerSnapshot = () => EMPTY;
