import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { HeroCarousel } from '@/components/home/HeroCarousel';
import { HomeHeader } from '@/components/home/HomeHeader';
import { SectionHeader } from '@/components/home/SectionHeader';
import { YourNextAdventure } from '@/components/home/YourNextAdventure';
import { MediaCarousel } from '@/components/media/MediaCarousel';
import {
  FEATURED_MEDIA,
  TRENDING_GAMES,
  TRENDING_MOVIES,
  TRENDING_TV_SHOWS,
  USER_LIBRARY_ENTRIES,
} from '@/data/mockMedia';
import type { LibraryEntry, MediaItem, MediaType } from '@/types/media';

export default function HomeScreen() {
  const router = useRouter();

  const [libraryEntries, setLibraryEntries] =
    useState<LibraryEntry[]>(USER_LIBRARY_ENTRIES);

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
    setLibraryEntries((prev) => {
      const exists = prev.some((entry) => entry.item.id === item.id);
      if (exists) {
        return prev.filter((entry) => entry.item.id !== item.id);
      }

      const defaultStatus =
        item.mediaType === 'game' ? 'to_play' : 'to_watch';

      return [
        {
          item,
          status: defaultStatus,
          note: 'Waiting in your collection.',
        },
        ...prev,
      ];
    });
  }, []);

  return (
    <View className="flex-1 bg-background">
      <HomeHeader onSearchPress={handleSearchPress} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        {/* Section 2: Animated Cinematic Hero */}
        <HeroCarousel
          items={FEATURED_MEDIA}
          libraryIds={libraryIds}
          onAddToLibrary={handleAddToLibrary}
          onDetailsPress={handleMediaPress}
        />

        {/* Section 3: Trending Movies */}
        <View className="mt-6">
          <SectionHeader
            title="Trending Movies"
            subtitle="Popular on the big screen"
            onViewAllPress={() => handleViewAll('movie')}
          />
          <MediaCarousel
            items={TRENDING_MOVIES}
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
            items={TRENDING_TV_SHOWS}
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
            items={TRENDING_GAMES}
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
