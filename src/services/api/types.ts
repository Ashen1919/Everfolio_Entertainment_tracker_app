import type { MediaType } from '@/types/media';

export interface WorkerErrorDetail {
  code: string;
  message: string;
  requestId?: string;
}

export interface WorkerErrorResponse {
  ok: false;
  error: WorkerErrorDetail;
}

export interface HealthResponse {
  ok: boolean;
  service: string;
}

export type ApiErrorCode =
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'ABORTED'
  | 'RATE_LIMITED'
  | 'NOT_FOUND'
  | 'BAD_REQUEST'
  | 'SERVER_ERROR'
  | 'HTTP_ERROR'
  | 'PARSE_ERROR';

export interface ApiErrorOptions {
  code: ApiErrorCode;
  status: number | null;
  workerCode?: string;
  requestId?: string;
  isRetryable: boolean;
  cause?: unknown;
}

/**
 * Normalized error thrown by the centralized API client for HTTP, network,
 * timeout, cancellation, and response-parsing failures.
 */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number | null;
  readonly workerCode?: string;
  readonly requestId?: string;
  readonly isRetryable: boolean;

  constructor(message: string, options: ApiErrorOptions) {
    super(message, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = 'ApiError';
    this.code = options.code;
    this.status = options.status;
    this.workerCode = options.workerCode;
    this.requestId = options.requestId;
    this.isRetryable = options.isRetryable;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export type QueryParamValue = string | number | boolean | null | undefined;

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  params?: Record<string, QueryParamValue>;
  headers?: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export interface ListQueryOptions {
  page?: number;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export interface DetailQueryOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
}

// ---------------------------------------------------------------------------
// Raw Worker / Provider Response Shapes
// ---------------------------------------------------------------------------

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbPaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbMovieSummary {
  id: number;
  title: string;
  original_title?: string;
  overview?: string | null;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string | null;
  genre_ids?: number[];
  vote_average?: number | null;
  vote_count?: number | null;
  popularity?: number | null;
  adult?: boolean;
  original_language?: string;
}

export interface TmdbMovieDetails extends TmdbMovieSummary {
  genres?: TmdbGenre[];
  runtime?: number | null;
  tagline?: string | null;
  status?: string | null;
  homepage?: string | null;
  imdb_id?: string | null;
}

export interface TmdbTvSummary {
  id: number;
  name: string;
  original_name?: string;
  overview?: string | null;
  poster_path?: string | null;
  backdrop_path?: string | null;
  first_air_date?: string | null;
  genre_ids?: number[];
  vote_average?: number | null;
  vote_count?: number | null;
  popularity?: number | null;
  origin_country?: string[];
  original_language?: string;
}

export interface TmdbTvDetails extends TmdbTvSummary {
  genres?: TmdbGenre[];
  number_of_seasons?: number | null;
  number_of_episodes?: number | null;
  episode_run_time?: number[];
  last_air_date?: string | null;
  status?: string | null;
  tagline?: string | null;
  homepage?: string | null;
  in_production?: boolean;
}

export interface RawgGenre {
  id: number;
  name: string;
  slug: string;
}

export interface RawgPlatformWrapper {
  platform: {
    id: number;
    name: string;
    slug: string;
  };
}

export interface RawgPaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface RawgGameSummary {
  id: number;
  slug: string;
  name: string;
  released?: string | null;
  tba?: boolean;
  background_image?: string | null;
  rating?: number | null;
  rating_top?: number | null;
  ratings_count?: number | null;
  metacritic?: number | null;
  playtime?: number | null;
  genres?: RawgGenre[];
  platforms?: RawgPlatformWrapper[] | null;
}

export interface RawgGameDetails extends RawgGameSummary {
  description?: string | null;
  description_raw?: string | null;
  background_image_additional?: string | null;
  website?: string | null;
  developers?: Array<{ id: number; name: string; slug: string }>;
  publishers?: Array<{ id: number; name: string; slug: string }>;
}

// ---------------------------------------------------------------------------
// Normalized Application API Models
// ---------------------------------------------------------------------------

export interface ApiMediaItem {
  /** Composite key `${mediaType}:${providerId}` for React keys and navigation. */
  id: string;
  providerId: number;
  mediaType: MediaType;
  title: string;
  overview: string;
  releaseDate?: string;
  releaseYear?: number;
  /** Normalized 0–10 rating when available and > 0. */
  rating?: number;
  voteCount?: number;
  /** TMDB relative path (e.g. "/abc.jpg") or full RAWG image URL. */
  posterPath?: string;
  /** TMDB relative backdrop path or full RAWG image URL. */
  backdropPath?: string;
  genres?: string[];
}

export interface ApiMediaDetails extends ApiMediaItem {
  tagline?: string;
  status?: string;
  runtimeMinutes?: number;
  numberOfSeasons?: number;
  numberOfEpisodes?: number;
  metacritic?: number;
  platforms?: string[];
  developers?: string[];
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  totalPages?: number;
  totalResults: number;
  hasNextPage: boolean;
  nextPage?: number;
}
