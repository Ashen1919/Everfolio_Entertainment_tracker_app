import { useInfiniteQuery } from '@tanstack/react-query';

import type { MediaType } from '@/types/media';

import { searchMediaByType } from './mediaFetchers';
import { QUERY_STALE_TIME } from './queryClient';
import { mediaKeys } from './queryKeys';

export function useInfiniteSearchMedia(
  mediaType: MediaType,
  query: string,
  enabled = true
) {
  const trimmedQuery = query.trim();

  return useInfiniteQuery({
    queryKey: mediaKeys.search(mediaType, trimmedQuery),
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      searchMediaByType(mediaType, trimmedQuery, { page: pageParam, signal }),
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.nextPage : undefined,
    staleTime: QUERY_STALE_TIME.search,
    enabled: enabled && trimmedQuery.length > 0,
  });
}
