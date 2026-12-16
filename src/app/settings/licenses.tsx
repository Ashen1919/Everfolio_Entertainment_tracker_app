import { ChevronRight, X } from 'lucide-react-native';
import { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SettingsScreenHeader } from '@/components/settings/SettingsScreenHeader';
import { useAppTheme } from '@/store/settingsStore';
import {
  getLicenseBody,
  OPEN_SOURCE_LICENSES,
  type OpenSourceLicense,
} from '@/data/licenses';

export default function OpenSourceLicensesScreen() {
  const { colors } = useAppTheme();
  const [selectedPackage, setSelectedPackage] =
    useState<OpenSourceLicense | null>(null);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <SettingsScreenHeader
        title="Open-source Licenses"
        description="Third-party libraries installed in Everfolio and their licenses."
      />

      <FlatList
        data={OPEN_SOURCE_LICENSES}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 32,
        }}
        ItemSeparatorComponent={() => <View className="h-2.5" />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => setSelectedPackage(item)}
            accessibilityRole="button"
            accessibilityLabel={`${item.name}, ${item.license} license`}
            style={({ pressed }) => ({
              backgroundColor: pressed
                ? colors.surfaceElevated
                : colors.surface,
              borderColor: colors.borderSubtle,
              borderWidth: 1,
              borderRadius: 14,
            })}
            className="flex-row items-center justify-between px-4 py-3.5"
          >
            <View className="flex-1 pr-3">
              <Text
                numberOfLines={1}
                className="text-[14.5px] font-semibold text-text-primary"
              >
                {item.name}
              </Text>
              <Text className="mt-0.5 text-[12px] text-text-secondary">
                v{item.version}
              </Text>
            </View>

            <View className="flex-row items-center gap-2">
              <View
                style={{ backgroundColor: colors.accentSoft }}
                className="rounded-md px-2 py-0.5"
              >
                <Text
                  style={{ color: colors.accent }}
                  className="text-[11px] font-semibold"
                >
                  {item.license}
                </Text>
              </View>
              <ChevronRight
                size={15}
                color={colors.textMuted}
                strokeWidth={2}
              />
            </View>
          </Pressable>
        )}
      />

      <Modal
        visible={selectedPackage !== null}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedPackage(null)}
      >
        <View
          style={{ backgroundColor: colors.overlayDark }}
          className="flex-1 justify-end"
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderTopColor: colors.borderSubtle,
              borderTopWidth: 1,
              maxHeight: '78%',
            }}
            className="rounded-t-3xl px-5 pb-8 pt-5"
          >
            <View className="flex-row items-center justify-between pb-3">
              <View className="flex-1 pr-3">
                <Text className="text-[17px] font-bold text-text-primary">
                  {selectedPackage?.name}
                </Text>
                <Text className="mt-0.5 text-[12px] text-text-secondary">
                  v{selectedPackage?.version} · {selectedPackage?.license}{' '}
                  License
                </Text>
              </View>

              <Pressable
                onPress={() => setSelectedPackage(null)}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Close license details"
                className="h-9 w-9 items-center justify-center rounded-full bg-surface-elevated active:opacity-80"
              >
                <X
                  size={18}
                  color={colors.textPrimary}
                  strokeWidth={2}
                />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {selectedPackage ? (
                <View className="gap-3 pt-1">
                  <Text className="text-[12px] text-text-secondary">
                    {selectedPackage.repository}
                  </Text>
                  <Text className="text-[12.5px] leading-5 text-text-secondary">
                    {getLicenseBody(selectedPackage.license)}
                  </Text>
                </View>
              ) : null}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
