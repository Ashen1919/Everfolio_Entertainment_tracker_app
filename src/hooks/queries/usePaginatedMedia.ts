import type { InfiniteData, UseInfiniteQueryResult } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';

import type { ApiMediaItem, PaginatedResult } from '@/services/api/types';

/**
 * Flattens paginated API pages into a single deduplicated list while
 * preserving server ordering.
 */
export function flattenPaginatedPages(
  pages: ReadonlyArray<PaginatedResult<ApiMediaItem>> | undefined
): ApiMediaItem[] {
  if (!pages || pages.length === 0) {
    return [];
  }

  const seenIds = new Set<string>();
  const items: ApiMediaItem[] = [];

  for (const page of pages) {
    for (const item of page.items) {
      if (!seenIds.has(item.id)) {
        seenIds.add(item.id);
        items.push(item);
      }
    }
  }

  return items;
}

export interface PaginatedMediaController {
  items: ApiMediaItem[];
  totalResults: number;
  isInitialLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  isInitialError: boolean;
  isLoadMoreError: boolean;
  error: Error | null;
  hasNextPage: boolean;
  loadMore: () => void;
  retry: () => void;
  refresh: () => void;
}

/**
 * Adapts a TanStack Query `useInfiniteQuery` result into safe FlatList
 * pagination handlers that prevent duplicate page fetches and preserve
 * already-loaded items on next-page errors.
 */
export function usePaginatedMedia(
  query: UseInfiniteQueryResult<InfiniteData<PaginatedResult<ApiMediaItem>>, Error>
): PaginatedMediaController {
  const {
    data,
    error,
    hasNextPage,
    isPending,
    isError,
    isRefetching,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
    refetch,
  } = query;

  const items = useMemo(
    () => flattenPaginatedPages(data?.pages),
    [data?.pages]
  );

  const totalResults = data?.pages[0]?.totalResults ?? 0;
  const isInitialLoading = isPending && items.length === 0;
  const isInitialError = isError && items.length === 0;
  const isLoadMoreError = isFetchNextPageError && items.length > 0;
  const isRefreshing = isRefetching && !isFetchingNextPage;

  const loadMore = useCallback(() => {
    if (
      !hasNextPage ||
      isPending ||
      isFetchingNextPage ||
      isFetchNextPageError
    ) {
      return;
    }
    void fetchNextPage();
  }, [
    fetchNextPage,
    hasNextPage,
    isFetchNextPageError,
    isFetchingNextPage,
    isPending,
  ]);

  const retry = useCallback(() => {
    if (isLoadMoreError) {
      void fetchNextPage();
      return;
    }
    void refetch();
  }, [fetchNextPage, isLoadMoreError, refetch]);

  const refresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  return {
    items,
    totalResults,
    isInitialLoading,
    isRefreshing,
    isLoadingMore: isFetchingNextPage,
    isInitialError,
    isLoadMoreError,
    error: error ?? null,
    hasNextPage: Boolean(hasNextPage),
    loadMore,
    retry,
    refresh,
  };
}
