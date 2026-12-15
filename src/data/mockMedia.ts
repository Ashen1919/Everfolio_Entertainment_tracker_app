import type { LibraryEntry, MediaItem } from '@/types/media';

/**
 * Centralized placeholder artwork URLs and mock media collections.
 * Using distinct seeded placeholder images per item so every hero backdrop,
 * movie poster, TV show poster, and game cover has unique artwork.
 * Can be replaced directly with TMDB / RAWG / SQLite data later.
 */
const backdrop = (seed: string) =>
  `https://picsum.photos/seed/${seed}-backdrop/1280/720`;

const poster = (seed: string) =>
  `https://picsum.photos/seed/${seed}-poster/400/600`;

export const FEATURED_MEDIA: MediaItem[] = [
  {
    id: 'movie-dune-part-two',
    title: 'Dune: Part Two',
    mediaType: 'movie',
    releaseYear: 2024,
    genres: ['Sci-Fi', 'Adventure'],
    description:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    backdropUrl: backdrop('everfolio-dune-part-two'),
    posterUrl: poster('everfolio-dune-part-two'),
    rating: 8.6,
  },
  {
    id: 'tv-severance',
    title: 'Severance',
    mediaType: 'tv',
    releaseYear: 2022,
    genres: ['Sci-Fi', 'Thriller'],
    description:
      'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.',
    backdropUrl: backdrop('everfolio-severance'),
    posterUrl: poster('everfolio-severance'),
    rating: 8.7,
  },
  {
    id: 'game-elden-ring',
    title: 'Elden Ring',
    mediaType: 'game',
    releaseYear: 2022,
    genres: ['Action RPG', 'Dark Fantasy'],
    description:
      'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
    backdropUrl: backdrop('everfolio-elden-ring'),
    posterUrl: poster('everfolio-elden-ring'),
    rating: 9.5,
  },
  {
    id: 'tv-arcane',
    title: 'Arcane',
    mediaType: 'tv',
    releaseYear: 2021,
    genres: ['Animation', 'Drama'],
    description:
      'Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies and clashing convictions.',
    backdropUrl: backdrop('everfolio-arcane'),
    posterUrl: poster('everfolio-arcane'),
    rating: 9.0,
  },
];

export const TRENDING_MOVIES: MediaItem[] = [
  {
    id: 'movie-dune-part-two',
    title: 'Dune: Part Two',
    mediaType: 'movie',
    releaseYear: 2024,
    genres: ['Sci-Fi', 'Adventure'],
    description:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    backdropUrl: backdrop('everfolio-dune-part-two'),
    posterUrl: poster('everfolio-dune-part-two'),
    rating: 8.6,
  },
  {
    id: 'movie-spider-verse',
    title: 'Spider-Man: Across the Spider-Verse',
    mediaType: 'movie',
    releaseYear: 2023,
    genres: ['Animation', 'Action'],
    description:
      'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    backdropUrl: backdrop('everfolio-spider-verse'),
    posterUrl: poster('everfolio-spider-verse'),
    rating: 8.6,
  },
  {
    id: 'movie-oppenheimer',
    title: 'Oppenheimer',
    mediaType: 'movie',
    releaseYear: 2023,
    genres: ['Biography', 'Drama'],
    description:
      'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    backdropUrl: backdrop('everfolio-oppenheimer'),
    posterUrl: poster('everfolio-oppenheimer'),
    rating: 8.3,
  },
  {
    id: 'movie-blade-runner-2049',
    title: 'Blade Runner 2049',
    mediaType: 'movie',
    releaseYear: 2017,
    genres: ['Sci-Fi', 'Neo-Noir'],
    description:
      'Young Blade Runner K’s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.',
    backdropUrl: backdrop('everfolio-blade-runner-2049'),
    posterUrl: poster('everfolio-blade-runner-2049'),
    rating: 8.0,
  },
  {
    id: 'movie-poor-things',
    title: 'Poor Things',
    mediaType: 'movie',
    releaseYear: 2023,
    genres: ['Comedy', 'Sci-Fi'],
    description:
      'An account of the fantastical evolution of Bella Baxter, a young woman brought back to life by an unorthodox scientist.',
    backdropUrl: backdrop('everfolio-poor-things'),
    posterUrl: poster('everfolio-poor-things'),
    rating: 7.9,
  },
  {
    id: 'movie-arrival',
    title: 'Arrival',
    mediaType: 'movie',
    releaseYear: 2016,
    genres: ['Sci-Fi', 'Mystery'],
    description:
      'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.',
    backdropUrl: backdrop('everfolio-arrival'),
    posterUrl: poster('everfolio-arrival'),
    rating: 7.9,
  },
];

