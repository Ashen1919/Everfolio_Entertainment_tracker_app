import type {
  PaginatedResult,
  RawgPaginatedResponse,
  TmdbPaginatedResponse,
} from './types';

export function buildCompositeMediaId(
  mediaType: 'movie' | 'tv' | 'game',
  providerId: number
): string {
  return `${mediaType}:${providerId}`;
}

export function extractReleaseYear(dateStr?: string | null): number | undefined {
  if (!dateStr) {
    return undefined;
  }
  const match = /^(\d{4})/.exec(dateStr.trim());
  if (!match) {
    return undefined;
  }
  const year = Number(match[1]);
  return Number.isFinite(year) && year > 1800 ? year : undefined;
}

export function normalizeString(value?: string | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : undefined;
}

export function normalizeTmdbRating(
  voteAverage?: number | null
): number | undefined {
  if (typeof voteAverage !== 'number' || !Number.isFinite(voteAverage) || voteAverage <= 0) {
    return undefined;
  }
  return Math.round(voteAverage * 10) / 10;
}

export function normalizeRawgRating(
  rating?: number | null,
  ratingTop?: number | null
): number | undefined {
  if (typeof rating !== 'number' || !Number.isFinite(rating) || rating <= 0) {
    return undefined;
  }
  const scaleTop =
    typeof ratingTop === 'number' && Number.isFinite(ratingTop) && ratingTop > 0
      ? ratingTop
      : 5;
  return Math.round((rating / scaleTop) * 10 * 10) / 10;
}

export function stripHtml(raw: string): string {
  return raw
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function createEmptyPaginatedResult<T>(page = 1): PaginatedResult<T> {
  return {
    items: [],
    page,
    totalPages: 0,
    totalResults: 0,
    hasNextPage: false,
    nextPage: undefined,
  };
}

export function normalizeTmdbPage<TRaw, TItem>(
  response: TmdbPaginatedResponse<TRaw>,
  mapper: (raw: TRaw) => TItem
): PaginatedResult<TItem> {
  const page = Math.max(1, response.page || 1);
  const totalPages = Math.max(0, response.total_pages || 0);
  const hasNextPage = page < totalPages;

  return {
    items: (response.results ?? []).map(mapper),
    page,
    totalPages,
    totalResults: Math.max(0, response.total_results || 0),
    hasNextPage,
    nextPage: hasNextPage ? page + 1 : undefined,
  };
}

function parseRawgNextPage(nextUrl: string | null, currentPage: number): number | undefined {
  if (!nextUrl) {
    return undefined;
  }
  try {
    const parsed = new URL(nextUrl);
    const pageParam = parsed.searchParams.get('page');
    if (pageParam) {
      const nextNum = Number(pageParam);
      if (Number.isInteger(nextNum) && nextNum > currentPage) {
        return nextNum;
      }
    }
  } catch {
    // Fallback to incrementing currentPage if URL parsing fails
  }
  return currentPage + 1;
}

export function normalizeRawgPage<TRaw, TItem>(
  response: RawgPaginatedResponse<TRaw>,
  requestedPage: number,
  mapper: (raw: TRaw) => TItem
): PaginatedResult<TItem> {
  const page = Math.max(1, requestedPage);
  const nextPage = parseRawgNextPage(response.next, page);
  const hasNextPage = nextPage !== undefined && (response.results?.length ?? 0) > 0;

  return {
    items: (response.results ?? []).map(mapper),
    page,
    totalResults: Math.max(0, response.count || 0),
    hasNextPage,
    nextPage: hasNextPage ? nextPage : undefined,
  };
}
