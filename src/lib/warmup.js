import { API_BASE_URL } from "@/lib/api/client";

/**
 * Wakes the backend before anyone needs it. Render's free plan puts the API to sleep after 15 idle
 * minutes and takes up to a minute to start it again. Calling this as soon as any page opens starts
 * that wake-up while the visitor is still reading the page or typing their password.
 * It cannot make the wake-up faster or keep the server awake; it only removes the idle time.
 */
const HEALTH_URL = `${API_BASE_URL}/health`;
const READY_KEY = "loyanox:backend-ready";
const READY_TTL_MS = 10 * 60 * 1000; // shorter than Render's 15 minute sleep timer
const POLL_MS = 3000;
const GIVE_UP_MS = 100_000;

let state = "unknown"; // unknown | waking | ready | unreachable
let running = null;
const listeners = new Set();
const setState = (next) => {
  if (state === next) return;
  state = next;
  listeners.forEach((listener) => listener());
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const recentlyReady = () => {
  try {
    return Date.now() - Number(sessionStorage.getItem(READY_KEY) || 0) < READY_TTL_MS;
  } catch {
    return false;
  }
};
const markReady = () => {
  try {
    sessionStorage.setItem(READY_KEY, String(Date.now()));
  } catch {
    // ignore
  }
};

async function pingOnce() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25_000);
  try {
    const res = await fetch(HEALTH_URL, { cache: "no-store", signal: controller.signal });
    if (!res.ok) return false;
    const body = await res.json().catch(() => null);
    return body?.data?.ready === true; // true only when the database is connected too
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Starts (once per page load) and returns a promise: true when the API is ready, false if it never answered. */
export function ensureBackendReady() {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (running) return running;
  if (recentlyReady()) {
    setState("ready");
    running = Promise.resolve(true);
    return running;
  }
  running = (async () => {
    const started = Date.now();
    // Only show "waking up" if the first answer is slow, so a warm server causes no flicker.
    const slowTimer = setTimeout(() => state === "unknown" && setState("waking"), 2500);
    try {
      while (Date.now() - started < GIVE_UP_MS) {
        if (await pingOnce()) {
          markReady();
          setState("ready");
          return true;
        }
        setState("waking");
        await sleep(POLL_MS);
      }
      setState("unreachable");
      return false;
    } finally {
      clearTimeout(slowTimer);
    }
  })();
  return running;
}

export const subscribeBackend = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const getBackendState = () => state;
