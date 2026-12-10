import { apiClient, idempotencyHeaders } from "./client";

export const notificationsApi = {
  list: () => apiClient("/notifications"),
  /** Sets read/unread explicitly, so a retried request cannot flip it back. */
  setRead: (id, unread, key) =>
    apiClient(`/notifications/${id}/read`, { method: "PATCH", body: { unread }, headers: idempotencyHeaders(key) }),
  toggleRead: (id) => apiClient(`/notifications/${id}/toggle-read`, { method: "PATCH" }),
  markAllRead: (key) =>
    apiClient("/notifications/mark-all-read", { method: "POST", headers: idempotencyHeaders(key) }),
  remove: (id) => apiClient(`/notifications/${id}`, { method: "DELETE" }),
  clearAll: () => apiClient("/notifications/clear-all", { method: "DELETE" }),
};
