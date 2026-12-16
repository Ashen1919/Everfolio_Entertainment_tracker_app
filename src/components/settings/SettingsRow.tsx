import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';

interface SettingsRowProps {
  icon: LucideIcon;
  title: string;
  description: string;
  value?: string;
  destructive?: boolean;
  showChevron?: boolean;
  showDivider?: boolean;
  onPress: () => void;
}

export function SettingsRow({
  icon: Icon,
  title,
  description,
  value,
  destructive = false,
  showChevron = true,
  showDivider = true,
  onPress,
}: SettingsRowProps) {
  const { colors } = useAppTheme();
  const iconColor = destructive ? colors.destructive : colors.accent;
  const iconBg = destructive ? colors.destructiveSoft : colors.accentSoft;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={value ? `${title}, ${value}` : title}
      style={({ pressed }) => ({
        backgroundColor: pressed ? colors.surfaceElevated : 'transparent',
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
        className="flex-row items-center px-3.5 py-3.5"
      >
        <View
          style={{ backgroundColor: iconBg }}
          className="h-9 w-9 items-center justify-center rounded-xl"
        >
          <Icon size={18} color={iconColor} strokeWidth={1.9} />
        </View>

        <View className="ml-3 flex-1 pr-2">
          <Text
            numberOfLines={1}
            style={{
              color: destructive ? colors.destructive : colors.textPrimary,
            }}
            className="text-[14.5px] font-semibold"
          >
            {title}
          </Text>
          <Text
            numberOfLines={2}
            className="mt-0.5 text-[12px] leading-4 text-text-secondary"
          >
            {description}
          </Text>
        </View>

        {value ? (
          <Text
            numberOfLines={1}
            className="mr-1.5 max-w-[100px] text-[12.5px] font-medium text-text-secondary"
          >
            {value}
          </Text>
        ) : null}

        {showChevron ? (
          <ChevronRight
            size={16}
            color={colors.textMuted}
            strokeWidth={2}
          />
        ) : null}
      </View>
    </Pressable>
  );
}
