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
  TmdbPaginatedResponse,
  TmdbTvDetails,
  TmdbTvSummary,
} from './types';

function mapTvSummary(show: TmdbTvSummary): ApiMediaItem {
  return {
    id: buildCompositeMediaId('tv', show.id),
    providerId: show.id,
    mediaType: 'tv',
    title: show.name || show.original_name || 'Untitled Series',
    overview: normalizeString(show.overview) ?? '',
    releaseDate: normalizeString(show.first_air_date),
    releaseYear: extractReleaseYear(show.first_air_date),
    rating: normalizeTmdbRating(show.vote_average),
    voteCount: show.vote_count ?? undefined,
    posterPath: normalizeString(show.poster_path),
    backdropPath: normalizeString(show.backdrop_path),
  };
}

function mapTvDetails(show: TmdbTvDetails): ApiMediaDetails {
  const base = mapTvSummary(show);
  const genres = show.genres?.map((g) => g.name).filter(Boolean);
  const firstEpisodeRuntime = show.episode_run_time?.find(
    (rt) => typeof rt === 'number' && rt > 0
  );

  return {
    ...base,
    genres: genres && genres.length > 0 ? genres : undefined,
    tagline: normalizeString(show.tagline),
    status: normalizeString(show.status),
    runtimeMinutes: firstEpisodeRuntime,
    numberOfSeasons:
      typeof show.number_of_seasons === 'number' && show.number_of_seasons > 0
        ? show.number_of_seasons
        : undefined,
    numberOfEpisodes:
      typeof show.number_of_episodes === 'number' && show.number_of_episodes > 0
        ? show.number_of_episodes
        : undefined,
  };
}

export async function getTrendingTvShows(
  options: ListQueryOptions = {}
): Promise<PaginatedResult<ApiMediaItem>> {
  const { page = 1, signal, timeoutMs } = options;
  const response = await apiGet<TmdbPaginatedResponse<TmdbTvSummary>>(
    API_ENDPOINTS.tv.trending,
    { params: { page }, signal, timeoutMs }
  );
  return normalizeTmdbPage(response, mapTvSummary);
}

export async function searchTvShows(
  query: string,
  options: ListQueryOptions = {}
): Promise<PaginatedResult<ApiMediaItem>> {
  const trimmed = query.trim();
  const { page = 1, signal, timeoutMs } = options;

  if (!trimmed) {
    return createEmptyPaginatedResult<ApiMediaItem>(page);
  }

  const response = await apiGet<TmdbPaginatedResponse<TmdbTvSummary>>(
    API_ENDPOINTS.tv.search,
    { params: { q: trimmed, page }, signal, timeoutMs }
  );
  return normalizeTmdbPage(response, mapTvSummary);
}

export async function getTvShowDetails(
  tvId: number | string,
  options: DetailQueryOptions = {}
): Promise<ApiMediaDetails> {
  const response = await apiGet<TmdbTvDetails>(
    API_ENDPOINTS.tv.details(tvId),
    options
  );
  return mapTvDetails(response);
}
