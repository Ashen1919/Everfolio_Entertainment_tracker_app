import { useLocalSearchParams, useRouter } from 'expo-router';
import { RotateCcw, Search, X } from 'lucide-react-native';
import {
  type ComponentRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  type ListRenderItemInfo,
  Platform,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SearchVectorIllustration } from '@/components/discover/SearchVectorIllustration';
import { MediaCard } from '@/components/media/MediaCard';
import { PaginatedListFooter } from '@/components/media/PaginatedListFooter';
import { usePaginatedMedia } from '@/hooks/queries/usePaginatedMedia';
import { useInfiniteSearchMedia } from '@/hooks/queries/useSearchMedia';
import { useInfiniteTrendingMedia } from '@/hooks/queries/useTrendingMedia';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useAppTheme } from '@/store/settingsStore';
import type { MediaItem, MediaType } from '@/types/media';
import { mapApiMediaToMediaItem } from '@/utils/mediaImages';

const CATEGORY_OPTIONS: { key: MediaType; label: string }[] = [
  { key: 'movie', label: 'Movies' },
  { key: 'tv', label: 'TV Shows' },
  { key: 'game', label: 'Games' },
];

const GRID_HORIZONTAL_PADDING = 16;
const GRID_COLUMN_GAP = 12;

function isMediaType(value: unknown): value is MediaType {
  return value === 'movie' || value === 'tv' || value === 'game';
}

function getGridColumns(screenWidth: number): number {
  if (screenWidth < 360) return 2;
  if (screenWidth >= 768) return 4;
  return 3;
}

