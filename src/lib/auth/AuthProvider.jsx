"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ApiError, authApi, authStorage, getRefreshFailure, refreshSession, setAuthLostHandler } from "@/lib/api";
import { clearPersistedCache } from "@/lib/query/persister";
import { clearSessionHint, readSessionHint, writeSessionHint } from "./sessionHint";

const AuthContext = createContext(null);

/** Where each role lands after signing in. */
export const HOME_BY_ROLE = { admin: "/admin", mentor: "/mentor", intern: "/dashboard" };
export const homeFor = (user) => HOME_BY_ROLE[user?.role] ?? "/dashboard";

const isPendingMentor = (user) => user?.role === "mentor" && !user.isApproved;
const PENDING_MESSAGE = "Your mentor account is waiting for admin approval. You will be able to sign in once it is approved.";
const idOf = (user) => user?.id ?? user?._id;
const browserOffline = () => typeof navigator !== "undefined" && navigator.onLine === false;
const OFFLINE_RETRY_MS = 30_000;

/**
 * status:
 *   loading        first moment, nothing known yet
 *   restoring      a saved profile is shown while the real session is confirmed in the background
 *   offline        the server cannot be reached; the saved profile and saved data are shown read-only
 *   authenticated  confirmed session with a fresh access token
 *   anonymous      signed out
 */
export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const userRef = useRef(null);
  userRef.current = user;

  /** Forget this device's copy of the previous person's data. */
  const wipeLocalData = useCallback(() => {
    clearSessionHint();
    queryClient.clear();
    clearPersistedCache();
  }, [queryClient]);

  const clear = useCallback(() => {
    authStorage.removeToken();
    wipeLocalData();
    setUser(null);
    setStatus("anonymous");
  }, [wipeLocalData]);

  const restore = useCallback(
    async (hint) => {
      if (browserOffline()) {
        if (hint) {
          setUser(hint);
          setStatus("offline");
        } else {
          setStatus("anonymous");
        }
        return;
      }
      const session = await refreshSession({ patient: true });
      if (session?.user && !isPendingMentor(session.user)) {
        writeSessionHint(session.user);
        setUser(session.user);
        setStatus("authenticated");
        return;
      }
      // The server could not be reached (not "you are signed out"): keep showing the saved profile.
      if (!session && getRefreshFailure() === "unreachable" && hint) {
        setUser(hint);
        setStatus("offline");
        return;
      }
      clear();
    },
    [clear],
  );

  // Restore the session after a reload from the httpOnly refresh cookie.
  useEffect(() => {
    setAuthLostHandler(clear);
    const hint = readSessionHint();
    if (hint) {
      setUser(hint);
      setStatus("restoring");
    }
    restore(hint);
  }, [clear, restore]);

  // While offline, try again when the connection returns and every so often after that.
  useEffect(() => {
    if (status !== "offline") return undefined;
    const retry = () => restore(userRef.current);
    window.addEventListener("online", retry);
    const timer = setInterval(() => !browserOffline() && retry(), OFFLINE_RETRY_MS);
    return () => {
      window.removeEventListener("online", retry);
      clearInterval(timer);
    };
  }, [status, restore]);

  const startSession = useCallback(
    (nextUser) => {
      const previous = readSessionHint();
      if (previous && idOf(previous) !== idOf(nextUser)) wipeLocalData(); // a different account on this device
      writeSessionHint(nextUser);
      setUser(nextUser);
      setStatus("authenticated");
    },
    [wipeLocalData],
  );

  const login = useCallback(
    async ({ email, password, remember }) => {
      const session = await authApi.login({ email, password, remember });
      if (isPendingMentor(session.user)) {
        await authApi.logout();
        throw new ApiError(PENDING_MESSAGE, 403, { code: "MENTOR_NOT_APPROVED" });
      }
      startSession(session.user);
      return session.user;
    },
    [startSession],
  );

  /** Resolves to { user, pendingApproval }. Mentors must be approved by an admin before they can sign in. */
  const register = useCallback(
    async (input) => {
      const session = await authApi.register(input);
      if (isPendingMentor(session.user)) {
        await authApi.logout();
        return { user: session.user, pendingApproval: true };
      }
      startSession(session.user);
      return { user: session.user, pendingApproval: false };
    },
    [startSession],
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      clear();
    }
  }, [clear]);

  /** Same as setUser, but keeps the saved profile in step so a reload does not show stale details. */
  const updateUser = useCallback((next) => {
    setUser((prev) => {
      const value = typeof next === "function" ? next(prev) : next;
      if (value) writeSessionHint(value);
      return value;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      status,
      isAuthenticated: status === "authenticated",
      isRestoring: status === "restoring",
      isOffline: status === "offline",
      login,
      register,
      logout,
      setUser: updateUser,
    }),
    [user, status, login, register, logout, updateUser],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export const PENDING_APPROVAL_MESSAGE = PENDING_MESSAGE;
