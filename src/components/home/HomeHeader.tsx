import { Search } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/store/settingsStore';

interface HomeHeaderProps {
  onSearchPress: () => void;
}

export function HomeHeader({ onSearchPress }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();

  return (
    <View
      style={{ paddingTop: insets.top }}
      className="bg-background"
    >
      <View className="h-[52px] flex-row items-center justify-between px-4">
        <Text
          accessibilityRole="header"
          className="text-[22px] font-bold tracking-tight text-text-primary"
        >
          Everfolio
        </Text>

        <Pressable
          onPress={onSearchPress}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Search entertainment"
          className="h-9 w-9 items-center justify-center rounded-full active:bg-surface"
        >
          <Search
            size={21}
            color={colors.textPrimary}
            strokeWidth={2}
          />
        </Pressable>
      </View>
    </View>
  );
}
