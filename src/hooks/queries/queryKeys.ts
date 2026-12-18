import type { MediaType } from '@/types/media';

export const mediaKeys = {
  all: ['media'] as const,
  trendingRoot: (mediaType: MediaType) =>
    ['media', 'trending', mediaType] as const,
  trendingPage: (mediaType: MediaType, page: number) =>
    ['media', 'trending', mediaType, 'page', page] as const,
  trendingInfinite: (mediaType: MediaType) =>
    ['media', 'trending', mediaType, 'infinite'] as const,
  search: (mediaType: MediaType, query: string) =>
    ['media', 'search', mediaType, query.trim().toLowerCase()] as const,
  details: (mediaType: MediaType, providerId: number | string) =>
    ['media', 'details', mediaType, String(providerId)] as const,
};
