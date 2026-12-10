import { ApiError, feedbackApi, notificationsApi } from "@/lib/api";
import { getSnapshot, loadOutbox, patchOp, removeOp } from "./outbox";

/** What each kind of queued change does when it is finally sent. Only low-risk actions belong here. */
const HANDLERS = {
  "feedback.request": (op) => feedbackApi.request(op.payload, op.operationId),
  "notification.read": (op) => notificationsApi.setRead(op.entityId, op.payload.unread, op.operationId),
  "notification.readAll": (op) => notificationsApi.markAllRead(op.operationId),
};

/** Problems that will go away on their own (no connection, server waking up, busy) versus real rejections. */
export function isTransient(error) {
  if (!(error instanceof ApiError)) return true;
  if (error.status === 0 || error.status >= 500 || error.status === 429 || error.status === 401) return true;
  return error.code === "IDEMPOTENCY_IN_PROGRESS";
}

const backoff = (attempt) => Math.min(60_000, 2000 * 2 ** (attempt - 1));
const isOffline = () => typeof navigator !== "undefined" && navigator.onLine === false;

let running = false;

/**
 * Sends this person's queued changes in the order they were made. A temporary failure keeps the
 * change queued (retried with backoff); a rejection by the server marks it Failed and keeps it visible
 * so it can be retried or discarded. Safe to call at any time: only one run happens at once, and the
 * Idempotency-Key makes a duplicate send (e.g. from a second tab) harmless.
 */
export async function syncOutbox({ userId, queryClient }) {
  if (running || !userId || isOffline()) return;
  running = true;
  let sentSomething = false;
  try {
    await loadOutbox();
    const queue = getSnapshot().filter((op) => op.userId === userId && op.status !== "failed");
    for (const op of queue) {
      if (op.nextAttemptAt > Date.now()) break; // keep the original order
      const handler = HANDLERS[op.type];
      if (!handler) {
        await patchOp(op.operationId, { status: "failed", lastError: "This action is no longer supported." });
        continue;
      }
      await patchOp(op.operationId, { status: "syncing" });
      try {
        await handler(op);
        await removeOp(op.operationId);
        sentSomething = true;
      } catch (error) {
        if (isTransient(error)) {
          const retryCount = op.retryCount + 1;
          await patchOp(op.operationId, {
            status: "pending",
            retryCount,
            nextAttemptAt: Date.now() + backoff(retryCount),
            lastError: error?.message ?? "",
          });
          break;
        }
        await patchOp(op.operationId, { status: "failed", lastError: error?.message || "The server rejected this change." });
      }
    }
  } finally {
    running = false;
    if (sentSomething) {
      queryClient?.invalidateQueries({ queryKey: ["workspace"] });
      queryClient?.invalidateQueries({ queryKey: ["notifications"] });
    }
  }
}

export const retryOp = (operationId) =>
  patchOp(operationId, { status: "pending", retryCount: 0, nextAttemptAt: 0, lastError: "" });
export const discardOp = (operationId) => removeOp(operationId);
