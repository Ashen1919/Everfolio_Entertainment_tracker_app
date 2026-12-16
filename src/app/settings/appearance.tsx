import { Info } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SelectableOptionRow } from '@/components/settings/SelectableOptionRow';
import { SettingsGroup } from '@/components/settings/SettingsGroup';
import { SettingsScreenHeader } from '@/components/settings/SettingsScreenHeader';
import {
  type AppearanceOption,
  settingsStore,
  useAppTheme,
  useSettings,
} from '@/store/settingsStore';

const APPEARANCE_OPTIONS: {
  key: AppearanceOption;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'dark',
    title: 'Dark',
    subtitle: 'Midnight Violet dark interface.',
  },
  {
    key: 'light',
    title: 'Light',
    subtitle: 'Save Light as your preferred appearance.',
  },
  {
    key: 'system',
    title: 'System',
    subtitle: 'Follow your device appearance setting.',
  },
];

export default function AppearanceSettingsScreen() {
  const { appearance } = useSettings();
  const { colors, resolvedTheme } = useAppTheme();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <SettingsScreenHeader
        title="Appearance"
        description="Choose how Everfolio looks on your device."
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="gap-4">
          <SettingsGroup title="Theme Preference">
            {APPEARANCE_OPTIONS.map((option, index) => (
              <SelectableOptionRow
                key={option.key}
                title={option.title}
                subtitle={option.subtitle}
                selected={appearance === option.key}
                showDivider={index < APPEARANCE_OPTIONS.length - 1}
                onPress={() => settingsStore.setAppearance(option.key)}
              />
            ))}
          </SettingsGroup>

          <View className="px-4">
            <View
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
                borderRadius: 14,
              }}
              className="flex-row items-start p-3.5"
            >
              <Info
                size={16}
                color={colors.accent}
                strokeWidth={2}
                style={{ marginTop: 2 }}
              />
              <Text className="ml-2.5 flex-1 text-[12px] leading-4 text-text-secondary">
                Active theme:{' '}
                {resolvedTheme === 'light'
                  ? 'Soft Lavender (Light)'
                  : 'Midnight Violet (Dark)'}
                . Your selection is saved locally and updates automatically when
                System is selected.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
