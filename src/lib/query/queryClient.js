import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/client";

/** Saved data older than this is thrown away on start-up. */
export const CACHE_MAX_AGE = 12 * 60 * 60 * 1000;
/** Change this whenever the shape of cached data changes; old saved data is then discarded. */
export const CACHE_VERSION = "1";

const isClientError = (error) => error instanceof ApiError && error.status >= 400 && error.status < 500;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000, // "fresh" for 30 s: re-opening a page inside that window makes no request
        gcTime: CACHE_MAX_AGE, // must be >= the persist maxAge or saved data is dropped early
        refetchOnWindowFocus: true,
        retry: (count, error) => !isClientError(error) && count < 2,
      },
    },
  });
}
