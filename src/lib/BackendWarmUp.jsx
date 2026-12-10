"use client";

import { useEffect } from "react";
import { ensureBackendReady } from "./warmup";

/** Renders nothing. Starts waking the API the moment any page opens (landing, login, dashboard). */
export default function BackendWarmUp() {
  useEffect(() => {
    ensureBackendReady();
  }, []);
  return null;
}
