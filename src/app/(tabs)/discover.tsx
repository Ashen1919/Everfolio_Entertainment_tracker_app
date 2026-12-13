import { useLocalSearchParams } from 'expo-router';
import { Compass } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MidnightViolet } from '@/constants/theme';
import { MEDIA_TYPE_LABELS, type MediaType } from '@/types/media';

function isMediaType(value: string | undefined): value is MediaType {
  return value === 'movie' || value === 'tv' || value === 'game';
}

export default function DiscoverPlaceholderScreen() {
  const { category, focusSearch } = useLocalSearchParams<{
    category?: string;
    focusSearch?: string;
  }>();

  const selectedLabel = isMediaType(category)
    ? MEDIA_TYPE_LABELS[category]
    : 'All Media';

  return (
    <SafeAreaView className="flex-1 bg-background px-5" edges={['top']}>
      <View className="flex-1 items-center justify-center">
        <View
          style={{ backgroundColor: MidnightViolet.accentSoft }}
          className="mb-4 h-14 w-14 items-center justify-center rounded-2xl"
        >
          <Compass size={26} color={MidnightViolet.accent} strokeWidth={2} />
        </View>

        <Text className="text-xl font-bold text-text-primary">Discover</Text>
        <Text className="mt-2 text-center text-sm text-text-secondary">
          {focusSearch === 'true'
            ? 'Search mode selected. Full search and discovery filters will be implemented here.'
            : `Filter selected: ${selectedLabel}. Full discovery catalog will be implemented here.`}
        </Text>
      </View>
    </SafeAreaView>
  );
}
