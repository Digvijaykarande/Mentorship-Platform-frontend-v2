import { apiRequest } from "./client";

export const workspaceApi = {
  /** Everything the dashboard shows, in one request. Resolves to { data, failed } (failed = sections the server could not load). */
  async get() {
    const { data, meta } = await apiRequest("/workspace");
    return { data: data ?? {}, failed: meta?.failed ?? [] };
  },
};
