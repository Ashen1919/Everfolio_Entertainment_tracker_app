import type { ApiMediaItem } from '@/services/api/types';
import type { MediaItem, MediaType } from '@/types/media';

const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export type TmdbPosterSize = 'w185' | 'w342' | 'w500' | 'w780' | 'original';
export type TmdbBackdropSize = 'w300' | 'w780' | 'w1280' | 'original';

export const MEDIA_ASPECT_RATIOS = {
  poster: 2 / 3,
  backdrop: 16 / 9,
} as const;

function isHttpUrl(value: string): boolean {
  return value.startsWith('https://') || value.startsWith('http://');
}

/**
 * Builds a full TMDB image URL from a relative path (e.g. "/abc.jpg").
 * Returns an empty string when the path is missing or invalid.
 */
export function buildTmdbImageUrl(
  path: string | null | undefined,
  size: TmdbPosterSize | TmdbBackdropSize
): string {
  const trimmed = path?.trim();
  if (!trimmed) {
    return '';
  }
  if (isHttpUrl(trimmed)) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${TMDB_IMAGE_BASE_URL}/${size}${normalizedPath}`;
}

/**
 * Resolves a poster or game cover URL sized appropriately for cards or details.
 * Uses TMDB w342 for cards and w500 for detail views to avoid oversized downloads.
 */
export function resolveMediaPosterUrl(
  path: string | null | undefined,
  mediaType: MediaType,
  variant: 'card' | 'detail' = 'card'
): string {
  const trimmed = path?.trim();
  if (!trimmed) {
    return '';
  }

  if (mediaType === 'game') {
    return isHttpUrl(trimmed) ? trimmed : '';
  }

  return buildTmdbImageUrl(trimmed, variant === 'detail' ? 'w500' : 'w342');
}

/**
 * Resolves a landscape backdrop URL for hero carousels and detail headers.
 */
export function resolveMediaBackdropUrl(
  path: string | null | undefined,
  mediaType: MediaType,
  variant: 'hero' | 'detail' = 'hero'
): string {
  const trimmed = path?.trim();
  if (!trimmed) {
    return '';
  }

  if (mediaType === 'game') {
    return isHttpUrl(trimmed) ? trimmed : '';
  }

  return buildTmdbImageUrl(trimmed, variant === 'detail' ? 'w1280' : 'w780');
}

/**
 * Maps a normalized Worker API item into the UI `MediaItem` model with
 * appropriately sized poster and backdrop URLs.
 */
export function mapApiMediaToMediaItem(
  item: ApiMediaItem,
  variant: 'card' | 'detail' = 'card'
): MediaItem {
  const posterUrl = resolveMediaPosterUrl(
    item.posterPath,
    item.mediaType,
    variant
  );
  const backdropUrl = resolveMediaBackdropUrl(
    item.backdropPath ?? item.posterPath,
    item.mediaType,
    variant === 'detail' ? 'detail' : 'hero'
  );

  return {
    id: item.id,
    providerId: item.providerId,
    title: item.title,
    mediaType: item.mediaType,
    releaseYear: item.releaseYear,
    genres: item.genres,
    description: item.overview,
    posterUrl,
    backdropUrl,
    rating: item.rating,
  };
}
