import { apiGet } from './client';
import { API_ENDPOINTS } from './endpoints';
import {
  buildCompositeMediaId,
  createEmptyPaginatedResult,
  extractReleaseYear,
  normalizeString,
  normalizeTmdbPage,
  normalizeTmdbRating,
} from './normalizers';
import type {
  ApiMediaDetails,
  ApiMediaItem,
  DetailQueryOptions,
  ListQueryOptions,
  PaginatedResult,
  TmdbMovieDetails,
  TmdbMovieSummary,
  TmdbPaginatedResponse,
} from './types';

function mapMovieSummary(movie: TmdbMovieSummary): ApiMediaItem {
  return {
    id: buildCompositeMediaId('movie', movie.id),
    providerId: movie.id,
    mediaType: 'movie',
    title: movie.title || movie.original_title || 'Untitled Movie',
    overview: normalizeString(movie.overview) ?? '',
    releaseDate: normalizeString(movie.release_date),
    releaseYear: extractReleaseYear(movie.release_date),
    rating: normalizeTmdbRating(movie.vote_average),
    voteCount: movie.vote_count ?? undefined,
    posterPath: normalizeString(movie.poster_path),
    backdropPath: normalizeString(movie.backdrop_path),
  };
}

function mapMovieDetails(movie: TmdbMovieDetails): ApiMediaDetails {
  const base = mapMovieSummary(movie);
  const genres = movie.genres?.map((g) => g.name).filter(Boolean);

  return {
    ...base,
    genres: genres && genres.length > 0 ? genres : undefined,
    tagline: normalizeString(movie.tagline),
    status: normalizeString(movie.status),
    runtimeMinutes:
      typeof movie.runtime === 'number' && movie.runtime > 0
        ? movie.runtime
        : undefined,
  };
}

export async function getTrendingMovies(
  options: ListQueryOptions = {}
): Promise<PaginatedResult<ApiMediaItem>> {
  const { page = 1, signal, timeoutMs } = options;
  const response = await apiGet<TmdbPaginatedResponse<TmdbMovieSummary>>(
    API_ENDPOINTS.movies.trending,
    { params: { page }, signal, timeoutMs }
  );
  return normalizeTmdbPage(response, mapMovieSummary);
}

export async function searchMovies(
  query: string,
  options: ListQueryOptions = {}
): Promise<PaginatedResult<ApiMediaItem>> {
  const trimmed = query.trim();
  const { page = 1, signal, timeoutMs } = options;

  if (!trimmed) {
    return createEmptyPaginatedResult<ApiMediaItem>(page);
  }

  const response = await apiGet<TmdbPaginatedResponse<TmdbMovieSummary>>(
    API_ENDPOINTS.movies.search,
    { params: { q: trimmed, page }, signal, timeoutMs }
  );
  return normalizeTmdbPage(response, mapMovieSummary);
}

export async function getMovieDetails(
  movieId: number | string,
  options: DetailQueryOptions = {}
): Promise<ApiMediaDetails> {
  const response = await apiGet<TmdbMovieDetails>(
    API_ENDPOINTS.movies.details(movieId),
    options
  );
  return mapMovieDetails(response);
}
