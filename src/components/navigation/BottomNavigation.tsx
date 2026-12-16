import type { Tabs } from 'expo-router';
import { Compass, House, Library, Settings } from 'lucide-react-native';
import type { ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

interface TabConfig {
  label: string;
  Icon: typeof House;
}

const TAB_CONFIG: Record<string, TabConfig> = {
  index: { label: 'Home', Icon: House },
  discover: { label: 'Discover', Icon: Compass },
  library: { label: 'Library', Icon: Library },
  settings: { label: 'Settings', Icon: Settings },
};

export function BottomNavigation({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: TabBarProps) {
  const { colors } = useAppTheme();
  const bottomPadding = Math.max(insets.bottom, 10);

  return (
    <View
      style={{
        backgroundColor: colors.navBackground,
        borderTopColor: colors.borderSubtle,
        borderTopWidth: 1,
        paddingBottom: bottomPadding,
        paddingTop: 8,
      }}
      className="flex-row items-center justify-around px-2"
    >
      {state.routes.map((route, index) => {
        const config = TAB_CONFIG[route.name];
        if (!config) {
          return null;
        }

        const isFocused = state.index === index;
        const { options } = descriptors[route.key];
        const color = isFocused
          ? colors.accent
          : colors.textSecondary;
        const Icon = config.Icon;

        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        const onLongPress = () => {
          emitter.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? config.label}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            className="min-h-[44px] flex-1 items-center justify-center gap-1 py-0.5 active:opacity-75"
          >
            <Icon size={21} color={color} strokeWidth={isFocused ? 2.25 : 1.9} />
            <Text
              style={{ color }}
              className={`text-[11px] ${
                isFocused ? 'font-semibold' : 'font-medium'
              }`}
            >
              {config.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
