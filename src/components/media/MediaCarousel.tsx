import { useCallback, useMemo } from 'react';
import {
  FlatList,
  type ListRenderItemInfo,
  Platform,
  View,
  useWindowDimensions,
} from 'react-native';

import { MediaCard } from '@/components/media/MediaCard';
import type { MediaItem } from '@/types/media';

interface MediaCarouselProps {
  items: MediaItem[];
  onItemPress: (item: MediaItem) => void;
}

const HORIZONTAL_PADDING = 16;
const CARD_GAP = 12;

function ItemSeparator() {
  return <View style={{ width: CARD_GAP }} />;
}

export function MediaCarousel({ items, onItemPress }: MediaCarouselProps) {
  const { width: screenWidth } = useWindowDimensions();

  // Keep ~2.7 cards visible on typical phone widths while capping gracefully on tablets
  const cardWidth = useMemo(() => {
    const calculated = Math.round(
      (screenWidth - HORIZONTAL_PADDING * 2 - CARD_GAP * 2) / 2.65
    );
    return Math.min(Math.max(calculated, 112), 148);
  }, [screenWidth]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<MediaItem>) => (
      <MediaCard item={item} width={cardWidth} onPress={onItemPress} />
    ),
    [cardWidth, onItemPress]
  );

  const keyExtractor = useCallback((item: MediaItem) => item.id, []);

  return (
    <FlatList
      horizontal
      data={items}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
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
