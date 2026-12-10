"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ensureBackendReady, getBackendState, subscribeBackend } from "./warmup";

/** "unknown" | "waking" | "ready" | "unreachable". Also makes sure the wake-up has started. */
export function useBackendStatus() {
  const status = useSyncExternalStore(subscribeBackend, getBackendState, () => "unknown");
  useEffect(() => {
    ensureBackendReady();
  }, []);
  return status;
}
