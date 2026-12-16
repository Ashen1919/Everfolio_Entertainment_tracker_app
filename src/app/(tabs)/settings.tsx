import { Image } from 'expo-image';
import { type Href, useRouter } from 'expo-router';
import {
  ArrowDownUp,
  Database,
  Download,
  Info,
  Moon,
  Scale,
  ShieldCheck,
  Trash2,
} from 'lucide-react-native';
import { useCallback } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SettingsGroup } from '@/components/settings/SettingsGroup';
import { SettingsRow } from '@/components/settings/SettingsRow';
import {
  APPEARANCE_LABELS,
  getAppMetadata,
  SORT_OPTION_SHORT_LABELS,
  useAppTheme,
  useSettings,
} from '@/store/settingsStore';

const APP_ICON = require('../../../assets/images/icon.png');

export default function SettingsScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { appearance, defaultSort } = useSettings();
  const { name, version } = getAppMetadata();

  const navigate = useCallback(
    (path: string) => {
      router.push(path as Href);
    },
    [router]
  );

  const handleClearLibrary = useCallback(() => {
    Alert.alert(
      'Clear Library?',
      'All saved movies, TV shows, and games will be permanently removed. This action cannot be undone unless you have a backup.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear Library',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'SQLite Not Connected',
              'Local SQLite storage is not yet connected in this build. Your app preferences remain unchanged.'
            );
          },
        },
      ]
    );
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="h-[52px] justify-center px-4">
        <Text
          accessibilityRole="header"
          className="text-[22px] font-bold tracking-tight text-text-primary"
        >
          Settings
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 32 }}
      >
        <Animated.View entering={FadeIn.duration(240)} className="gap-6">
          {/* App Identity Card */}
          <View className="px-4">
            <View
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
                borderRadius: 16,
              }}
              className="flex-row items-center p-3.5"
            >
              <Image
                source={APP_ICON}
                contentFit="cover"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: colors.surfaceElevated,
                }}
                accessibilityLabel="Everfolio app icon"
              />

              <View className="ml-3.5 flex-1">
                <View className="flex-row items-center gap-2">
                  <Text className="text-[16px] font-bold text-text-primary">
                    {name}
                  </Text>
                  <View
                    style={{ backgroundColor: colors.accentSoft }}
                    className="rounded-full px-2 py-0.5"
                  >
                    <Text
                      style={{ color: colors.accent }}
                      className="text-[10.5px] font-semibold"
                    >
                      Personal Library
                    </Text>
                  </View>
                </View>

                <Text className="mt-0.5 text-[12.5px] text-text-secondary">
                  Your personal entertainment tracker
                </Text>
              </View>
            </View>
          </View>

          {/* A. Preferences */}
          <SettingsGroup title="Preferences">
            <SettingsRow
              icon={Moon}
              title="Appearance"
              description="Choose your preferred app appearance."
              value={APPEARANCE_LABELS[appearance]}
              onPress={() => navigate('/settings/appearance')}
            />
            <SettingsRow
              icon={ArrowDownUp}
              title="Default Sorting"
              description="Choose how your collections are sorted."
              value={SORT_OPTION_SHORT_LABELS[defaultSort]}
              showDivider={false}
              onPress={() => navigate('/settings/sorting')}
            />
          </SettingsGroup>

          {/* B. Data & Storage */}
          <SettingsGroup title="Data & Storage">
            <SettingsRow
              icon={Database}
              title="Storage"
              description="View local storage information."
              onPress={() => navigate('/settings/storage')}
            />
            <SettingsRow
              icon={Download}
              title="Backup & Restore"
              description="Export or import your library."
              onPress={() => navigate('/settings/backup')}
            />
            <SettingsRow
              icon={Trash2}
              title="Clear Library"
              description="Remove all saved collection data."
              destructive
              showChevron={false}
              showDivider={false}
              onPress={handleClearLibrary}
            />
          </SettingsGroup>

          {/* C. About */}
          <SettingsGroup title="About">
            <SettingsRow
              icon={Info}
              title="About Everfolio"
              description="Application information and version details."
              onPress={() => navigate('/settings/about')}
            />
            <SettingsRow
              icon={ShieldCheck}
              title="Privacy Policy"
              description="Learn how your data is handled."
              onPress={() => navigate('/settings/privacy')}
            />
            {/* <SettingsRow
              icon={Scale}
              title="Open-source Licenses"
              description="View third-party libraries and their licenses."
              showDivider={false}
              onPress={() => navigate('/settings/licenses')}
            /> */}
          </SettingsGroup>

          {/* D. Version Footer */}
          <View className="items-center pt-1">
            <Text className="text-[12.5px] font-semibold text-text-secondary">
              {name}
            </Text>
            <Text className="mt-0.5 text-[11.5px] text-text-secondary opacity-70">
              Version {version}
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
