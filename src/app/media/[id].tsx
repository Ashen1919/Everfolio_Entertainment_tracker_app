import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Check, Plus, RotateCcw, Star, Trash2 } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MediaImage } from '@/components/media/MediaImage';
import { MEDIA_STATUS_OPTIONS } from '@/constants/librarySections';
import { findMockMediaById } from '@/data/mockMedia';
import { useMediaDetails } from '@/hooks/queries/useMediaDetails';
import { libraryStore, useLibrary } from '@/store/libraryStore';
import { useAppTheme } from '@/store/settingsStore';
import { MEDIA_TYPE_LABELS, type MediaItem, type MediaType } from '@/types/media';
import { resolveMediaBackdropUrl, resolveMediaPosterUrl } from '@/utils/mediaImages';

function parseCompositeMediaId(
  rawId: string | undefined
): { mediaType: MediaType; providerId: string } | null {
  if (!rawId) return null;
  const separatorIndex = rawId.indexOf(':');
  if (separatorIndex <= 0) return null;

  const prefix = rawId.slice(0, separatorIndex);
  const providerId = rawId.slice(separatorIndex + 1).trim();
  if (
    (prefix === 'movie' || prefix === 'tv' || prefix === 'game') &&
    providerId.length > 0
  ) {
    return { mediaType: prefix, providerId };
  }
  return null;
}

