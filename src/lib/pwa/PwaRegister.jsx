"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

const CHECK_EVERY_MS = 30 * 60 * 1000; // look for a new release every 30 minutes while the app stays open

/**
 * Registers the service worker (production only) and keeps an installed app up to date:
 *  - looks for a new release on start, every 30 minutes, and whenever the app comes back into view;
 *  - when a new version has installed, refreshes the app automatically the next time it is in the
 *    background, or shows a small "Update" button if it is on screen right now.
 * Unsent form text is saved as a draft, so a refresh does not lose it.
 */
export default function PwaRegister() {
  const [updateReady, setUpdateReady] = useState(false);
  const updateReadyRef = useRef(false);
  const reloadingRef = useRef(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return undefined;

    const hadController = Boolean(navigator.serviceWorker.controller);
    let registration = null;

    const reload = () => {
      if (reloadingRef.current) return;
      reloadingRef.current = true;
      window.location.reload();
    };
    const checkForUpdate = () => registration?.update().catch(() => {});

    // A new service worker has taken over: the page is still running the old code, so refresh it.
    const onControllerChange = () => {
      if (!hadController) return; // first ever install: nothing to refresh
      updateReadyRef.current = true;
      if (document.visibilityState === "hidden") reload();
      else setUpdateReady(true);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (updateReadyRef.current) reload();
      } else {
        checkForUpdate();
      }
    };

    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    document.addEventListener("visibilitychange", onVisibility);
    const timer = setInterval(checkForUpdate, CHECK_EVERY_MS);

    const register = () =>
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .then((reg) => {
          registration = reg;
          reg.update().catch(() => {});
        })
        .catch(() => {});
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });

    return () => {
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("load", register);
      clearInterval(timer);
    };
  }, []);

  if (!updateReady) return null;
  return (
    <div className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2" role="status" aria-live="polite">
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:bg-primary-700"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        New version available. Tap to update
      </button>
    </div>
  );
}