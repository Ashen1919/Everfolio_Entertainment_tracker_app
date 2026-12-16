import {
  Clapperboard,
  Database,
  Gamepad2,
  HardDrive,
  Layers,
  type LucideIcon,
  Tv,
} from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SettingsGroup } from '@/components/settings/SettingsGroup';
import { SettingsScreenHeader } from '@/components/settings/SettingsScreenHeader';
import { useAppTheme } from '@/store/settingsStore';

interface StorageMetricRowProps {
  icon: LucideIcon;
  label: string;
  value: string;
  showDivider?: boolean;
}

function StorageMetricRow({
  icon: Icon,
  label,
  value,
  showDivider = true,
}: StorageMetricRowProps) {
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
      <View className="flex-row items-center">
        <View
          style={{ backgroundColor: colors.accentSoft }}
          className="h-8 w-8 items-center justify-center rounded-xl"
        >
          <Icon size={16} color={colors.accent} strokeWidth={1.9} />
        </View>
        <Text className="ml-3 text-[14px] font-medium text-text-primary">
          {label}
        </Text>
      </View>

      <Text className="text-[13px] font-semibold text-text-secondary">
        {value}
      </Text>
    </View>
  );
}

export default function StorageSettingsScreen() {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <SettingsScreenHeader
        title="Storage"
        description="Information about the data stored locally by Everfolio."
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="gap-5">
          {/* SQLite unavailable notice */}
          <View className="px-4">
            <View
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
                borderRadius: 16,
              }}
              className="items-center px-5 py-6"
            >
              <View
                style={{ backgroundColor: colors.accentSoft }}
                className="mb-3 h-12 w-12 items-center justify-center rounded-2xl"
              >
                <Database size={22} color={colors.accent} strokeWidth={2} />
              </View>
              <Text className="text-center text-[15px] font-bold text-text-primary">
                Local SQLite Database Not Connected
              </Text>
              <Text className="mt-1.5 text-center text-[12.5px] leading-5 text-text-secondary">
                Collection screens currently use sample mock data. Real database
                counts and file sizes will appear here once SQLite persistence
                is integrated.
              </Text>
            </View>
          </View>

          <SettingsGroup title="Local Database">
            <StorageMetricRow
              icon={Clapperboard}
              label="Saved Movies"
              value="Unavailable"
            />
            <StorageMetricRow
              icon={Tv}
              label="Saved TV Shows"
              value="Unavailable"
            />
            <StorageMetricRow
              icon={Gamepad2}
              label="Saved Games"
              value="Unavailable"
            />
            <StorageMetricRow
              icon={Layers}
              label="Total Collection Items"
              value="Unavailable"
            />
            <StorageMetricRow
              icon={HardDrive}
              label="Database Size"
              value="Unavailable"
              showDivider={false}
            />
          </SettingsGroup>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