export default function MediaDetailsScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { entries } = useLibrary();

  const itemId = typeof id === 'string' ? id : undefined;
  const savedEntry = useMemo(
    () => (itemId ? entries.find((entry) => entry.item.id === itemId) : undefined),
    [entries, itemId]
  );

  const parsed = parseCompositeMediaId(itemId);
  const detailsQuery = useMediaDetails(
    parsed?.mediaType,
    parsed?.providerId,
    Boolean(parsed)
  );

  const mockItem = !parsed && itemId ? findMockMediaById(itemId) : undefined;
  const remoteData = detailsQuery.data;

  const displayItem = useMemo(() => {
    if (remoteData) {
      return {
        id: remoteData.id,
        providerId: remoteData.providerId,
        title: remoteData.title,
        mediaType: remoteData.mediaType,
        releaseYear: remoteData.releaseYear,
        rating: remoteData.rating,
        description: remoteData.overview,
        posterUrl: resolveMediaPosterUrl(
          remoteData.posterPath,
          remoteData.mediaType,
          'detail'
        ),
        backdropUrl: resolveMediaBackdropUrl(
          remoteData.backdropPath ?? remoteData.posterPath,
          remoteData.mediaType,
          'detail'
        ),
        genres: remoteData.genres,
        tagline: remoteData.tagline,
        runtimeMinutes: remoteData.runtimeMinutes,
        numberOfSeasons: remoteData.numberOfSeasons,
        numberOfEpisodes: remoteData.numberOfEpisodes,
        metacritic: remoteData.metacritic,
        platforms: remoteData.platforms,
      };
    }

    const fallback = savedEntry?.item ?? mockItem;
    if (!fallback) return undefined;

    return {
      id: fallback.id,
      providerId: fallback.providerId,
      title: fallback.title,
      mediaType: fallback.mediaType,
      releaseYear: fallback.releaseYear,
      rating: fallback.rating,
      description: fallback.description,
      posterUrl: fallback.posterUrl,
      backdropUrl: fallback.backdropUrl,
      genres: fallback.genres,
      tagline: undefined,
      runtimeMinutes: undefined,
      numberOfSeasons: undefined,
      numberOfEpisodes: undefined,
      metacritic: undefined,
      platforms: undefined,
    };
  }, [mockItem, remoteData, savedEntry?.item]);

  const toMediaItem = useCallback((): MediaItem | undefined => {
    if (!displayItem) return undefined;
    return {
      id: displayItem.id,
      providerId: displayItem.providerId,
      title: displayItem.title,
      mediaType: displayItem.mediaType,
      releaseYear: displayItem.releaseYear,
      genres: displayItem.genres,
      description: displayItem.description,
      posterUrl: displayItem.posterUrl,
      backdropUrl: displayItem.backdropUrl,
      rating: displayItem.rating,
    };
  }, [displayItem]);

  const handleAddToLibrary = useCallback(() => {
    const item = toMediaItem();
    if (item) {
      void libraryStore.addOrUpdateItem(item);
    }
  }, [toMediaItem]);

  const statusOptions = displayItem
    ? MEDIA_STATUS_OPTIONS[displayItem.mediaType]
    : [];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <View className="flex-row items-center px-4 py-3">
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="h-10 w-10 items-center justify-center rounded-full bg-surface active:opacity-80"
        >
          <ArrowLeft size={20} color={colors.textPrimary} strokeWidth={2} />
        </Pressable>
      </View>

      {parsed && detailsQuery.isPending && !displayItem ? (
        <View className="flex-1 items-center justify-center px-6">
          <ActivityIndicator size="large" color={colors.accent} />
          <Text className="mt-3 text-sm text-text-secondary">
            Loading details...
          </Text>
        </View>
      ) : parsed && detailsQuery.isError && !displayItem ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-lg font-bold text-text-primary">
            Unable to Load Details
          </Text>
          <Text className="mt-2 max-w-[280px] text-center text-sm text-text-secondary">
            {detailsQuery.error.message}
          </Text>
          <Pressable
            onPress={() => void detailsQuery.refetch()}
            accessibilityRole="button"
            accessibilityLabel="Retry loading details"
            style={{ backgroundColor: colors.accent }}
            className="mt-4 flex-row items-center gap-2 rounded-full px-5 py-2.5 active:opacity-85"
          >
            <RotateCcw size={15} color="#FFFFFF" strokeWidth={2} />
            <Text className="text-sm font-semibold text-white">Retry</Text>
          </Pressable>
        </View>
      ) : displayItem ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
        >
          <View className="items-center pt-2">
            <MediaImage
              uri={displayItem.posterUrl}
              mediaType={displayItem.mediaType}
              title={displayItem.title}
              showFallbackTitle
              style={{ width: 176, height: 264, borderRadius: 16 }}
            />
          </View>

          <View className="mt-5 items-center">
            <View className="flex-row flex-wrap items-center justify-center gap-2">
              <View
                style={{ backgroundColor: colors.accentSoft }}
                className="rounded-md px-2.5 py-1"
              >
                <Text className="text-[11px] font-semibold uppercase tracking-wide text-accent">
                  {MEDIA_TYPE_LABELS[displayItem.mediaType]}
                </Text>
              </View>
              {displayItem.releaseYear ? (
                <Text className="text-sm text-text-secondary">
                  {displayItem.releaseYear}
                </Text>
              ) : null}
              {typeof displayItem.rating === 'number' ? (
                <View className="flex-row items-center">
                  <Star size={13} color={colors.star} fill={colors.star} />
                  <Text className="ml-1 text-sm font-semibold text-text-primary">
                    {displayItem.rating.toFixed(1)}
                  </Text>
                </View>
              ) : null}
              {typeof displayItem.runtimeMinutes === 'number' ? (
                <Text className="text-sm text-text-secondary">
                  {displayItem.runtimeMinutes}m
                </Text>
              ) : null}
              {typeof displayItem.numberOfSeasons === 'number' ? (
                <Text className="text-sm text-text-secondary">
                  {displayItem.numberOfSeasons}{' '}
                  {displayItem.numberOfSeasons === 1 ? 'Season' : 'Seasons'}
                </Text>
              ) : null}
              {typeof displayItem.metacritic === 'number' ? (
                <Text className="text-sm font-medium text-text-secondary">
                  Metacritic {displayItem.metacritic}
                </Text>
              ) : null}
            </View>

            <Text className="mt-3 text-center text-2xl font-bold text-text-primary">
              {displayItem.title}
            </Text>

            {displayItem.tagline ? (
              <Text className="mt-1.5 text-center text-xs italic text-text-secondary">
                {displayItem.tagline}
              </Text>
            ) : null}

            {/* Personal Library Controls (SQLite-backed) */}
            <View className="mt-5 w-full">
              {savedEntry ? (
                <View
                  style={{
                    backgroundColor: colors.surface,
                    borderColor: colors.borderSubtle,
                    borderWidth: 1,
                  }}
                  className="rounded-2xl p-3.5"
                >
                  <View className="mb-2.5 flex-row items-center justify-between">
                    <View className="flex-row items-center gap-1.5">
                      <Check size={15} color={colors.accent} strokeWidth={2.4} />
                      <Text className="text-xs font-semibold uppercase tracking-wider text-accent">
                        In Your Library
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => void libraryStore.removeItem(displayItem.id)}
                      hitSlop={8}
                      accessibilityRole="button"
                      accessibilityLabel="Remove from library"
                      className="flex-row items-center gap-1 rounded-full px-2.5 py-1 active:opacity-75"
                    >
                      <Trash2 size={13} color={colors.destructive} strokeWidth={2} />
                      <Text
                        style={{ color: colors.destructive }}
                        className="text-xs font-medium"
                      >
                        Remove
                      </Text>
                    </Pressable>
                  </View>

                  <View className="flex-row gap-2">
                    {statusOptions.map((option) => {
                      const active = savedEntry.status === option.status;
                      return (
                        <Pressable
                          key={option.status}
                          onPress={() =>
                            void libraryStore.updateStatus(
                              displayItem.id,
                              option.status
                            )
                          }
                          accessibilityRole="button"
                          accessibilityState={{ selected: active }}
                          style={{
                            backgroundColor: active
                              ? colors.accent
                              : colors.surfaceElevated,
                          }}
                          className="flex-1 items-center justify-center rounded-xl py-2.5 active:opacity-80"
                        >
                          <Text
                            style={{
                              color: active ? '#FFFFFF' : colors.textSecondary,
                            }}
                            className="text-xs font-semibold"
                          >
                            {option.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              ) : (
                <Pressable
                  onPress={handleAddToLibrary}
                  accessibilityRole="button"
                  accessibilityLabel={`Add ${displayItem.title} to library`}
                  style={{ backgroundColor: colors.accent }}
                  className="h-12 flex-row items-center justify-center rounded-2xl px-5 active:opacity-85"
                >
                  <Plus size={18} color="#FFFFFF" strokeWidth={2.4} />
                  <Text className="ml-2 text-sm font-semibold text-white">
                    Add to Library
                  </Text>
                </Pressable>
              )}
            </View>

            {displayItem.genres && displayItem.genres.length > 0 ? (
              <View className="mt-4 flex-row flex-wrap justify-center gap-1.5">
                {displayItem.genres.map((genre) => (
                  <View
                    key={genre}
                    style={{
                      backgroundColor: colors.surface,
                      borderColor: colors.borderSubtle,
                      borderWidth: 1,
                    }}
                    className="rounded-full px-3 py-1"
                  >
                    <Text className="text-xs text-text-secondary">{genre}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            {displayItem.description ? (
              <Text className="mt-4 text-center text-sm leading-6 text-text-secondary">
                {displayItem.description}
              </Text>
            ) : (
              <Text className="mt-4 text-center text-sm italic text-text-muted">
                No synopsis available.
              </Text>
            )}

            {displayItem.platforms && displayItem.platforms.length > 0 ? (
              <View className="mt-5 w-full">
                <Text className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Platforms
                </Text>
                <Text className="text-center text-xs leading-5 text-text-secondary">
                  {displayItem.platforms.join(' • ')}
                </Text>
              </View>
            ) : null}
          </View>
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-lg font-bold text-text-primary">
            Media Not Found
          </Text>
          <Text className="mt-2 text-center text-sm text-text-secondary">
            The requested media item could not be located.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
