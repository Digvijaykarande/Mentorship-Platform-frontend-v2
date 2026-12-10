"use client";

import { useState } from "react";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { CACHE_MAX_AGE, CACHE_VERSION, createQueryClient } from "./queryClient";
import { createIdbPersister } from "./persister";

const persistOptions = (persister) => ({
  persister,
  maxAge: CACHE_MAX_AGE,
  buster: CACHE_VERSION,
  dehydrateOptions: {
    // Opt-in only: a query is saved to the device when it says `meta: { persist: true }`.
    shouldDehydrateQuery: (query) => query.meta?.persist === true && query.state.status === "success",
  },
});

export default function QueryProvider({ children }) {
  const [client] = useState(createQueryClient);
  const [options] = useState(() => persistOptions(createIdbPersister()));
  return (
    <PersistQueryClientProvider client={client} persistOptions={options}>
      {children}
    </PersistQueryClientProvider>
  );
}
