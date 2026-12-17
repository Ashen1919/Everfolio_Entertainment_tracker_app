import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import type { ApiMediaItem, PaginatedResult } from '@/services/api/types';
import type { MediaType } from '@/types/media';

import { fetchTrendingByType } from './mediaFetchers';
import { QUERY_STALE_TIME } from './queryClient';
import { mediaKeys } from './queryKeys';

export interface UseTrendingMediaOptions {
  page?: number;
  enabled?: boolean;
}

export function useTrendingMedia(
  mediaType: MediaType,
  options: UseTrendingMediaOptions = {}
) {
  const { page = 1, enabled = true } = options;

  return useQuery<PaginatedResult<ApiMediaItem>>({
    queryKey: mediaKeys.trendingPage(mediaType, page),
    queryFn: ({ signal }) => fetchTrendingByType(mediaType, { page, signal }),
    staleTime: QUERY_STALE_TIME.trending,
    enabled,
  });
}

export function useInfiniteTrendingMedia(
  mediaType: MediaType,
  enabled = true
) {
  return useInfiniteQuery({
    queryKey: mediaKeys.trendingInfinite(mediaType),
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      fetchTrendingByType(mediaType, { page: pageParam, signal }),
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.nextPage : undefined,
    staleTime: QUERY_STALE_TIME.trending,
    enabled,
  });
}
