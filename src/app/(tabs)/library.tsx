import { Library } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MidnightViolet } from '@/constants/theme';

export default function LibraryPlaceholderScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background px-5" edges={['top']}>
      <View className="flex-1 items-center justify-center">
        <View
          style={{ backgroundColor: MidnightViolet.accentSoft }}
          className="mb-4 h-14 w-14 items-center justify-center rounded-2xl"
        >
          <Library size={26} color={MidnightViolet.accent} strokeWidth={2} />
        </View>

        <Text className="text-xl font-bold text-text-primary">Library</Text>
        <Text className="mt-2 text-center text-sm text-text-secondary">
          Your personal collection of Movies, TV Shows, and Games will live here.
        </Text>
      </View>
    </SafeAreaView>
  );
}
