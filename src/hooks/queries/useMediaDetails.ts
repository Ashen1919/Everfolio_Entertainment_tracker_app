import { useQuery } from '@tanstack/react-query';

import type { ApiMediaDetails } from '@/services/api/types';
import type { MediaType } from '@/types/media';

import { fetchMediaDetailsByType } from './mediaFetchers';
import { QUERY_GC_TIME, QUERY_STALE_TIME } from './queryClient';
import { mediaKeys } from './queryKeys';

export function useMediaDetails(
  mediaType: MediaType | undefined,
  providerId: number | string | undefined,
  enabled = true
) {
  const isValidId =
    providerId !== undefined &&
    providerId !== null &&
    String(providerId).trim().length > 0;

  return useQuery<ApiMediaDetails>({
    queryKey:
      mediaType && isValidId
        ? mediaKeys.details(mediaType, providerId)
        : ['media', 'details', 'disabled'],
    queryFn: ({ signal }) => {
      if (!mediaType || !isValidId) {
        throw new Error('Media type and provider ID are required.');
      }
      return fetchMediaDetailsByType(mediaType, providerId, { signal });
    },
    staleTime: QUERY_STALE_TIME.details,
    gcTime: QUERY_GC_TIME.details,
    enabled: enabled && Boolean(mediaType) && isValidId,
  });
}
