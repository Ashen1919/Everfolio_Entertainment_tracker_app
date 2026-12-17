import { apiGet } from './client';
import { API_ENDPOINTS } from './endpoints';
import {
  buildCompositeMediaId,
  createEmptyPaginatedResult,
  extractReleaseYear,
  normalizeRawgPage,
  normalizeRawgRating,
  normalizeString,
  stripHtml,
} from './normalizers';
import type {
  ApiMediaDetails,
  ApiMediaItem,
  DetailQueryOptions,
  ListQueryOptions,
  PaginatedResult,
  RawgGameDetails,
  RawgGameSummary,
  RawgPaginatedResponse,
} from './types';

function mapGameSummary(game: RawgGameSummary): ApiMediaItem {
  const genres = game.genres?.map((g) => g.name).filter(Boolean);
  const imageUrl = normalizeString(game.background_image);

  return {
    id: buildCompositeMediaId('game', game.id),
    providerId: game.id,
    mediaType: 'game',
    title: game.name || 'Untitled Game',
    overview: '',
    releaseDate: normalizeString(game.released),
    releaseYear: extractReleaseYear(game.released),
    rating: normalizeRawgRating(game.rating, game.rating_top),
    voteCount: game.ratings_count ?? undefined,
    posterPath: imageUrl,
    backdropPath: imageUrl,
    genres: genres && genres.length > 0 ? genres : undefined,
  };
}

function mapGameDetails(game: RawgGameDetails): ApiMediaDetails {
  const base = mapGameSummary(game);
  const rawDescription =
    normalizeString(game.description_raw) ??
    (game.description ? stripHtml(game.description) : '');

  const platforms = game.platforms
    ?.map((entry) => entry.platform?.name)
    .filter((name): name is string => Boolean(name));

  const developers = game.developers
    ?.map((dev) => dev.name)
    .filter((name): name is string => Boolean(name));

  return {
    ...base,
    overview: rawDescription,
    backdropPath:
      normalizeString(game.background_image_additional) ?? base.backdropPath,
    metacritic:
      typeof game.metacritic === 'number' && game.metacritic > 0
        ? game.metacritic
        : undefined,
    platforms: platforms && platforms.length > 0 ? platforms : undefined,
    developers: developers && developers.length > 0 ? developers : undefined,
  };
}

export async function getTrendingGames(
  options: ListQueryOptions = {}
): Promise<PaginatedResult<ApiMediaItem>> {
  const { page = 1, signal, timeoutMs } = options;
  const response = await apiGet<RawgPaginatedResponse<RawgGameSummary>>(
    API_ENDPOINTS.games.trending,
    { params: { page }, signal, timeoutMs }
  );
  return normalizeRawgPage(response, page, mapGameSummary);
}

export async function searchGames(
  query: string,
  options: ListQueryOptions = {}
): Promise<PaginatedResult<ApiMediaItem>> {
  const trimmed = query.trim();
  const { page = 1, signal, timeoutMs } = options;

  if (!trimmed) {
    return createEmptyPaginatedResult<ApiMediaItem>(page);
  }

  const response = await apiGet<RawgPaginatedResponse<RawgGameSummary>>(
    API_ENDPOINTS.games.search,
    { params: { q: trimmed, page }, signal, timeoutMs }
  );
  return normalizeRawgPage(response, page, mapGameSummary);
}

export async function getGameDetails(
  gameId: number | string,
  options: DetailQueryOptions = {}
): Promise<ApiMediaDetails> {
  const response = await apiGet<RawgGameDetails>(
    API_ENDPOINTS.games.details(gameId),
    options
  );
  return mapGameDetails(response);
}
