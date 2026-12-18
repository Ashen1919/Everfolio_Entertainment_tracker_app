import { useSyncExternalStore } from 'react';

import { getDefaultStatusForMediaType } from '@/constants/librarySections';
import {
  getAllCollectionEntries,
  removeCollectionItem,
  updateCollectionItemStatus,
  upsertCollectionItem,
} from '@/database/collectionRepository';
import type { LibraryEntry, LibraryStatus, MediaItem } from '@/types/media';

interface LibraryState {
  entries: LibraryEntry[];
  hydrated: boolean;
  error: string | null;
}

let state: LibraryState = {
  entries: [],
  hydrated: false,
  error: null,
};

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

let hydrationPromise: Promise<void> | null = null;

export function hydrateLibrary(): Promise<void> {
  if (state.hydrated) {
    return Promise.resolve();
  }
  if (hydrationPromise) {
    return hydrationPromise;
  }

  hydrationPromise = (async () => {
    try {
      const entries = await getAllCollectionEntries();
      state = {
        entries,
        hydrated: true,
        error: null,
      };
      emitChange();
    } catch (err) {
      state = {
        ...state,
        hydrated: true,
        error:
          err instanceof Error
            ? err.message
            : 'Unable to load your local library.',
      };
      emitChange();
    }
  })();

  return hydrationPromise;
}

export const libraryStore = {
  getSnapshot(): LibraryState {
    return state;
  },
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  async addOrUpdateItem(
    item: MediaItem,
    status?: LibraryStatus,
    note?: string
  ): Promise<void> {
    const resolvedStatus =
      status ?? getDefaultStatusForMediaType(item.mediaType);
    const previousEntries = state.entries;

    const nextEntry: LibraryEntry = {
      item,
      status: resolvedStatus,
      note,
    };

    const filtered = previousEntries.filter(
      (entry) => entry.item.id !== item.id
    );
    state = {
      ...state,
      entries: [nextEntry, ...filtered],
      error: null,
    };
    emitChange();

    try {
      await upsertCollectionItem(item, resolvedStatus, note);
    } catch (err) {
      state = {
        ...state,
        entries: previousEntries,
        error:
          err instanceof Error
            ? err.message
            : 'Failed to save item to local library.',
      };
      emitChange();
    }
  },

  async updateStatus(itemId: string, status: LibraryStatus): Promise<void> {
    const previousEntries = state.entries;
    const target = previousEntries.find((entry) => entry.item.id === itemId);
    if (!target) {
      return;
    }

    const updatedEntry: LibraryEntry = { ...target, status };
    state = {
      ...state,
      entries: [
        updatedEntry,
        ...previousEntries.filter((entry) => entry.item.id !== itemId),
      ],
      error: null,
    };
    emitChange();

    try {
      await updateCollectionItemStatus(itemId, status);
    } catch (err) {
      state = {
        ...state,
        entries: previousEntries,
        error:
          err instanceof Error
            ? err.message
            : 'Failed to update item status.',
      };
      emitChange();
    }
  },

  async removeItem(itemId: string): Promise<void> {
    const previousEntries = state.entries;
    state = {
      ...state,
      entries: previousEntries.filter((entry) => entry.item.id !== itemId),
      error: null,
    };
    emitChange();

    try {
      await removeCollectionItem(itemId);
    } catch (err) {
      state = {
        ...state,
        entries: previousEntries,
        error:
          err instanceof Error
            ? err.message
            : 'Failed to remove item from local library.',
      };
      emitChange();
    }
  },

  async toggleItem(item: MediaItem): Promise<void> {
    const exists = state.entries.some((entry) => entry.item.id === item.id);
    if (exists) {
      await libraryStore.removeItem(item.id);
      return;
    }
    await libraryStore.addOrUpdateItem(item);
  },
};

export function useLibrary(): LibraryState {
  return useSyncExternalStore(
    libraryStore.subscribe,
    libraryStore.getSnapshot,
    libraryStore.getSnapshot
  );
}
