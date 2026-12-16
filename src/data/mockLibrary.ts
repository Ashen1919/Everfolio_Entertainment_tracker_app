import {
  TRENDING_GAMES,
  TRENDING_MOVIES,
  TRENDING_TV_SHOWS,
  USER_LIBRARY_ENTRIES,
} from '@/data/mockMedia';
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

/**
 * Activity-based sections rendered on the Library tab in exact order.
 */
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

/**
 * Mock library collection used until SQLite persistence is wired in.
 * Extends USER_LIBRARY_ENTRIES so Home and Library stay consistent.
 */
export const MOCK_LIBRARY_ENTRIES: LibraryEntry[] = [
  ...USER_LIBRARY_ENTRIES,
  // Watchlist & Backlog
  {
    item: TRENDING_MOVIES[4], // Poor Things
    status: 'to_watch',
  },
  {
    item: TRENDING_MOVIES[5], // Arrival
    status: 'to_watch',
  },
  {
    item: TRENDING_TV_SHOWS[1], // Shogun
    status: 'to_watch',
  },
  {
    item: TRENDING_TV_SHOWS[3], // Andor
    status: 'to_watch',
  },
  {
    item: TRENDING_GAMES[3], // Hades II
    status: 'to_play',
  },
  // In Progress (Movies intentionally 0 to demonstrate empty state)
  {
    item: TRENDING_TV_SHOWS[0], // Severance
    status: 'in_progress',
  },
  {
    item: TRENDING_TV_SHOWS[2], // The Bear
    status: 'in_progress',
  },
  {
    item: TRENDING_GAMES[1], // Baldur's Gate 3
    status: 'in_progress',
  },
  // The Archive / Completed
  {
    item: TRENDING_MOVIES[0], // Dune: Part Two
    status: 'completed',
  },
  {
    item: TRENDING_MOVIES[1], // Spider-Man: Across the Spider-Verse
    status: 'completed',
  },
  {
    item: TRENDING_MOVIES[2], // Oppenheimer
    status: 'completed',
  },
  {
    item: TRENDING_TV_SHOWS[4], // Fallout
    status: 'completed',
  },
  {
    item: TRENDING_TV_SHOWS[5], // Arcane
    status: 'completed',
  },
  {
    item: TRENDING_GAMES[0], // Elden Ring
    status: 'completed',
  },
  {
    item: TRENDING_GAMES[4], // Cyberpunk 2077: Phantom Liberty
    status: 'completed',
  },
  {
    item: TRENDING_GAMES[5], // The Legend of Zelda: Tears of the Kingdom
    status: 'completed',
  },
];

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
