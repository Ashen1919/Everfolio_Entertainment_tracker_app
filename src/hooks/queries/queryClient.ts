import { QueryClient } from '@tanstack/react-query';

import { isApiError } from '@/services/api/types';

export const QUERY_STALE_TIME = {
  trending: 30 * 60 * 1000, // 30 minutes
  search: 5 * 60 * 1000, // 5 minutes
  details: 12 * 60 * 60 * 1000, // 12 hours
} as const;

export const QUERY_GC_TIME = {
  default: 60 * 60 * 1000, // 1 hour
  details: 24 * 60 * 60 * 1000, // 24 hours
} as const;

export function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (isApiError(error) && !error.isRetryable) {
    return false;
  }
  return failureCount < 2;
}

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: QUERY_STALE_TIME.trending,
        gcTime: QUERY_GC_TIME.default,
        retry: shouldRetryQuery,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 8000),
        refetchOnWindowFocus: false,
        refetchOnReconnect: true,
        refetchOnMount: true,
      },
    },
  });
}

export const queryClient = createQueryClient();
