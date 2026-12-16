import { LinearGradient } from 'expo-linear-gradient';
import { Clapperboard, Gamepad2, Tv } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';
import type { MediaType } from '@/types/media';

interface CollectionCardProps {
  mediaType: MediaType;
  mediaLabel: string;
  statusLabel: string;
  count: number;
  onPress: () => void;
}

const MEDIA_ICONS: Record<MediaType, typeof Clapperboard> = {
  movie: Clapperboard,
  tv: Tv,
  game: Gamepad2,
};

function CollectionCardComponent({
  mediaType,
  mediaLabel,
  statusLabel,
  count,
  onPress,
}: CollectionCardProps) {
  const { colors } = useAppTheme();
  const Icon = MEDIA_ICONS[mediaType];
  const formattedCount = String(count).padStart(2, '0');

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${mediaLabel}, ${statusLabel}, ${count} ${count === 1 ? 'item' : 'items'}`}
      style={({ pressed }) => ({
        width: '100%',
        opacity: pressed ? 0.85 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View
        style={{
          width: '100%',
          backgroundColor: colors.cardSurface,
          borderColor: colors.cardBorder,
          borderWidth: 1,
          borderRadius: 16,
          padding: 14,
          overflow: 'hidden',
        }}
      >
        {/* Soft violet glow from the top-left corner */}
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(167, 139, 250, 0.16)', 'rgba(167, 139, 250, 0)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.85, y: 0.85 }}
          style={StyleSheet.absoluteFill}
        />

        {/* Oversized watermark icon, clipped by the card corner */}
        <View
          pointerEvents="none"
          style={{ position: 'absolute', right: -14, bottom: -14, opacity: 0.07 }}
        >
          <Icon size={88} color="#A78BFA" strokeWidth={1.5} />
        </View>

        {/* Icon badge. Negative margins keep the icon and text in their original positions */}
        <View
          style={{
            width: 32,
            height: 32,
            marginTop: -6,
            marginLeft: -6,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.accentSoft,
            borderColor: 'rgba(167, 139, 250, 0.25)',
            borderWidth: 1,
          }}
        >
          <Icon size={20} color={colors.accent} strokeWidth={1.9} />
        </View>

        <Text
          numberOfLines={1}
          style={{ color: colors.textPrimary }}
          className="mt-1.5 text-[22px] font-bold leading-7 tracking-tight"
        >
          {formattedCount}
        </Text>

        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{ color: colors.textPrimary }}
          className="mt-1 text-[13.5px] font-semibold"
        >
          {mediaLabel}
        </Text>

        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{ color: colors.textSecondary }}
          className="mt-0.5 text-[12px]"
        >
          {statusLabel}
        </Text>
      </View>
    </Pressable>
  );
}

export const CollectionCard = memo(CollectionCardComponent);