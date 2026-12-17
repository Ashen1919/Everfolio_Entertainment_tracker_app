import { Star } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

import { MediaImage } from '@/components/media/MediaImage';
import { useAppTheme } from '@/store/settingsStore';
import type { MediaItem } from '@/types/media';

interface MediaCardProps {
  item: MediaItem;
  width: number;
  onPress: (item: MediaItem) => void;
}

function MediaCardComponent({ item, width, onPress }: MediaCardProps) {
  const { colors } = useAppTheme();
  const posterHeight = Math.round(width * 1.5); // Strict 2:3 poster aspect ratio

  return (
    <Pressable
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={
        item.releaseYear
          ? `${item.title}, ${item.releaseYear}`
          : item.title
      }
      style={{ width }}
      className="active:opacity-80"
    >
      <View
        style={{ width, height: posterHeight, borderRadius: 12 }}
        className="relative overflow-hidden bg-surface"
      >
        <MediaImage
          uri={item.posterUrl}
          mediaType={item.mediaType}
          title={item.title}
          showFallbackTitle
          style={{ width: '100%', height: '100%' }}
        />

        {typeof item.rating === 'number' ? (
          <View
            style={{ backgroundColor: 'rgba(16, 17, 22, 0.82)' }}
            className="absolute right-2 top-2 flex-row items-center rounded-full px-1.5 py-0.5"
          >
            <Star
              size={10}
              color={colors.star}
              fill={colors.star}
              strokeWidth={2}
            />
            <Text className="ml-1 text-[11px] font-semibold text-[#F5F5F7]">
              {item.rating.toFixed(1)}
            </Text>
          </View>
        ) : null}
      </View>

      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        className="mt-2 text-[13.5px] font-semibold text-text-primary"
      >
        {item.title}
      </Text>

      <Text className="mt-0.5 text-[12px] text-text-secondary">
        {item.releaseYear ?? '—'}
      </Text>
    </Pressable>
  );
}

export const MediaCard = memo(MediaCardComponent);
