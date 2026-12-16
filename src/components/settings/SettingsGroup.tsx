import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';

interface SettingsGroupProps {
  title?: string;
  children: ReactNode;
}

export function SettingsGroup({ title, children }: SettingsGroupProps) {
  const { colors } = useAppTheme();
  return (
    <View className="px-4">
      {title ? (
        <Text className="mb-2.5 px-1 text-[12px] font-semibold uppercase tracking-wider text-text-secondary">
          {title}
        </Text>
      ) : null}

      <View
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderWidth: 1,
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        {children}
      </View>
    </View>
  );
}
