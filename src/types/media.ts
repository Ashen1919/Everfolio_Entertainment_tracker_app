export type MediaType = 'movie' | 'tv' | 'game';

export type LibraryStatus = 'to_watch' | 'to_play' | 'in_progress' | 'completed';

export interface MediaItem {
  id: string;
  providerId?: number;
  title: string;
  mediaType: MediaType;
  releaseYear?: number;
  genres?: string[];
  description: string;
  posterUrl: string;
  backdropUrl: string;
  rating?: number;
}

export interface LibraryEntry {
  item: MediaItem;
  status: LibraryStatus;
  note?: string;
}

export const MEDIA_TYPE_LABELS: Record<MediaType, string> = {
  movie: 'Movie',
  tv: 'TV Show',
  game: 'Game',
};

export const FEATURED_BADGE_LABELS: Record<MediaType, string> = {
  movie: 'FEATURED MOVIE',
  tv: 'FEATURED SERIES',
  game: 'FEATURED GAME',
};
