import { LinearGradient } from 'expo-linear-gradient';
import { Check, Info, Plus } from 'lucide-react-native';
import { memo, useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  Extrapolation,
  type SharedValue,
  cancelAnimation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { MediaImage } from '@/components/media/MediaImage';
import { useAppTheme } from '@/store/settingsStore';
import { FEATURED_BADGE_LABELS, type MediaItem } from '@/types/media';

interface HeroSlideProps {
  item: MediaItem;
  index: number;
  width: number;
  height: number;
  scrollX: SharedValue<number>;
  isActive: boolean;
  isInLibrary: boolean;
  onAddToLibrary: (item: MediaItem) => void;
  onDetailsPress: (item: MediaItem) => void;
}

const ENTER_EASING = Easing.out(Easing.cubic);

function HeroSlideComponent({
  item,
  index,
  width,
  height,
  scrollX,
  isActive,
  isInLibrary,
  onAddToLibrary,
  onDetailsPress,
}: HeroSlideProps) {
  const { isDark, colors } = useAppTheme();
  const titleProgress = useSharedValue(isActive ? 1 : 0);
  const descProgress = useSharedValue(isActive ? 1 : 0);
  const actionsProgress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    if (isActive) {
      titleProgress.value = 0;
      descProgress.value = 0;
      actionsProgress.value = 0;

      titleProgress.value = withTiming(1, {
        duration: 420,
        easing: ENTER_EASING,
      });
      descProgress.value = withDelay(
        80,
        withTiming(1, { duration: 400, easing: ENTER_EASING })
      );
      actionsProgress.value = withDelay(
        150,
        withTiming(1, { duration: 380, easing: ENTER_EASING })
      );
    } else {
      cancelAnimation(titleProgress);
      cancelAnimation(descProgress);
      cancelAnimation(actionsProgress);
      titleProgress.value = 0;
      descProgress.value = 0;
      actionsProgress.value = 0;
    }

    return () => {
      cancelAnimation(titleProgress);
      cancelAnimation(descProgress);
      cancelAnimation(actionsProgress);
    };
  }, [isActive, titleProgress, descProgress, actionsProgress]);

  const backdropAnimatedStyle = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.2, 1, 0.2],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      scrollX.value,
      inputRange,
      [1.06, 1, 1.06],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleProgress.value,
    transform: [
      {
        translateY: interpolate(
          titleProgress.value,
          [0, 1],
          [14, 0],
          Extrapolation.CLAMP
        ),
      },
    ],
  }));

  const descAnimatedStyle = useAnimatedStyle(() => ({
    opacity: descProgress.value,
  }));

  const actionsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: actionsProgress.value,
  }));

  const metadataText = [
    item.releaseYear,
    ...(item.genres?.slice(0, 2) ?? []),
  ]
    .filter(Boolean)
    .join('  •  ');

  return (
    <View
      style={{ width, height }}
      className="relative overflow-hidden bg-background"
    >
      {/* Crossfading landscape backdrop */}
      <Animated.View
        style={[{ position: 'absolute', inset: 0 }, backdropAnimatedStyle]}
      >
        <MediaImage
          uri={item.backdropUrl}
          mediaType={item.mediaType}
          title={item.title}
          priority={index === 0 ? 'high' : 'normal'}
          style={{ width: '100%', height: '100%' }}
        />
      </Animated.View>

      {/* Cinematic gradient overlay */}
      <LinearGradient
        colors={
          isDark
            ? [
                'rgba(16, 17, 22, 0.16)',
                'rgba(16, 17, 22, 0.48)',
                'rgba(16, 17, 22, 0.90)',
                colors.background,
              ]
            : [
                'rgba(247, 247, 251, 0.12)',
                'rgba(247, 247, 251, 0.55)',
                'rgba(247, 247, 251, 0.92)',
                colors.background,
              ]
        }
        locations={[0, 0.42, 0.78, 1]}
        style={{ position: 'absolute', inset: 0 }}
        pointerEvents="none"
      />

      {/* Foreground metadata & actions anchored near bottom */}
      <View className="flex-1 justify-end px-4 pb-10">
        <View className="mb-2.5 flex-row flex-wrap items-center gap-2">
          <View
            style={{ backgroundColor: colors.accentSoft }}
            className="rounded-md px-2 py-1"
          >
            <Text className="text-[10.5px] font-bold tracking-wider text-accent">
              {FEATURED_BADGE_LABELS[item.mediaType]}
            </Text>
          </View>

          <Text
            numberOfLines={1}
            className="text-[12px] font-medium text-text-secondary"
          >
            {metadataText}
          </Text>
        </View>

        <Animated.View style={titleAnimatedStyle}>
          <Text
            numberOfLines={2}
            className="text-[26px] font-bold leading-[31px] tracking-tight text-text-primary"
          >
            {item.title}
          </Text>
        </Animated.View>

        <Animated.View style={descAnimatedStyle}>
          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            className="mt-2 text-[13.5px] leading-[19px] text-text-secondary"
          >
            {item.description}
          </Text>
        </Animated.View>

        <Animated.View
          style={actionsAnimatedStyle}
          className="mt-4 flex-row items-center gap-3"
        >
          <Pressable
            onPress={() => onAddToLibrary(item)}
            accessibilityRole="button"
            accessibilityLabel={
              isInLibrary
                ? `${item.title} added to library`
                : `Add ${item.title} to library`
            }
            style={{
              backgroundColor: isInLibrary
                ? colors.surfaceElevated
                : colors.accent,
            }}
            className="h-11 flex-1 flex-row items-center justify-center rounded-xl px-4 active:opacity-85"
          >
            {isInLibrary ? (
              <Check
                size={18}
                color={colors.accent}
                strokeWidth={2.4}
              />
            ) : (
              <Plus
                size={18}
                color="#FFFFFF"
                strokeWidth={2.4}
              />
            )}
            <Text
              style={{
                color: isInLibrary ? colors.textPrimary : '#FFFFFF',
              }}
              className="ml-2 text-[14px] font-semibold"
            >
              {isInLibrary ? 'In Library' : 'Add to Library'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => onDetailsPress(item)}
            accessibilityRole="button"
            accessibilityLabel={`View details for ${item.title}`}
            style={{
              backgroundColor: isDark
                ? 'rgba(34, 35, 45, 0.88)'
                : 'rgba(255, 255, 255, 0.92)',
              borderColor: colors.borderSubtle,
              borderWidth: 1,
            }}
            className="h-11 flex-row items-center justify-center rounded-xl px-4 active:opacity-80"
          >
            <Info
              size={17}
              color={colors.textPrimary}
              strokeWidth={2}
            />
            <Text className="ml-2 text-[14px] font-semibold text-text-primary">
              Details
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

export const HeroSlide = memo(HeroSlideComponent);
