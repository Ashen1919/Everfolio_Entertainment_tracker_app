import { getDefaultStatusForMediaType } from '@/constants/librarySections';
import type { LibraryEntry, LibraryStatus, MediaItem, MediaType } from '@/types/media';

import { getDatabase } from './db';

interface CollectionRow {
  id: string;
  provider_id: number;
  media_type: MediaType;
  title: string;
  release_year: number | null;
  genres_json: string | null;
  description: string;
  poster_url: string;
  backdrop_url: string;
  rating: number | null;
  status: LibraryStatus;
  note: string | null;
  created_at: number;
  updated_at: number;
}

function parseGenres(genresJson: string | null): string[] | undefined {
  if (!genresJson) {
    return undefined;
  }
  try {
    const parsed: unknown = JSON.parse(genresJson);
    if (Array.isArray(parsed)) {
      const valid = parsed.filter((v): v is string => typeof v === 'string');
      return valid.length > 0 ? valid : undefined;
    }
  } catch {
    // Ignore malformed JSON
  }
  return undefined;
}

function extractProviderId(item: MediaItem): number {
  if (typeof item.providerId === 'number' && Number.isFinite(item.providerId)) {
    return item.providerId;
  }
  const colonIdx = item.id.indexOf(':');
  if (colonIdx !== -1) {
    const parsed = Number(item.id.slice(colonIdx + 1));
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  // Deterministic fallback hash for non-numeric IDs
  let hash = 0;
  for (let i = 0; i < item.id.length; i += 1) {
    hash = (hash * 31 + item.id.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function mapRowToLibraryEntry(row: CollectionRow): LibraryEntry {
  return {
    item: {
      id: row.id,
      providerId: row.provider_id,
      mediaType: row.media_type,
      title: row.title,
      releaseYear: row.release_year ?? undefined,
      genres: parseGenres(row.genres_json),
      description: row.description,
      posterUrl: row.poster_url,
      backdropUrl: row.backdrop_url,
      rating: row.rating ?? undefined,
    },
    status: row.status,
    note: row.note ?? undefined,
  };
}

export async function getAllCollectionEntries(): Promise<LibraryEntry[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<CollectionRow>(
    `SELECT * FROM collection_items ORDER BY updated_at DESC;`
  );
  return rows.map(mapRowToLibraryEntry);
}

export async function upsertCollectionItem(
  item: MediaItem,
  status?: LibraryStatus,
  note?: string
): Promise<LibraryEntry> {
  const db = await getDatabase();
  const now = Date.now();
  const resolvedStatus = status ?? getDefaultStatusForMediaType(item.mediaType);
  const providerId = extractProviderId(item);
  const genresJson =
    item.genres && item.genres.length > 0 ? JSON.stringify(item.genres) : null;

  await db.runAsync(
    `INSERT INTO collection_items (
      id,
      provider_id,
      media_type,
      title,
      release_year,
      genres_json,
      description,
      poster_url,
      backdrop_url,
      rating,
      status,
      note,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(provider_id, media_type) DO UPDATE SET
      id = excluded.id,
      title = excluded.title,
      release_year = excluded.release_year,
      genres_json = excluded.genres_json,
      description = excluded.description,
      poster_url = excluded.poster_url,
      backdrop_url = excluded.backdrop_url,
      rating = excluded.rating,
      status = excluded.status,
      note = COALESCE(excluded.note, collection_items.note),
      updated_at = excluded.updated_at;`,
    [
      item.id,
      providerId,
      item.mediaType,
      item.title,
      item.releaseYear ?? null,
      genresJson,
      item.description ?? '',
      item.posterUrl ?? '',
      item.backdropUrl ?? '',
      item.rating ?? null,
      resolvedStatus,
      note ?? null,
      now,
      now,
    ]
  );

  return {
    item: { ...item, providerId },
    status: resolvedStatus,
    note,
  };
}

export async function updateCollectionItemStatus(
  itemId: string,
  status: LibraryStatus
): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    `UPDATE collection_items SET status = ?, updated_at = ? WHERE id = ?;`,
    [status, Date.now(), itemId]
  );
}

export async function removeCollectionItem(itemId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(`DELETE FROM collection_items WHERE id = ?;`, [itemId]);
}
