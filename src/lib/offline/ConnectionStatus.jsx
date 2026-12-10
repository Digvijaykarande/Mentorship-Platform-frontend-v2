"use client";

import { useState } from "react";
import { AlertCircle, Loader2, RefreshCw, WifiOff, X } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useOnline, useOutbox } from "./hooks";
import { discardOp, retryOp } from "./syncManager";

const LABELS = {
  "feedback.request": "Feedback request",
  "notification.read": "Mark notification as read",
  "notification.readAll": "Mark all notifications as read",
};

/**
 * A small pill in the corner that only appears when something needs attention: you are offline,
 * changes are waiting to sync, or a change was rejected. Failed changes stay listed until retried or discarded.
 */
export default function ConnectionStatus({ onSyncNow }) {
  const { user, status } = useAuth();
  const online = useOnline();
  const ops = useOutbox();
  const [open, setOpen] = useState(false);

  const userId = user?.id ?? user?._id;
  const mine = ops.filter((op) => op.userId === userId);
  const failed = mine.filter((op) => op.status === "failed");
  const waiting = mine.filter((op) => op.status !== "failed");
  const syncing = waiting.some((op) => op.status === "syncing");
  const showingSavedData = !online || status === "offline";

  if (!showingSavedData && !waiting.length && !failed.length) return null;

  let tone = "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900";
  let Icon = WifiOff;
  let text = "You're offline. Showing saved data.";
  if (failed.length) {
    tone = "bg-rose-600 text-white";
    Icon = AlertCircle;
    text = `${failed.length} change${failed.length > 1 ? "s" : ""} could not be saved`;
  } else if (showingSavedData && waiting.length) {
    text = `Offline. ${waiting.length} change${waiting.length > 1 ? "s" : ""} will sync when you're back online`;
  } else if (waiting.length) {
    tone = "bg-amber-500 text-white";
    Icon = syncing ? Loader2 : RefreshCw;
    text = syncing ? "Syncing your changes..." : `${waiting.length} change${waiting.length > 1 ? "s" : ""} waiting to sync`;
  }

  return (
    <div className="fixed bottom-4 left-4 z-[60] max-w-[calc(100vw-2rem)]" role="status" aria-live="polite">
      {open && mine.length > 0 && (
        <div className="mb-2 w-80 max-w-full space-y-2 rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-xl dark:border-slate-800 dark:bg-slate-900">
          {mine.map((op) => (
            <div key={op.operationId} className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-slate-800 dark:text-slate-100">{LABELS[op.type] ?? op.type}</p>
                <p className="text-slate-500 dark:text-slate-400">
                  {op.status === "failed" ? op.lastError || "Rejected by the server" : op.status === "syncing" ? "Syncing..." : "Waiting to sync"}
                </p>
              </div>
              {op.status === "failed" && (
                <div className="flex shrink-0 gap-1">
                  <button type="button" onClick={() => retryOp(op.operationId).then(onSyncNow)} className="rounded-md px-2 py-1 font-semibold text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-slate-800">
                    Retry
                  </button>
                  <button type="button" onClick={() => discardOp(op.operationId)} aria-label="Discard change" className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => (mine.length ? setOpen((v) => !v) : undefined)}
        className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold shadow-lg ${tone}`}
      >
        <Icon className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
        {text}
      </button>
    </div>
  );
}
