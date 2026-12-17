import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  ArrowUpDown,
  Clapperboard,
  Gamepad2,
  Search,
  Tv,
  X,
} from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MediaCard } from '@/components/media/MediaCard';
import {
  getCollectionConfig,
  getCollectionItems,
} from '@/constants/librarySections';
import { useLibrary } from '@/store/libraryStore';
import {
  type DefaultSortOption,
  SORT_OPTION_SHORT_LABELS,
  useAppTheme,
  useSettings,
} from '@/store/settingsStore';
import type { LibraryStatus, MediaItem, MediaType } from '@/types/media';

const SORT_ORDER: DefaultSortOption[] = [
  'recent',
  'title_asc',
  'title_desc',
  'year_desc',
  'year_asc',
  'rating_desc',
];

const EMPTY_ICONS: Record<MediaType, typeof Clapperboard> = {
  movie: Clapperboard,
  tv: Tv,
  game: Gamepad2,
};

function isMediaType(value: string | undefined): value is MediaType {
  return value === 'movie' || value === 'tv' || value === 'game';
}

function isLibraryStatus(value: string | undefined): value is LibraryStatus {
  return (
    value === 'to_watch' ||
    value === 'to_play' ||
    value === 'in_progress' ||
    value === 'completed'
  );
}

export default function LibraryCollectionScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { width: screenWidth } = useWindowDimensions();
  const { mediaType: rawMediaType, status: rawStatus } = useLocalSearchParams<{
    mediaType?: string;
    status?: string;
  }>();

  const mediaType: MediaType = isMediaType(rawMediaType)
    ? rawMediaType
    : 'movie';
  const status: LibraryStatus = isLibraryStatus(rawStatus)
    ? rawStatus
    : 'to_watch';

  const { defaultSort } = useSettings();
  const { entries: libraryEntries } = useLibrary();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<DefaultSortOption>(defaultSort);
  const [showSearch, setShowSearch] = useState(false);

  const config = useMemo(
    () => getCollectionConfig(mediaType, status),
    [mediaType, status]
  );

  const rawItems = useMemo(
    () => getCollectionItems(libraryEntries, mediaType, status),
    [libraryEntries, mediaType, status]
  );

  const items = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const filtered = trimmed
      ? rawItems.filter((item) => item.title.toLowerCase().includes(trimmed))
      : rawItems;

    if (sortBy === 'recent') {
      // Preserve insertion order (most recently added items first when reversed)
      return [...filtered].reverse();
    }

    return [...filtered].sort((a, b) => {
      if (sortBy === 'title_desc') {
        return b.title.localeCompare(a.title);
      }
      if (sortBy === 'year_desc') {
        return (b.releaseYear ?? 0) - (a.releaseYear ?? 0);
      }
      if (sortBy === 'year_asc') {
        return (a.releaseYear ?? 0) - (b.releaseYear ?? 0);
      }
      if (sortBy === 'rating_desc') {
        return (b.rating ?? -1) - (a.rating ?? -1);
      }
      return a.title.localeCompare(b.title);
    });
  }, [query, rawItems, sortBy]);

  // 16px horizontal padding on each side (32) + two 12px gaps (24) = 56
  const cardWidth = Math.floor((screenWidth - 56) / 3);

  const handleCycleSort = useCallback(() => {
    setSortBy((prev) => {
      const nextIndex = (SORT_ORDER.indexOf(prev) + 1) % SORT_ORDER.length;
      return SORT_ORDER[nextIndex];
    });
  }, []);

  const handleToggleSearch = useCallback(() => {
    setShowSearch((prev) => {
      if (prev) {
        setQuery('');
      }
      return !prev;
    });
  }, []);

  const handleMediaPress = useCallback(
    (item: MediaItem) => {
      router.push({
        pathname: '/media/[id]',
        params: { id: item.id },
      });
    },
    [router]
  );

  const renderItem = useCallback(
    ({ item }: { item: MediaItem }) => (
      <MediaCard item={item} width={cardWidth} onPress={handleMediaPress} />
    ),
    [cardWidth, handleMediaPress]
  );

  const EmptyIcon = EMPTY_ICONS[mediaType];
  const title = config?.card.mediaLabel ?? 'Collection';
  const statusLabel = config?.card.statusLabel ?? status;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <View className="flex-1 flex-row items-center pr-2">
          <Pressable
            onPress={() => router.back()}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-10 w-10 items-center justify-center rounded-full bg-surface active:opacity-80"
          >
            <ArrowLeft
              size={20}
              color={colors.textPrimary}
              strokeWidth={2}
            />
          </Pressable>

          <View className="ml-3 flex-1">
            <View className="flex-row items-center gap-2">
              <Text
                numberOfLines={1}
                className="text-[20px] font-bold tracking-tight text-text-primary"
              >
                {title}
              </Text>
              <View
                style={{ backgroundColor: colors.accentSoft }}
                className="rounded-md px-2 py-0.5"
              >
                <Text className="text-[11px] font-semibold text-accent">
                  {statusLabel}
                </Text>
              </View>
            </View>
            <Text className="mt-0.5 text-[12px] text-text-secondary">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-1.5">
          <Pressable
            onPress={handleCycleSort}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={`Sort by ${SORT_OPTION_SHORT_LABELS[sortBy]}`}
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            }}
            className="h-9 flex-row items-center gap-1.5 rounded-full px-3 active:opacity-80"
          >
            <ArrowUpDown
              size={14}
              color={colors.accent}
              strokeWidth={2}
            />
            <Text className="text-[12px] font-semibold text-text-primary">
              {SORT_OPTION_SHORT_LABELS[sortBy]}
            </Text>
          </Pressable>

          <Pressable
            onPress={handleToggleSearch}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Search collection"
            style={
              showSearch
                ? { backgroundColor: colors.accentSoft }
                : undefined
            }
            className="h-9 w-9 items-center justify-center rounded-full active:bg-surface"
          >
            <Search
              size={19}
              color={
                showSearch ? colors.accent : colors.textPrimary
              }
              strokeWidth={2}
            />
          </Pressable>
        </View>
      </View>

      {showSearch ? (
        <View className="px-4 pb-3">
          <View
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            }}
            className="h-11 flex-row items-center rounded-xl px-3"
          >
            <Search
              size={17}
              color={colors.textMuted}
              strokeWidth={2}
            />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={`Search ${title.toLowerCase()}...`}
              placeholderTextColor={colors.textMuted}
              selectionColor={colors.accent}
              autoFocus
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              className="ml-2.5 flex-1 text-[14px] text-text-primary"
            />
            {query.length > 0 ? (
              <Pressable
                onPress={() => setQuery('')}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                className="h-6 w-6 items-center justify-center rounded-full active:bg-surface-elevated"
              >
                <X
                  size={15}
                  color={colors.textSecondary}
                  strokeWidth={2}
                />
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : null}

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 6,
          paddingBottom: 32,
          gap: 16,
          flexGrow: 1,
        }}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center px-6 pb-12">
            <View
              style={{ backgroundColor: colors.accentSoft }}
              className="mb-3.5 h-14 w-14 items-center justify-center rounded-2xl"
            >
              <EmptyIcon
                size={26}
                color={colors.accent}
                strokeWidth={2}
              />
            </View>
            <Text className="text-center text-base font-semibold text-text-primary">
              {query.trim()
                ? 'No matching titles'
                : `No ${title.toLowerCase()} in ${statusLabel}`}
            </Text>
            <Text className="mt-1.5 max-w-[260px] text-center text-sm leading-5 text-text-secondary">
              {query.trim()
                ? 'Try a different search term or clear your filter.'
                : `Items you mark as "${statusLabel}" will appear here.`}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
