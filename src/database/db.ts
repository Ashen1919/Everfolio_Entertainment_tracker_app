import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'everfolio.db';
const CURRENT_SCHEMA_VERSION = 1;

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function migrateDatabase(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL;');

  const versionRow = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version;'
  );
  const currentVersion = versionRow?.user_version ?? 0;

  if (currentVersion < 1) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS collection_items (
        id TEXT PRIMARY KEY NOT NULL,
        provider_id INTEGER NOT NULL,
        media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv', 'game')),
        title TEXT NOT NULL,
        release_year INTEGER,
        genres_json TEXT,
        description TEXT NOT NULL DEFAULT '',
        poster_url TEXT NOT NULL DEFAULT '',
        backdrop_url TEXT NOT NULL DEFAULT '',
        rating REAL,
        status TEXT NOT NULL CHECK (status IN ('to_watch', 'to_play', 'in_progress', 'completed')),
        note TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        UNIQUE(provider_id, media_type)
      );

      CREATE INDEX IF NOT EXISTS idx_collection_media_status
        ON collection_items(media_type, status);

      CREATE INDEX IF NOT EXISTS idx_collection_updated_at
        ON collection_items(updated_at DESC);
    `);

    await db.execAsync(`PRAGMA user_version = ${CURRENT_SCHEMA_VERSION};`);
  }
}

export function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
      await migrateDatabase(db);
      return db;
    })();
  }
  return dbPromise;
}
