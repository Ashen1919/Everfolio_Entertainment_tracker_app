import type { QueryParamValue } from './types';

export const DEFAULT_API_BASE_URL =
  'https://everfolio-api.everfolio-api.workers.dev';

function normalizeBaseUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return DEFAULT_API_BASE_URL;
  }
  return trimmed.replace(/\/+$/, '');
}

export const API_BASE_URL = normalizeBaseUrl(
  process.env.EXPO_PUBLIC_API_BASE_URL
);

export const API_ENDPOINTS = {
  health: '/health',
  movies: {
    trending: '/api/movies/trending',
    search: '/api/movies/search',
    details: (id: number | string) => `/api/movies/${encodeURIComponent(String(id))}`,
  },
  tv: {
    trending: '/api/tv/trending',
    search: '/api/tv/search',
    details: (id: number | string) => `/api/tv/${encodeURIComponent(String(id))}`,
  },
  games: {
    trending: '/api/games/trending',
    search: '/api/games/search',
    details: (id: number | string) => `/api/games/${encodeURIComponent(String(id))}`,
  },
} as const;

/**
 * Builds an absolute Worker API URL with optional query parameters.
 * Undefined and null parameters are omitted.
 */
export function buildApiUrl(
  path: string,
  params?: Record<string, QueryParamValue>
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}
