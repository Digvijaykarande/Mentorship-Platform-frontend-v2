"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, Award, BellRing, CheckCircle2, FolderKanban, MessageSquare, Upload, UserCheck } from "lucide-react";
import { ApiError, notificationsApi } from "@/lib/api";
import { enqueue } from "@/lib/offline/outbox";
import { useAuth } from "@/lib/auth/AuthProvider";
import { toUiNotification } from "@/lib/workspace/adapters";

const POLL_MS = 45_000;

/** Icon per notification type; anything unknown gets the bell. */
const ICONS = {
  "task-assigned": FolderKanban,
  "project-assigned": FolderKanban,
  "step-approved": CheckCircle2,
  "step-completed": Upload,
  "changes-requested": AlertCircle,
  "revision-requested": AlertCircle,
  "submission-approved": Award,
  "submission-received": Upload,
  "submission-revised": Upload,
  "feedback-received": MessageSquare,
  "feedback-requested": MessageSquare,
  "review-requested": UserCheck,
  "meeting-requested": UserCheck,
  "account-approved": UserCheck,
};

const NotificationsContext = createContext(null);
const EMPTY = [];
const networkDown = (error) => error instanceof ApiError && error.status === 0;

export function NotificationsProvider({ children }) {
  const { user, status } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id ?? user?._id;
  const verified = status === "authenticated";
  const queryKey = useMemo(() => ["notifications", userId ?? null], [userId]);

  // Notifications are non-critical: a failed refresh keeps what is already on screen.
  const { data: items = EMPTY } = useQuery({
    queryKey,
    enabled: Boolean(userId) && verified,
    queryFn: async () => (await notificationsApi.list()).map(toUiNotification),
    staleTime: 20_000,
    refetchInterval: POLL_MS,
    refetchIntervalInBackground: false,
    meta: { persist: true },
  });

  const load = useCallback(() => queryClient.refetchQueries({ queryKey }), [queryClient, queryKey]);

  /**
   * Update the screen first, tell the server, and put things back if the server says no.
   * With `queued`, a lost connection keeps the change and sends it later instead of undoing it.
   */
  const optimistic = useCallback(
    async (apply, request, queued) => {
      const previous = queryClient.getQueryData(queryKey) ?? EMPTY;
      queryClient.setQueryData(queryKey, apply(previous));
      const queue = () => enqueue({ userId, ...queued });
      if (queued && (!verified || (typeof navigator !== "undefined" && navigator.onLine === false))) {
        await queue();
        return;
      }
      try {
        await request();
      } catch (error) {
        if (queued && networkDown(error)) await queue();
        else queryClient.setQueryData(queryKey, previous);
      }
    },
    [queryClient, queryKey, userId, verified],
  );

  const toggleRead = useCallback(
    (id) => {
      const current = (queryClient.getQueryData(queryKey) ?? EMPTY).find((n) => n.id === id);
      if (!current) return Promise.resolve();
      const unread = !current.unread;
      return optimistic(
        (list) => list.map((n) => (n.id === id ? { ...n, unread } : n)),
        () => notificationsApi.setRead(id, unread),
        { type: "notification.read", entityId: id, payload: { unread } },
      );
    },
    [optimistic, queryClient, queryKey],
  );
  const deleteNotification = useCallback(
    (id) => optimistic((list) => list.filter((n) => n.id !== id), () => notificationsApi.remove(id)),
    [optimistic],
  );
  const markAllRead = useCallback(
    () =>
      optimistic(
        (list) => list.map((n) => ({ ...n, unread: false })),
        () => notificationsApi.markAllRead(),
        { type: "notification.readAll", payload: {} },
      ),
    [optimistic],
  );
  const clearAll = useCallback(() => optimistic(() => [], () => notificationsApi.clearAll()), [optimistic]);

  const notifications = useMemo(() => items.map((n) => ({ ...n, icon: ICONS[n.type] ?? BellRing })), [items]);

  const value = useMemo(
    () => ({
      notifications,
      unreadCount: notifications.filter((n) => n.unread).length,
      toggleRead,
      deleteNotification,
      markAllRead,
      clearAll,
      refresh: load,
    }),
    [notifications, toggleRead, deleteNotification, markAllRead, clearAll, load],
  );

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error("useNotifications must be used inside NotificationsProvider");
  return ctx;
}
