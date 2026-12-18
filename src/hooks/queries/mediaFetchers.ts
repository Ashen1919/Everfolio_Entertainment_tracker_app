import { getGameDetails, getTrendingGames, searchGames } from '@/services/api/gameApi';
import { getMovieDetails, getTrendingMovies, searchMovies } from '@/services/api/movieApi';
import { getTrendingTvShows, getTvShowDetails, searchTvShows } from '@/services/api/tvApi';
import type {
  ApiMediaDetails,
  ApiMediaItem,
  DetailQueryOptions,
  ListQueryOptions,
  PaginatedResult,
} from '@/services/api/types';
import type { MediaType } from '@/types/media';

type TrendingFetcher = (
  options?: ListQueryOptions
) => Promise<PaginatedResult<ApiMediaItem>>;

type SearchFetcher = (
  query: string,
  options?: ListQueryOptions
) => Promise<PaginatedResult<ApiMediaItem>>;

type DetailsFetcher = (
  id: number | string,
  options?: DetailQueryOptions
) => Promise<ApiMediaDetails>;

const TRENDING_FETCHERS: Record<MediaType, TrendingFetcher> = {
  movie: getTrendingMovies,
  tv: getTrendingTvShows,
  game: getTrendingGames,
};

const SEARCH_FETCHERS: Record<MediaType, SearchFetcher> = {
  movie: searchMovies,
  tv: searchTvShows,
  game: searchGames,
};

const DETAILS_FETCHERS: Record<MediaType, DetailsFetcher> = {
  movie: getMovieDetails,
  tv: getTvShowDetails,
  game: getGameDetails,
};

export function fetchTrendingByType(
  mediaType: MediaType,
  options?: ListQueryOptions
): Promise<PaginatedResult<ApiMediaItem>> {
  return TRENDING_FETCHERS[mediaType](options);
}

export function searchMediaByType(
  mediaType: MediaType,
  query: string,
  options?: ListQueryOptions
): Promise<PaginatedResult<ApiMediaItem>> {
  return SEARCH_FETCHERS[mediaType](query, options);
}

export function fetchMediaDetailsByType(
  mediaType: MediaType,
  providerId: number | string,
  options?: DetailQueryOptions
): Promise<ApiMediaDetails> {
  return DETAILS_FETCHERS[mediaType](providerId, options);
}
