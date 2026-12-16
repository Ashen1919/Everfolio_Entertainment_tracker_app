import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { colorScheme, useColorScheme } from 'nativewind';
import { useMemo, useSyncExternalStore } from 'react';
import { Appearance, type ColorSchemeName } from 'react-native';

import {
  getThemePalette,
  type ResolvedTheme,
  type ThemePalette,
} from '@/constants/theme';

export type AppearanceOption = 'dark' | 'light' | 'system';

export type DefaultSortOption =
  | 'recent'
  | 'title_asc'
  | 'title_desc'
  | 'year_desc'
  | 'year_asc'
  | 'rating_desc';

export const APPEARANCE_LABELS: Record<AppearanceOption, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
};

export const SORT_OPTION_LABELS: Record<DefaultSortOption, string> = {
  recent: 'Recently Added',
  title_asc: 'Title: A to Z',
  title_desc: 'Title: Z to A',
  year_desc: 'Release Year: Newest First',
  year_asc: 'Release Year: Oldest First',
  rating_desc: 'Highest Rated',
};

export const SORT_OPTION_SHORT_LABELS: Record<DefaultSortOption, string> = {
  recent: 'Recent',
  title_asc: 'A–Z',
  title_desc: 'Z–A',
  year_desc: 'Newest',
  year_asc: 'Oldest',
  rating_desc: 'Top Rated',
};

const STORAGE_KEYS = {
  appearance: 'everfolio.settings.appearance',
  defaultSort: 'everfolio.settings.defaultSort',
} as const;

interface SettingsState {
  appearance: AppearanceOption;
  defaultSort: DefaultSortOption;
  hydrated: boolean;
}

let state: SettingsState = {
  appearance: 'dark',
  defaultSort: 'recent',
  hydrated: false,
};

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function isAppearanceOption(value: string | null): value is AppearanceOption {
  return value === 'dark' || value === 'light' || value === 'system';
}

function isDefaultSortOption(
  value: string | null
): value is DefaultSortOption {
  return (
    value === 'recent' ||
    value === 'title_asc' ||
    value === 'title_desc' ||
    value === 'year_desc' ||
    value === 'year_asc' ||
    value === 'rating_desc'
  );
}

function applyNativeWindScheme(option: AppearanceOption) {
  try {
    colorScheme.set(option);
  } catch {
    // Ignore on SSR where window/document is unavailable
  }
}

let hydrationPromise: Promise<void> | null = null;

export function hydrateSettings(): Promise<void> {
  if (state.hydrated) {
    return Promise.resolve();
  }
  if (hydrationPromise) {
    return hydrationPromise;
  }

  hydrationPromise = (async () => {
    try {
      const [savedAppearance, savedSort] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.appearance),
        AsyncStorage.getItem(STORAGE_KEYS.defaultSort),
      ]);

      const nextAppearance = isAppearanceOption(savedAppearance)
        ? savedAppearance
        : state.appearance;
      const nextSort = isDefaultSortOption(savedSort)
        ? savedSort
        : state.defaultSort;

      state = {
        appearance: nextAppearance,
        defaultSort: nextSort,
        hydrated: true,
      };
      applyNativeWindScheme(nextAppearance);
      emitChange();
    } catch {
      state = { ...state, hydrated: true };
      emitChange();
    }
  })();

  return hydrationPromise;
}

export const settingsStore = {
  getSnapshot(): SettingsState {
    return state;
  },
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  setAppearance(appearance: AppearanceOption) {
    if (state.appearance !== appearance) {
      state = { ...state, appearance };
      applyNativeWindScheme(appearance);
      emitChange();
      AsyncStorage.setItem(STORAGE_KEYS.appearance, appearance).catch(() => {});
    }
  },
  setDefaultSort(defaultSort: DefaultSortOption) {
    if (state.defaultSort !== defaultSort) {
      state = { ...state, defaultSort };
      emitChange();
      AsyncStorage.setItem(STORAGE_KEYS.defaultSort, defaultSort).catch(
        () => {}
      );
    }
  },
};

export function useSettings(): SettingsState {
  return useSyncExternalStore(
    settingsStore.subscribe,
    settingsStore.getSnapshot,
    settingsStore.getSnapshot
  );
}

export function resolveTheme(
  preference: AppearanceOption,
  systemScheme: ColorSchemeName
): ResolvedTheme {
  if (preference === 'light') return 'light';
  if (preference === 'dark') return 'dark';
  return systemScheme === 'light' ? 'light' : 'dark';
}

export interface AppTheme {
  preference: AppearanceOption;
  resolvedTheme: ResolvedTheme;
  isDark: boolean;
  colors: ThemePalette;
}

export function useAppTheme(): AppTheme {
  const { appearance } = useSettings();
  const { colorScheme: nwColorScheme } = useColorScheme();

  const resolvedTheme: ResolvedTheme = useMemo(() => {
    if (appearance === 'light') return 'light';
    if (appearance === 'dark') return 'dark';
    const fallbackScheme = nwColorScheme ?? Appearance.getColorScheme();
    return fallbackScheme === 'light' ? 'light' : 'dark';
  }, [appearance, nwColorScheme]);

  const colors = useMemo(
    () => getThemePalette(resolvedTheme),
    [resolvedTheme]
  );

  return useMemo(
    () => ({
      preference: appearance,
      resolvedTheme,
      isDark: resolvedTheme === 'dark',
      colors,
    }),
    [appearance, resolvedTheme, colors]
  );
}

export function getAppMetadata() {
  const name = Constants.expoConfig?.name ?? 'Everfolio';
  const version = Constants.expoConfig?.version ?? '1.0.0';
  return { name, version };
}
