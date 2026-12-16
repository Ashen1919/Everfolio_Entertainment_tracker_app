import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Star } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MediaImage } from '@/components/media/MediaImage';
import { useAppTheme } from '@/store/settingsStore';
import { findMockMediaById } from '@/data/mockMedia';
import { MEDIA_TYPE_LABELS } from '@/types/media';

export default function MediaDetailsPlaceholderScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { id } = useLocalSearchParams<{ id: string }>();

  const item = typeof id === 'string' ? findMockMediaById(id) : undefined;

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
          <ArrowLeft
            size={20}
            color={colors.textPrimary}
            strokeWidth={2}
          />
        </Pressable>
      </View>

      {item ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
        >
          <View className="items-center pt-2">
            <MediaImage
              uri={item.posterUrl}
              mediaType={item.mediaType}
              title={item.title}
              showFallbackTitle
              style={{ width: 176, height: 264, borderRadius: 16 }}
            />
          </View>

          <View className="mt-5 items-center">
            <View className="flex-row items-center gap-2">
              <View
                style={{ backgroundColor: colors.accentSoft }}
                className="rounded-md px-2.5 py-1"
              >
                <Text className="text-[11px] font-semibold uppercase tracking-wide text-accent">
                  {MEDIA_TYPE_LABELS[item.mediaType]}
                </Text>
              </View>
              <Text className="text-sm text-text-secondary">
                {item.releaseYear}
              </Text>
              {typeof item.rating === 'number' ? (
                <View className="flex-row items-center">
                  <Star
                    size={13}
                    color={colors.star}
                    fill={colors.star}
                  />
                  <Text className="ml-1 text-sm font-semibold text-text-primary">
                    {item.rating.toFixed(1)}
                  </Text>
                </View>
              ) : null}
            </View>

            <Text className="mt-3 text-center text-2xl font-bold text-text-primary">
              {item.title}
            </Text>

            <Text className="mt-3 text-center text-sm leading-6 text-text-secondary">
              {item.description}
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-lg font-bold text-text-primary">
            Media Not Found
          </Text>
          <Text className="mt-2 text-center text-sm text-text-secondary">
            The requested media item could not be located in mock data.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
