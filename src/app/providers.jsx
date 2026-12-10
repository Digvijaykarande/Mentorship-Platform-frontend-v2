"use client";

import { ThemeProvider } from "@/lib/theme";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import QueryProvider from "@/lib/query/QueryProvider";
import OfflineManager from "@/lib/offline/OfflineManager";
import BackendWarmUp from "@/lib/BackendWarmUp";
import PwaRegister from "@/lib/pwa/PwaRegister";

/** App-wide providers: theme, cached server data, the signed-in user, and the offline/wake-up helpers. */
export default function Providers({ children }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <AuthProvider>
          <BackendWarmUp />
          <PwaRegister />
          <OfflineManager />
          {children}
        </AuthProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
