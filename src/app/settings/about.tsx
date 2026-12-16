import { Image } from 'expo-image';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SettingsGroup } from '@/components/settings/SettingsGroup';
import { SettingsScreenHeader } from '@/components/settings/SettingsScreenHeader';
import { getAppMetadata, useAppTheme } from '@/store/settingsStore';

const APP_ICON = require('../../../assets/images/icon.png');

interface DetailRowProps {
  label: string;
  value: string;
  showDivider?: boolean;
}

function DetailRow({ label, value, showDivider = true }: DetailRowProps) {
  const { colors } = useAppTheme();
  return (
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
      <Text className="text-[13.5px] font-medium text-text-secondary">
        {label}
      </Text>
      <Text className="text-[13.5px] font-semibold text-text-primary">
        {value}
      </Text>
    </View>
  );
}

export default function AboutEverfolioScreen() {
  const { name, version } = getAppMetadata();
  const { colors, resolvedTheme } = useAppTheme();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <SettingsScreenHeader title="About Everfolio" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="gap-5">
          {/* App Identity */}
          <View className="items-center px-6 pt-2">
            <Image
              source={APP_ICON}
              contentFit="cover"
              style={{
                width: 76,
                height: 76,
                borderRadius: 20,
                backgroundColor: colors.surface,
              }}
              accessibilityLabel="Everfolio app icon"
            />
            <Text className="mt-3.5 text-[20px] font-bold text-text-primary">
              {name}
            </Text>
            <Text className="mt-1 text-center text-[13.5px] leading-5 text-text-secondary">
              Your personal entertainment tracker for movies, TV shows, and
              games.
            </Text>
          </View>

          <SettingsGroup title="Application">
            <DetailRow label="App Name" value={name} />
            <DetailRow label="Version" value={version} />
            <DetailRow
              label="Theme"
              value={
                resolvedTheme === 'light'
                  ? 'Soft Lavender'
                  : 'Midnight Violet'
              }
              showDivider={false}
            />
          </SettingsGroup>

          {/* <SettingsGroup title="Technology & Data">
            <DetailRow label="Framework" value="Expo & React Native" />
            <DetailRow label="Navigation" value="Expo Router" />
            <DetailRow
              label="Catalog Data"
              value="Local Mock Catalog"
              showDivider={false}
            />
          </SettingsGroup> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