export const TRENDING_TV_SHOWS: MediaItem[] = [
  {
    id: 'tv-severance',
    title: 'Severance',
    mediaType: 'tv',
    releaseYear: 2022,
    genres: ['Sci-Fi', 'Thriller'],
    description:
      'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.',
    backdropUrl: backdrop('everfolio-severance'),
    posterUrl: poster('everfolio-severance'),
    rating: 8.7,
  },
  {
    id: 'tv-shogun',
    title: 'Shōgun',
    mediaType: 'tv',
    releaseYear: 2024,
    genres: ['Drama', 'History'],
    description:
      'When a mysterious European ship is found marooned in a nearby fishing village, Lord Yoshii Toranaga discovers secrets that could tip the scales of power.',
    backdropUrl: backdrop('everfolio-shogun'),
    posterUrl: poster('everfolio-shogun'),
    rating: 8.6,
  },
  {
    id: 'tv-the-bear',
    title: 'The Bear',
    mediaType: 'tv',
    releaseYear: 2022,
    genres: ['Drama', 'Comedy'],
    description:
      'A young chef from the fine dining world returns to Chicago to run his family sandwich shop after a heartbreaking death.',
    backdropUrl: backdrop('everfolio-the-bear'),
    posterUrl: poster('everfolio-the-bear'),
    rating: 8.6,
  },
  {
    id: 'tv-andor',
    title: 'Andor',
    mediaType: 'tv',
    releaseYear: 2022,
    genres: ['Sci-Fi', 'Action'],
    description:
      'In an era filled with danger, deception and intrigue, Cassian Andor embarks on a path that is destined to turn him into a rebel hero.',
    backdropUrl: backdrop('everfolio-andor'),
    posterUrl: poster('everfolio-andor'),
    rating: 8.4,
  },
  {
    id: 'tv-fallout',
    title: 'Fallout',
    mediaType: 'tv',
    releaseYear: 2024,
    genres: ['Sci-Fi', 'Adventure'],
    description:
      'In a future, post-apocalyptic Los Angeles brought about by nuclear decimation, citizens must live in underground bunkers.',
    backdropUrl: backdrop('everfolio-fallout'),
    posterUrl: poster('everfolio-fallout'),
    rating: 8.4,
  },
  {
    id: 'tv-arcane',
    title: 'Arcane',
    mediaType: 'tv',
    releaseYear: 2021,
    genres: ['Animation', 'Drama'],
    description:
      'Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies.',
    backdropUrl: backdrop('everfolio-arcane'),
    posterUrl: poster('everfolio-arcane'),
    rating: 9.0,
  },
];

export const TRENDING_GAMES: MediaItem[] = [
  {
    id: 'game-elden-ring',
    title: 'Elden Ring',
    mediaType: 'game',
    releaseYear: 2022,
    genres: ['Action RPG', 'Dark Fantasy'],
    description:
      'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord.',
    backdropUrl: backdrop('everfolio-elden-ring'),
    posterUrl: poster('everfolio-elden-ring'),
    rating: 9.5,
  },
  {
    id: 'game-baldurs-gate-3',
    title: "Baldur's Gate 3",
    mediaType: 'game',
    releaseYear: 2023,
    genres: ['CRPG', 'Fantasy'],
    description:
      'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival.',
    backdropUrl: backdrop('everfolio-bg3'),
    posterUrl: poster('everfolio-bg3'),
    rating: 9.6,
  },
  {
    id: 'game-alan-wake-2',
    title: 'Alan Wake 2',
    mediaType: 'game',
    releaseYear: 2023,
    genres: ['Survival Horror', 'Mystery'],
    description:
      'A string of ritualistic murders threatens Bright Falls, pulling FBI agent Saga Anderson and writer Alan Wake into twin realities.',
    backdropUrl: backdrop('everfolio-alan-wake-2'),
    posterUrl: poster('everfolio-alan-wake-2'),
    rating: 9.0,
  },
  {
    id: 'game-hades-2',
    title: 'Hades II',
    mediaType: 'game',
    releaseYear: 2024,
    genres: ['Roguelike', 'Action'],
    description:
      'Battle beyond the Underworld using dark sorcery to take on the Titan of Time in a bewitching sequel.',
    backdropUrl: backdrop('everfolio-hades-2'),
    posterUrl: poster('everfolio-hades-2'),
    rating: 9.2,
  },
  {
    id: 'game-cyberpunk-phantom-liberty',
    title: 'Cyberpunk 2077: Phantom Liberty',
    mediaType: 'game',
    releaseYear: 2023,
    genres: ['Action RPG', 'Cyberpunk'],
    description:
      'A spy-thriller adventure set in the dangerous district of Dogtown in Night City.',
    backdropUrl: backdrop('everfolio-cyberpunk-pl'),
    posterUrl: poster('everfolio-cyberpunk-pl'),
    rating: 8.9,
  },
  {
    id: 'game-zelda-totk',
    title: 'Tears of the Kingdom',
    mediaType: 'game',
    releaseYear: 2023,
    genres: ['Action-Adventure'],
    description:
      'Explore the vast land and skies of Hyrule as Link uncovers the truth behind the Upheaval.',
    backdropUrl: backdrop('everfolio-zelda-totk'),
    posterUrl: poster('everfolio-zelda-totk'),
    rating: 9.6,
  },
];

export const ALL_MOCK_MEDIA: MediaItem[] = [
  ...FEATURED_MEDIA,
  ...TRENDING_MOVIES,
  ...TRENDING_TV_SHOWS,
  ...TRENDING_GAMES,
].filter(
  (item, index, self) => self.findIndex((other) => other.id === item.id) === index
);

/**
 * Mock user library entries.
 * Only uncompleted items (`to_watch` or `to_play`) are eligible for "Your Next Adventure".
 */
export const USER_LIBRARY_ENTRIES: LibraryEntry[] = [
  {
    item: TRENDING_GAMES[2], // Alan Wake 2
    status: 'to_play',
    note: 'Waiting in your collection.',
  },
  {
    item: TRENDING_MOVIES[3], // Blade Runner 2049
    status: 'to_watch',
    note: 'Waiting in your collection.',
  },
];

export function findMockMediaById(id: string): MediaItem | undefined {
  return ALL_MOCK_MEDIA.find((item) => item.id === id);
}
