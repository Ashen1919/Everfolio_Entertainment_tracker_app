import {
  Database,
  Globe,
  HardDrive,
  type LucideIcon,
  ShieldCheck,
  UserCheck,
} from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SettingsScreenHeader } from '@/components/settings/SettingsScreenHeader';
import { useAppTheme } from '@/store/settingsStore';

interface PrivacySection {
  icon: LucideIcon;
  title: string;
  body: string;
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    icon: HardDrive,
    title: 'Local Collection Data',
    body: 'Your library statuses, watchlists, and personal notes are designed to stay on your device. In the current build, sample mock data is used locally until SQLite persistence is connected.',
  },
  {
    icon: Database,
    title: 'Local SQLite Storage',
    body: 'Everfolio does not sync your personal library to a cloud database. When SQLite storage is enabled, all saved movies, TV shows, and games will be stored strictly on-device.',
  },
  {
    icon: Globe,
    title: 'External Metadata & Internet Access',
    body: 'When online search and external entertainment metadata APIs are connected, search queries and title lookups will require internet access and send the requested search terms to those metadata providers. Images loaded from remote URLs also make standard network requests.',
  },
  {
    icon: ShieldCheck,
    title: 'Personal Collection Sharing',
    body: 'Your personal library entries, ratings, and preferences are not sold or uploaded to Everfolio servers.',
  },
  {
    icon: UserCheck,
    title: 'No Accounts or Authentication',
    body: 'Everfolio does not require user accounts, sign-in, or personal profile information.',
  },
];

export default function PrivacyPolicyScreen() {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <SettingsScreenHeader
        title="Privacy Policy"
        description="How Everfolio handles your library data and network requests."
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
      >
        <View className="gap-3">
          {PRIVACY_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <View
                key={section.title}
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.borderSubtle,
                  borderWidth: 1,
                  borderRadius: 16,
                }}
                className="p-4"
              >
                <View className="flex-row items-center">
                  <View
                    style={{ backgroundColor: colors.accentSoft }}
                    className="h-8 w-8 items-center justify-center rounded-xl"
                  >
                    <Icon size={16} color={colors.accent} strokeWidth={2} />
                  </View>
                  <Text className="ml-3 flex-1 text-[14.5px] font-bold text-text-primary">
                    {section.title}
                  </Text>
                </View>

                <Text className="mt-2.5 text-[13px] leading-5 text-text-secondary">
                  {section.body}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
