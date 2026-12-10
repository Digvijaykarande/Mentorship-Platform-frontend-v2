"use client";

import { useCallback, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth/AuthProvider";
import ConnectionStatus from "./ConnectionStatus";
import { useOutbox } from "./hooks";
import { loadOutbox } from "./outbox";
import { syncOutbox } from "./syncManager";

const RETRY_MS = 15_000;

/** Loads the outbox, sends queued changes when the session is verified and the connection is back, and shows the status pill. */
export default function OfflineManager() {
  const { user, status } = useAuth();
  const queryClient = useQueryClient();
  const ops = useOutbox();
  const userId = user?.id ?? user?._id;
  const verified = status === "authenticated";
  const hasWork = ops.some((op) => op.userId === userId && op.status !== "failed");

  const run = useCallback(() => {
    if (verified) syncOutbox({ userId, queryClient });
  }, [verified, userId, queryClient]);

  useEffect(() => {
    loadOutbox();
  }, []);

  useEffect(() => {
    run();
  }, [run]);

  useEffect(() => {
    window.addEventListener("online", run);
    return () => window.removeEventListener("online", run);
  }, [run]);

  useEffect(() => {
    if (!verified || !hasWork) return undefined;
    const timer = setInterval(run, RETRY_MS);
    return () => clearInterval(timer);
  }, [verified, hasWork, run]);

  return <ConnectionStatus onSyncNow={run} />;
}
