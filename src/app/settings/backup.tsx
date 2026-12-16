import { Download, FileJson, Info, Upload } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SettingsScreenHeader } from '@/components/settings/SettingsScreenHeader';
import { useAppTheme } from '@/store/settingsStore';

const BACKUP_FORMAT_VERSION = 1;

export default function BackupRestoreSettingsScreen() {
  const { colors } = useAppTheme();
  const [busyAction, setBusyAction] = useState<'export' | 'import' | null>(
    null
  );

  const handleExport = useCallback(() => {
    setBusyAction('export');
    setTimeout(() => {
      setBusyAction(null);
      Alert.alert(
        'Export Not Yet Connected',
        `JSON backup (format v${BACKUP_FORMAT_VERSION}) requires SQLite storage and Expo file-sharing modules (expo-file-system & expo-sharing) to export your saved collection.`
      );
    }, 200);
  }, []);

  const handleImport = useCallback(() => {
    Alert.alert(
      'Import Library Backup?',
      'Importing a backup file validates format version and metadata before updating your saved collection.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Select Backup File',
          onPress: () => {
            setBusyAction('import');
            setTimeout(() => {
              setBusyAction(null);
              Alert.alert(
                'Import Not Yet Connected',
                `Restoring from a JSON backup (format v${BACKUP_FORMAT_VERSION}) requires expo-document-picker and SQLite storage integration.`
              );
            }, 200);
          },
        },
      ]
    );
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <SettingsScreenHeader
        title="Backup & Restore"
        description="Keep a safe copy of your personal entertainment library."
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="gap-4 px-4">
          {/* Export Card */}
          <Pressable
            onPress={handleExport}
            disabled={busyAction !== null}
            accessibilityRole="button"
            accessibilityLabel="Export Library"
            style={({ pressed }) => ({
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              borderRadius: 16,
              opacity: pressed ? 0.86 : 1,
            })}
            className="p-4"
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View
                  style={{ backgroundColor: colors.accentSoft }}
                  className="h-10 w-10 items-center justify-center rounded-xl"
                >
                  <Download size={20} color={colors.accent} strokeWidth={2} />
                </View>
                <View className="ml-3">
                  <Text className="text-[15px] font-bold text-text-primary">
                    Export Library
                  </Text>
                  <Text className="mt-0.5 text-[12px] text-text-secondary">
                    Save a JSON backup (Format v{BACKUP_FORMAT_VERSION})
                  </Text>
                </View>
              </View>

              {busyAction === 'export' ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : null}
            </View>

            <Text className="mt-3 text-[12.5px] leading-5 text-text-secondary">
              Exports saved movies, TV shows, games, and their library statuses
              into a portable JSON file for safekeeping.
            </Text>
          </Pressable>

          {/* Import Card */}
          <Pressable
            onPress={handleImport}
            disabled={busyAction !== null}
            accessibilityRole="button"
            accessibilityLabel="Import Library"
            style={({ pressed }) => ({
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              borderRadius: 16,
              opacity: pressed ? 0.86 : 1,
            })}
            className="p-4"
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View
                  style={{ backgroundColor: colors.accentSoft }}
                  className="h-10 w-10 items-center justify-center rounded-xl"
                >
                  <Upload size={20} color={colors.accent} strokeWidth={2} />
                </View>
                <View className="ml-3">
                  <Text className="text-[15px] font-bold text-text-primary">
                    Import Library
                  </Text>
                  <Text className="mt-0.5 text-[12px] text-text-secondary">
                    Restore from an Everfolio JSON file
                  </Text>
                </View>
              </View>

              {busyAction === 'import' ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : null}
            </View>

            <Text className="mt-3 text-[12.5px] leading-5 text-text-secondary">
              Validates backup schema, checks format compatibility, handles
              duplicate entries, and confirms before updating your library.
            </Text>
          </Pressable>

          {/* Status Notice */}
          <View
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              borderRadius: 14,
            }}
            className="flex-row items-start p-3.5"
          >
            <View className="mt-0.5">
              <FileJson size={16} color={colors.accent} strokeWidth={2} />
            </View>
            <View className="ml-2.5 flex-1">
              <View className="flex-row items-center gap-1.5">
                <Info size={13} color={colors.textSecondary} />
                <Text className="text-[12px] font-semibold text-text-primary">
                  Integration Status
                </Text>
              </View>
              <Text className="mt-1 text-[12px] leading-4 text-text-secondary">
                Backup & Restore actions are wired to confirmation flows and
                ready for SQLite, expo-file-system, expo-sharing, and
                expo-document-picker integration.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
