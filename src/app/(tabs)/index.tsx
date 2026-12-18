import { useRouter } from 'expo-router';
import { RotateCcw } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { HeroCarousel } from '@/components/home/HeroCarousel';
import { HomeHeader } from '@/components/home/HomeHeader';
import { SectionHeader } from '@/components/home/SectionHeader';
import { YourNextAdventure } from '@/components/home/YourNextAdventure';
import { MediaCarousel } from '@/components/media/MediaCarousel';
import { useTrendingMedia } from '@/hooks/queries/useTrendingMedia';
import { libraryStore, useLibrary } from '@/store/libraryStore';
import { useAppTheme } from '@/store/settingsStore';
import type { MediaItem, MediaType } from '@/types/media';
import { mapApiMediaToMediaItem } from '@/utils/mediaImages';

const HOME_CAROUSEL_LIMIT = 10;

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { height: screenHeight } = useWindowDimensions();

  const { entries: libraryEntries } = useLibrary();

  const moviesQuery = useTrendingMedia('movie');
  const tvQuery = useTrendingMedia('tv');
  const gamesQuery = useTrendingMedia('game');

  const trendingMovies = useMemo(
    () =>
      (moviesQuery.data?.items ?? [])
        .slice(0, HOME_CAROUSEL_LIMIT)
        .map((item) => mapApiMediaToMediaItem(item, 'card')),
    [moviesQuery.data?.items]
  );

  const trendingTvShows = useMemo(
    () =>
      (tvQuery.data?.items ?? [])
        .slice(0, HOME_CAROUSEL_LIMIT)
        .map((item) => mapApiMediaToMediaItem(item, 'card')),
    [tvQuery.data?.items]
  );

  const trendingGames = useMemo(
    () =>
      (gamesQuery.data?.items ?? [])
        .slice(0, HOME_CAROUSEL_LIMIT)
        .map((item) => mapApiMediaToMediaItem(item, 'card')),
    [gamesQuery.data?.items]
  );

  const featuredItems = useMemo(() => {
    const picks = [
      ...(moviesQuery.data?.items.slice(0, 2) ?? []),
      ...(tvQuery.data?.items.slice(0, 2) ?? []),
      ...(gamesQuery.data?.items.slice(0, 1) ?? []),
    ];
    return picks.map((item) => mapApiMediaToMediaItem(item, 'detail'));
  }, [
    moviesQuery.data?.items,
    tvQuery.data?.items,
    gamesQuery.data?.items,
  ]);

  const isHeroLoading =
    featuredItems.length === 0 &&
    (moviesQuery.isPending || tvQuery.isPending || gamesQuery.isPending);

  const isHeroError =
    featuredItems.length === 0 &&
    moviesQuery.isError &&
    tvQuery.isError &&
    gamesQuery.isError;

  const heroHeight = useMemo(
    () => Math.min(Math.max(Math.round(screenHeight * 0.56), 400), 540),
    [screenHeight]
  );

  const libraryIds = useMemo(
    () => new Set(libraryEntries.map((entry) => entry.item.id)),
    [libraryEntries]
  );

  const handleSearchPress = useCallback(() => {
    router.push({
      pathname: '/discover',
      params: { focusSearch: 'true' },
    });
  }, [router]);

  const handleViewAll = useCallback(
    (category: MediaType) => {
      router.push({
        pathname: '/discover',
        params: { category },
      });
    },
    [router]
  );

  const handleMediaPress = useCallback(
    (item: MediaItem) => {
      router.push({
        pathname: '/media/[id]',
        params: { id: item.id },
      });
    },
    [router]
  );

  const handleExploreLibrary = useCallback(() => {
    router.push('/library');
  }, [router]);

  const handleAddToLibrary = useCallback((item: MediaItem) => {
    void libraryStore.toggleItem(item);
  }, []);

  const handleRetryAll = useCallback(() => {
    void moviesQuery.refetch();
    void tvQuery.refetch();
    void gamesQuery.refetch();
  }, [gamesQuery, moviesQuery, tvQuery]);

  return (
    <View className="flex-1 bg-background">
      <HomeHeader onSearchPress={handleSearchPress} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        {/* Section 2: Animated Cinematic Hero */}
        {featuredItems.length > 0 ? (
          <HeroCarousel
            items={featuredItems}
            libraryIds={libraryIds}
            onAddToLibrary={handleAddToLibrary}
            onDetailsPress={handleMediaPress}
          />
        ) : isHeroLoading ? (
          <View
            style={{ height: heroHeight, backgroundColor: colors.surface }}
            className="w-full justify-end px-4 pb-10"
          >
            <View
              style={{ backgroundColor: colors.surfaceElevated }}
              className="mb-3 h-5 w-28 rounded-md"
            />
            <View
              style={{ backgroundColor: colors.surfaceElevated }}
              className="mb-2 h-8 w-3/4 rounded-lg"
            />
            <View
              style={{ backgroundColor: colors.surfaceElevated }}
              className="h-4 w-full rounded-md"
            />
          </View>
        ) : isHeroError ? (
          <View
            style={{
              height: 220,
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            }}
            className="mx-4 mt-2 items-center justify-center rounded-2xl px-6"
          >
            <Text className="text-center text-sm font-semibold text-text-primary">
              Could not load featured content
            </Text>
            <Text className="mt-1 text-center text-xs text-text-secondary">
              Check your connection and try again.
            </Text>
            <Pressable
              onPress={handleRetryAll}
              accessibilityRole="button"
              accessibilityLabel="Retry loading featured content"
              style={{ backgroundColor: colors.accentSoft }}
              className="mt-3.5 flex-row items-center gap-1.5 rounded-full px-4 py-2 active:opacity-80"
            >
              <RotateCcw size={14} color={colors.accent} strokeWidth={2} />
              <Text className="text-xs font-semibold text-accent">Retry</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Section 3: Trending Movies */}
        <View className="mt-6">
          <SectionHeader
            title="Trending Movies"
            subtitle="Popular on the big screen"
            onViewAllPress={() => handleViewAll('movie')}
          />
          <MediaCarousel
            items={trendingMovies}
            isLoading={moviesQuery.isPending}
            isError={moviesQuery.isError}
            onRetry={() => void moviesQuery.refetch()}
            onItemPress={handleMediaPress}
          />
        </View>

        {/* Section 4: Trending TV Shows */}
        <View className="mt-7">
          <SectionHeader
            title="Trending TV Shows"
            subtitle="Stories worth following"
            onViewAllPress={() => handleViewAll('tv')}
          />
          <MediaCarousel
            items={trendingTvShows}
            isLoading={tvQuery.isPending}
            isError={tvQuery.isError}
            onRetry={() => void tvQuery.refetch()}
            onItemPress={handleMediaPress}
          />
        </View>

        {/* Section 5: Trending Games */}
        <View className="mt-7">
          <SectionHeader
            title="Trending Games"
            subtitle="Discover your next adventure"
            onViewAllPress={() => handleViewAll('game')}
          />
          <MediaCarousel
            items={trendingGames}
            isLoading={gamesQuery.isPending}
            isError={gamesQuery.isError}
            onRetry={() => void gamesQuery.refetch()}
            onItemPress={handleMediaPress}
          />
        </View>

        {/* Section 6: Your Next Adventure (hidden automatically when library has no pending items) */}
        <View className="mt-7">
          <YourNextAdventure
            entries={libraryEntries}
            onItemPress={handleMediaPress}
            onExploreLibraryPress={handleExploreLibrary}
          />
        </View>
      </ScrollView>
    </View>
  );
}
