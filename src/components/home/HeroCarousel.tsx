import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppState,
  FlatList,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  Extrapolation,
  type SharedValue,
  cancelAnimation,
  interpolate,
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import { HeroSlide } from '@/components/home/HeroSlide';
import { useAppTheme } from '@/store/settingsStore';
import type { MediaItem } from '@/types/media';

interface HeroCarouselProps {
  items: MediaItem[];
  libraryIds: Set<string>;
  onAddToLibrary: (item: MediaItem) => void;
  onDetailsPress: (item: MediaItem) => void;
}

const AUTO_ROTATE_INTERVAL_MS = 7000;

interface PaginationDotProps {
  index: number;
  slideWidth: number;
  scrollX: SharedValue<number>;
  onPress: (index: number) => void;
}

function PaginationDot({
  index,
  slideWidth,
  scrollX,
  onPress,
}: PaginationDotProps) {
  const { isDark, colors } = useAppTheme();
  const inactiveDot = isDark
    ? 'rgba(245, 245, 247, 0.28)'
    : 'rgba(32, 32, 43, 0.22)';

  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * slideWidth,
      index * slideWidth,
      (index + 1) * slideWidth,
    ];

    const dotWidth = interpolate(
      scrollX.value,
      inputRange,
      [7, 22, 7],
      Extrapolation.CLAMP
    );

    const backgroundColor = interpolateColor(
      scrollX.value,
      inputRange,
      [inactiveDot, colors.accent, inactiveDot]
    );

    return {
      width: dotWidth,
      backgroundColor,
    };
  });

  return (
    <Pressable
      onPress={() => onPress(index)}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`Go to featured slide ${index + 1}`}
    >
      <Animated.View
        style={[
          {
            height: 6,
            borderRadius: 999,
          },
          animatedStyle,
        ]}
      />
    </Pressable>
  );
}

export function HeroCarousel({
  items,
  libraryIds,
  onAddToLibrary,
  onDetailsPress,
}: HeroCarouselProps) {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const flatListRef = useRef<FlatList<MediaItem>>(null);
  const scrollX = useSharedValue(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [isScreenFocused, setIsScreenFocused] = useState(true);
  const [isAppActive, setIsAppActive] = useState(
    AppState.currentState === 'active'
  );
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const heroHeight = useMemo(
    () => Math.min(Math.max(Math.round(screenHeight * 0.5), 380), 480),
    [screenHeight]
  );

  // Pause auto-rotation when screen loses focus
  useFocusEffect(
    useCallback(() => {
      setIsScreenFocused(true);
      return () => {
        setIsScreenFocused(false);
      };
    }, [])
  );

  // Pause auto-rotation when app enters background/inactive state
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      setIsAppActive(nextState === 'active');
    });

    return () => {
      subscription.remove();
    };
  }, []);

  // Clean up scroll shared value animation on unmount
  useEffect(() => {
    return () => {
      cancelAnimation(scrollX);
    };
  }, [scrollX]);

  const scrollToSlide = useCallback(
    (index: number) => {
      if (items.length === 0) return;
      const safeIndex = Math.max(0, Math.min(index, items.length - 1));
      flatListRef.current?.scrollToOffset({
        offset: safeIndex * screenWidth,
        animated: true,
      });
      setActiveIndex(safeIndex);
    },
    [items.length, screenWidth]
  );

  // Automatic slide rotation every 7 seconds when active
  useEffect(() => {
    if (
      items.length <= 1 ||
      !isScreenFocused ||
      !isAppActive ||
      isDragging
    ) {
      return;
    }

    const timer = setInterval(() => {
      const nextIndex = (activeIndexRef.current + 1) % items.length;
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToOffset({
        offset: nextIndex * screenWidth,
        animated: true,
      });
    }, AUTO_ROTATE_INTERVAL_MS);

    return () => {
      clearInterval(timer);
    };
  }, [items.length, isScreenFocused, isAppActive, isDragging, screenWidth]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const nextIndex = Math.round(
        event.nativeEvent.contentOffset.x / screenWidth
      );
      if (nextIndex >= 0 && nextIndex < items.length) {
        setActiveIndex(nextIndex);
      }
      setIsDragging(false);
    },
    [items.length, screenWidth]
  );

  const handleScrollBeginDrag = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleScrollEndDrag = useCallback(() => {
    setIsDragging(false);
  }, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<MediaItem> | null | undefined, index: number) => ({
      length: screenWidth,
      offset: screenWidth * index,
      index,
    }),
    [screenWidth]
  );

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<MediaItem>) => (
      <HeroSlide
        item={item}
        index={index}
        width={screenWidth}
        height={heroHeight}
        scrollX={scrollX}
        isActive={index === activeIndex}
        isInLibrary={libraryIds.has(item.id)}
        onAddToLibrary={onAddToLibrary}
        onDetailsPress={onDetailsPress}
      />
    ),
    [
      screenWidth,
      heroHeight,
      scrollX,
      activeIndex,
      libraryIds,
      onAddToLibrary,
      onDetailsPress,
    ]
  );

  const keyExtractor = useCallback((item: MediaItem) => item.id, []);

  if (items.length === 0) {
    return null;
  }

  return (
    <View style={{ height: heroHeight }} className="relative w-full">
      <Animated.FlatList
        ref={flatListRef}
        horizontal
        pagingEnabled
        bounces={false}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onScrollBeginDrag={handleScrollBeginDrag}
        onScrollEndDrag={handleScrollEndDrag}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        extraData={{ activeIndex, libraryIds }}
      />

      {/* Pagination indicators */}
      {items.length > 1 ? (
        <View
          pointerEvents="box-none"
          className="absolute bottom-3 left-0 right-0 flex-row items-center justify-center gap-2"
        >
          {items.map((item, index) => (
            <PaginationDot
              key={item.id}
              index={index}
              slideWidth={screenWidth}
              scrollX={scrollX}
              onPress={scrollToSlide}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
