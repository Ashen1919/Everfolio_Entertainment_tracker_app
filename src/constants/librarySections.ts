import type { LibraryEntry, LibraryStatus, MediaItem, MediaType } from '@/types/media';

export interface CollectionCardConfig {
  id: string;
  mediaType: MediaType;
  status: LibraryStatus;
  mediaLabel: string;
  statusLabel: string;
}

export interface LibrarySectionConfig {
  id: string;
  title: string;
  cards: [CollectionCardConfig, CollectionCardConfig, CollectionCardConfig];
}

export const LIBRARY_SECTIONS: LibrarySectionConfig[] = [
  {
    id: 'watchlist-backlog',
    title: 'Your Watchlist & Backlog',
    cards: [
      {
        id: 'movies-to-watch',
        mediaType: 'movie',
        status: 'to_watch',
        mediaLabel: 'Movies',
        statusLabel: 'To Watch',
      },
      {
        id: 'tv-to-watch',
        mediaType: 'tv',
        status: 'to_watch',
        mediaLabel: 'TV Shows',
        statusLabel: 'To Watch',
      },
      {
        id: 'games-to-play',
        mediaType: 'game',
        status: 'to_play',
        mediaLabel: 'Games',
        statusLabel: 'To Play',
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    cards: [
      {
        id: 'movies-watching',
        mediaType: 'movie',
        status: 'in_progress',
        mediaLabel: 'Movies',
        statusLabel: 'Watching',
      },
      {
        id: 'tv-watching',
        mediaType: 'tv',
        status: 'in_progress',
        mediaLabel: 'TV Shows',
        statusLabel: 'Watching',
      },
      {
        id: 'games-playing',
        mediaType: 'game',
        status: 'in_progress',
        mediaLabel: 'Games',
        statusLabel: 'Playing',
      },
    ],
  },
  {
    id: 'archive-completed',
    title: 'The Archive / Completed',
    cards: [
      {
        id: 'movies-watched',
        mediaType: 'movie',
        status: 'completed',
        mediaLabel: 'Movies',
        statusLabel: 'Watched',
      },
      {
        id: 'tv-watched',
        mediaType: 'tv',
        status: 'completed',
        mediaLabel: 'TV Shows',
        statusLabel: 'Watched',
      },
      {
        id: 'games-played',
        mediaType: 'game',
        status: 'completed',
        mediaLabel: 'Games',
        statusLabel: 'Played',
      },
    ],
  },
];

export const MEDIA_STATUS_OPTIONS: Record<
  MediaType,
  { status: LibraryStatus; label: string }[]
> = {
  movie: [
    { status: 'to_watch', label: 'To Watch' },
    { status: 'in_progress', label: 'Watching' },
    { status: 'completed', label: 'Watched' },
  ],
  tv: [
    { status: 'to_watch', label: 'To Watch' },
    { status: 'in_progress', label: 'Watching' },
    { status: 'completed', label: 'Watched' },
  ],
  game: [
    { status: 'to_play', label: 'To Play' },
    { status: 'in_progress', label: 'Playing' },
    { status: 'completed', label: 'Played' },
  ],
};

export function getDefaultStatusForMediaType(
  mediaType: MediaType
): LibraryStatus {
  return mediaType === 'game' ? 'to_play' : 'to_watch';
}

export function getCollectionItems(
  entries: LibraryEntry[],
  mediaType: MediaType,
  status: LibraryStatus
): MediaItem[] {
  return entries
    .filter(
      (entry) => entry.item.mediaType === mediaType && entry.status === status
    )
    .map((entry) => entry.item);
}

export function getCollectionCount(
  entries: LibraryEntry[],
  mediaType: MediaType,
  status: LibraryStatus
): number {
  let count = 0;
  for (const entry of entries) {
    if (entry.item.mediaType === mediaType && entry.status === status) {
      count += 1;
    }
  }
  return count;
}

export function getCollectionConfig(
  mediaType: MediaType,
  status: LibraryStatus
): { sectionTitle: string; card: CollectionCardConfig } | undefined {
  for (const section of LIBRARY_SECTIONS) {
    const match = section.cards.find(
      (card) => card.mediaType === mediaType && card.status === status
    );
    if (match) {
      return { sectionTitle: section.title, card: match };
    }
  }
  return undefined;
}
