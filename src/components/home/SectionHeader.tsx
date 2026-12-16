import { ChevronRight } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  onViewAllPress?: () => void;
}

export function SectionHeader({
  title,
  subtitle,
  onViewAllPress,
}: SectionHeaderProps) {
  const { colors } = useAppTheme();
  return (
    <View className="mb-3 flex-row items-end justify-between px-4">
      <View className="flex-1 pr-3">
        <Text className="text-[19px] font-bold tracking-tight text-text-primary">
          {title}
        </Text>
        {subtitle ? (
          <Text className="mt-0.5 text-[13px] text-text-secondary">
            {subtitle}
          </Text>
        ) : null}
      </View>

      {onViewAllPress ? (
        <Pressable
          onPress={onViewAllPress}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`View all ${title}`}
          className="flex-row items-center py-1 active:opacity-70"
        >
          <Text className="text-[13px] font-semibold text-accent">
            View all
          </Text>
          <ChevronRight
            size={15}
            color={colors.accent}
            strokeWidth={2.2}
          />
        </Pressable>
      ) : null}
    </View>
  );
}
