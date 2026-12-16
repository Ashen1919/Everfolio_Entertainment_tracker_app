import { Check } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';

interface SelectableOptionRowProps {
  title: string;
  subtitle?: string;
  selected: boolean;
  showDivider?: boolean;
  onPress: () => void;
}

export function SelectableOptionRow({
  title,
  subtitle,
  selected,
  showDivider = true,
  onPress,
}: SelectableOptionRowProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={({ pressed }) => ({
        backgroundColor: selected
          ? colors.accentSoft
          : pressed
            ? colors.surfaceElevated
            : 'transparent',
      })}
    >
      <View
        style={
          showDivider
            ? {
                borderBottomWidth: 1,
                borderBottomColor: colors.borderSubtle,
              }
            : undefined
        }
        className="flex-row items-center justify-between px-4 py-3.5"
      >
        <View className="flex-1 pr-3">
          <Text
            style={{
              color: selected ? colors.accent : colors.textPrimary,
            }}
            className="text-[14.5px] font-semibold"
          >
            {title}
          </Text>
          {subtitle ? (
            <Text className="mt-0.5 text-[12px] leading-4 text-text-secondary">
              {subtitle}
            </Text>
          ) : null}
        </View>

        <View
          style={{
            backgroundColor: selected ? colors.accent : 'transparent',
            borderColor: selected ? colors.accent : colors.textMuted,
            borderWidth: 1.5,
          }}
          className="h-5 w-5 items-center justify-center rounded-full"
        >
          {selected ? (
            <Check size={12} color="#FFFFFF" strokeWidth={3} />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}
