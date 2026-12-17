import { RotateCcw } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';
import {
  FlatList,
  type ListRenderItemInfo,
  Platform,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { MediaCard } from '@/components/media/MediaCard';
import { useAppTheme } from '@/store/settingsStore';
import type { MediaItem } from '@/types/media';

interface MediaCarouselProps {
  items: MediaItem[];
  onItemPress: (item: MediaItem) => void;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  emptyMessage?: string;
}

const HORIZONTAL_PADDING = 16;
const CARD_GAP = 12;
const SKELETON_COUNT = 4;

function ItemSeparator() {
  return <View style={{ width: CARD_GAP }} />;
}

/**
 * Computes responsive carousel card width based on screen width:
 * - Small phones (<360px): ~2.2 visible cards
 * - Standard phones (360–429px): ~2.5 visible cards
 * - Larger phones (430–767px): ~3.15 visible cards (3 + peek)
 * - Tablets (>=768px): ~4.15 visible cards (4 + peek)
 */
export function getResponsiveCarouselCardWidth(screenWidth: number): number {
  let visibleCards = 2.5;
  if (screenWidth < 360) {
    visibleCards = 2.2;
  } else if (screenWidth >= 768) {
    visibleCards = 4.15;
  } else if (screenWidth >= 430) {
    visibleCards = 3.15;
  }

  const gapCount = Math.floor(visibleCards);
  const availableWidth = screenWidth - HORIZONTAL_PADDING - CARD_GAP * gapCount;
  const calculated = Math.floor(availableWidth / visibleCards);
  return Math.min(Math.max(calculated, 112), 184);
}

export function MediaCarousel({
  items,
  onItemPress,
  isLoading = false,
  isError = false,
  onRetry,
  emptyMessage = 'No items available right now.',
}: MediaCarouselProps) {
  const { width: screenWidth } = useWindowDimensions();
  const { colors } = useAppTheme();

  const cardWidth = useMemo(
    () => getResponsiveCarouselCardWidth(screenWidth),
    [screenWidth]
  );
  const posterHeight = Math.round(cardWidth * 1.5);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<MediaItem>) => (
      <MediaCard item={item} width={cardWidth} onPress={onItemPress} />
    ),
    [cardWidth, onItemPress]
  );

  const keyExtractor = useCallback((item: MediaItem) => item.id, []);

  const getItemLayout = useCallback(
    (_data: ArrayLike<MediaItem> | null | undefined, index: number) => ({
      length: cardWidth + CARD_GAP,
      offset: (cardWidth + CARD_GAP) * index,
      index,
    }),
    [cardWidth]
  );

  if (isLoading && items.length === 0) {
    return (
      <View
        style={{ paddingHorizontal: HORIZONTAL_PADDING, gap: CARD_GAP }}
        className="flex-row overflow-hidden"
      >
        {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
          <View key={index} style={{ width: cardWidth }}>
            <View
              style={{
                width: cardWidth,
                height: posterHeight,
                borderRadius: 12,
                backgroundColor: colors.surface,
              }}
            />
            <View
              style={{
                width: Math.round(cardWidth * 0.78),
                height: 13,
                borderRadius: 6,
                backgroundColor: colors.surface,
              }}
              className="mt-2"
            />
            <View
              style={{
                width: 42,
                height: 11,
                borderRadius: 5,
                backgroundColor: colors.surface,
              }}
              className="mt-1.5"
            />
          </View>
        ))}
      </View>
    );
  }

  if (isError && items.length === 0) {
    return (
      <View
        style={{
          marginHorizontal: HORIZONTAL_PADDING,
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderWidth: 1,
        }}
        className="flex-row items-center justify-between rounded-2xl px-4 py-4"
      >
        <Text className="flex-1 pr-3 text-xs leading-5 text-text-secondary">
          Unable to load this section right now.
        </Text>
        {onRetry ? (
          <Pressable
            onPress={onRetry}
            accessibilityRole="button"
            accessibilityLabel="Retry loading section"
            style={{ backgroundColor: colors.accentSoft }}
            className="flex-row items-center gap-1.5 rounded-full px-3.5 py-2 active:opacity-80"
          >
            <RotateCcw size={13} color={colors.accent} strokeWidth={2} />
            <Text className="text-xs font-semibold text-accent">Retry</Text>
          </Pressable>
        ) : null}
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View
        style={{
          marginHorizontal: HORIZONTAL_PADDING,
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderWidth: 1,
        }}
        className="rounded-2xl px-4 py-5"
      >
        <Text className="text-center text-xs text-text-secondary">
          {emptyMessage}
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      horizontal
      data={items}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      ItemSeparatorComponent={ItemSeparator}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: HORIZONTAL_PADDING }}
      decelerationRate="fast"
      initialNumToRender={4}
      maxToRenderPerBatch={4}
      windowSize={3}
      removeClippedSubviews={Platform.OS === 'android'}
    />
  );
}
