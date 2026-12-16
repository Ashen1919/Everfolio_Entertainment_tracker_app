import { Image, type ImageContentFit, type ImageProps } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Film, Gamepad2, Tv } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { type StyleProp, Text, View, type ViewStyle } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';
import type { MediaType } from '@/types/media';

interface MediaImageProps {
  uri: string;
  mediaType: MediaType;
  title?: string;
  style?: StyleProp<ViewStyle>;
  contentFit?: ImageContentFit;
  transition?: number;
  priority?: ImageProps['priority'];
  showFallbackTitle?: boolean;
}

function getFallbackIcon(mediaType: MediaType) {
  switch (mediaType) {
    case 'movie':
      return Film;
    case 'tv':
      return Tv;
    case 'game':
      return Gamepad2;
  }
}

export function MediaImage({
  uri,
  mediaType,
  title,
  style,
  contentFit = 'cover',
  transition = 250,
  priority = 'normal',
  showFallbackTitle = false,
}: MediaImageProps) {
  const { colors } = useAppTheme();
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [uri]);

  const FallbackIcon = getFallbackIcon(mediaType);

  if (hasError || !uri) {
    return (
      <View
        style={[
          {
            backgroundColor: colors.surface,
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
          },
          style,
        ]}
      >
        <LinearGradient
          colors={colors.shimmerColors}
          style={{
            position: 'absolute',
            inset: 0,
          }}
        />
        <View className="items-center justify-center px-3">
          <FallbackIcon size={28} color={colors.accent} strokeWidth={1.75} />
          {showFallbackTitle && title ? (
            <Text
              numberOfLines={2}
              className="mt-2 text-center text-xs font-medium text-text-secondary"
            >
              {title}
            </Text>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        {
          backgroundColor: colors.surface,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <Image
        source={{ uri }}
        style={{ width: '100%', height: '100%' }}
        contentFit={contentFit}
        transition={transition}
        cachePolicy="memory-disk"
        priority={priority}
        onError={() => setHasError(true)}
      />
    </View>
  );
}
