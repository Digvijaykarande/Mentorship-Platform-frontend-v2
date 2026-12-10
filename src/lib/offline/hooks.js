"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe } from "./outbox";

export const useOutbox = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

const onlineSubscribe = (callback) => {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
};

/** True while the browser reports a connection. (It cannot tell if the server itself is reachable.) */
export const useOnline = () =>
  useSyncExternalStore(
    onlineSubscribe,
    () => navigator.onLine,
    () => true,
  );