export default function DiscoverScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { width: screenWidth } = useWindowDimensions();
  const { focusSearch, category } = useLocalSearchParams<{
    focusSearch?: string;
    category?: string;
  }>();

  const [activeCategory, setActiveCategory] = useState<MediaType>(
    isMediaType(category) ? category : 'movie'
  );
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const debouncedQuery = useDebouncedValue(query);
  const trimmedSearch = debouncedQuery.trim();
  const isSearchMode = trimmedSearch.length > 0;

  useEffect(() => {
    if (isMediaType(category)) {
      setActiveCategory(category);
    }
  }, [category]);

  useEffect(() => {
    if (focusSearch !== 'true') {
      return;
    }

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    return () => clearTimeout(timer);
  }, [focusSearch]);

  const trendingQuery = useInfiniteTrendingMedia(
    activeCategory,
    !isSearchMode
  );
  const searchQuery = useInfiniteSearchMedia(
    activeCategory,
    trimmedSearch,
    isSearchMode
  );

  const activeController = usePaginatedMedia(
    isSearchMode ? searchQuery : trendingQuery
  );

  const gridItems = useMemo(
    () =>
      activeController.items.map((item) =>
        mapApiMediaToMediaItem(item, 'card')
      ),
    [activeController.items]
  );

  const numColumns = getGridColumns(screenWidth);
  const cardWidth = useMemo(() => {
    const totalGaps = GRID_COLUMN_GAP * (numColumns - 1);
    return Math.floor(
      (screenWidth - GRID_HORIZONTAL_PADDING * 2 - totalGaps) / numColumns
    );
  }, [numColumns, screenWidth]);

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
    ({ item }: ListRenderItemInfo<MediaItem>) => (
      <MediaCard item={item} width={cardWidth} onPress={handleMediaPress} />
    ),
    [cardWidth, handleMediaPress]
  );

  const keyExtractor = useCallback((item: MediaItem) => item.id, []);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="px-4 pb-3 pt-3">
        <Text
          accessibilityRole="header"
          className="text-[28px] font-bold tracking-tight text-text-primary"
        >
          Discover
        </Text>

        {/* Search Input */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderColor: isFocused ? colors.accent : colors.borderSubtle,
            borderWidth: 1,
          }}
          className="mt-3.5 h-12 flex-row items-center rounded-2xl px-3.5"
        >
          <Search
            size={19}
            color={isFocused ? colors.accent : colors.textMuted}
            strokeWidth={2}
          />

          <TextInput
            ref={inputRef}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search Movies, TV Shows and Games"
            placeholderTextColor={colors.textMuted}
            selectionColor={colors.accent}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Search Movies, TV Shows and Games"
            className="ml-2.5 flex-1 text-[15px] text-text-primary"
          />

          {query.length > 0 ? (
            <Pressable
              onPress={() => setQuery('')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              className="ml-1.5 h-7 w-7 items-center justify-center rounded-full active:bg-surface-elevated"
            >
              <X size={16} color={colors.textSecondary} strokeWidth={2} />
            </Pressable>
          ) : null}
        </View>

        {/* Category Tabs */}
        <View className="mt-3 flex-row items-center gap-2">
          {CATEGORY_OPTIONS.map((option) => {
            const isSelected = activeCategory === option.key;
            return (
              <Pressable
                key={option.key}
                onPress={() => setActiveCategory(option.key)}
                accessibilityRole="tab"
                accessibilityState={{ selected: isSelected }}
                style={{
                  backgroundColor: isSelected ? colors.accent : colors.surface,
                  borderColor: isSelected ? colors.accent : colors.borderSubtle,
                  borderWidth: 1,
                }}
                className="rounded-full px-4 py-1.5 active:opacity-80"
              >
                <Text
                  style={{
                    color: isSelected ? '#FFFFFF' : colors.textSecondary,
                  }}
                  className="text-[13px] font-semibold"
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Main Content */}
      {activeController.isInitialLoading ? (
        <View className="flex-1 items-center justify-center px-6">
          <ActivityIndicator size="large" color={colors.accent} />
          <Text className="mt-3 text-sm text-text-secondary">
            {isSearchMode ? 'Searching...' : 'Loading trending titles...'}
          </Text>
        </View>
      ) : activeController.isInitialError ? (
        <View className="flex-1 items-center justify-center px-6 pb-10">
          <Text className="text-center text-base font-semibold text-text-primary">
            Something went wrong
          </Text>
          <Text className="mt-1.5 max-w-[280px] text-center text-sm leading-5 text-text-secondary">
            {activeController.error?.message ??
              'Unable to load results. Please check your connection and try again.'}
          </Text>
          <Pressable
            onPress={activeController.retry}
            accessibilityRole="button"
            accessibilityLabel="Retry loading results"
            style={{ backgroundColor: colors.accent }}
            className="mt-4 flex-row items-center gap-2 rounded-full px-5 py-2.5 active:opacity-85"
          >
            <RotateCcw size={15} color="#FFFFFF" strokeWidth={2} />
            <Text className="text-sm font-semibold text-white">Try Again</Text>
          </Pressable>
        </View>
      ) : gridItems.length === 0 ? (
        <Pressable
          onPress={Keyboard.dismiss}
          className="flex-1 items-center justify-center px-6 pb-10"
        >
          <SearchVectorIllustration size={200} />
          <Text className="mt-4 text-center text-base font-semibold text-text-primary">
            {isSearchMode ? 'No results found' : 'Nothing trending right now'}
          </Text>
          <Text className="mt-1.5 max-w-[260px] text-center text-sm leading-5 text-text-secondary">
            {isSearchMode
              ? `No matches for "${trimmedSearch}". Try another title or category.`
              : 'Pull down or switch categories to explore more.'}
          </Text>
        </Pressable>
      ) : (
        <FlatList
          key={`grid-${numColumns}`}
          data={gridItems}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          numColumns={numColumns}
          columnWrapperStyle={{ gap: GRID_COLUMN_GAP }}
          contentContainerStyle={{
            paddingHorizontal: GRID_HORIZONTAL_PADDING,
            paddingTop: 6,
            paddingBottom: 28,
            gap: 16,
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          onEndReached={activeController.loadMore}
          onEndReachedThreshold={0.4}
          refreshControl={
            <RefreshControl
              refreshing={activeController.isRefreshing}
              onRefresh={activeController.refresh}
              tintColor={colors.accent}
              colors={[colors.accent]}
            />
          }
          ListFooterComponent={
            <PaginatedListFooter
              isLoadingMore={activeController.isLoadingMore}
              isLoadMoreError={activeController.isLoadMoreError}
              onRetry={activeController.retry}
            />
          }
          initialNumToRender={12}
          maxToRenderPerBatch={12}
          windowSize={5}
          removeClippedSubviews={Platform.OS === 'android'}
        />
      )}
    </SafeAreaView>
  );
}
