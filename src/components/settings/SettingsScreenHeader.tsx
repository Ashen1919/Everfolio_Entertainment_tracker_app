import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';

interface SettingsScreenHeaderProps {
  title: string;
  description?: string;
}

export function SettingsScreenHeader({
  title,
  description,
}: SettingsScreenHeaderProps) {
  const router = useRouter();
  const { colors } = useAppTheme();

  return (
    <View className="px-4 pb-4 pt-3">
      <View className="flex-row items-center">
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

        <Text
          accessibilityRole="header"
          numberOfLines={1}
          className="ml-3 flex-1 text-[21px] font-bold tracking-tight text-text-primary"
        >
          {title}
        </Text>
      </View>

      {description ? (
        <Text className="mt-3 text-[13.5px] leading-5 text-text-secondary">
          {description}
        </Text>
      ) : null}
    </View>
  );
}
