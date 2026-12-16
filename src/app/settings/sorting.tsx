import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SelectableOptionRow } from '@/components/settings/SelectableOptionRow';
import { SettingsGroup } from '@/components/settings/SettingsGroup';
import { SettingsScreenHeader } from '@/components/settings/SettingsScreenHeader';
import {
  type DefaultSortOption,
  settingsStore,
  useSettings,
} from '@/store/settingsStore';

const SORT_OPTIONS: {
  key: DefaultSortOption;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'recent',
    title: 'Recently Added',
    subtitle: 'Show newly added items first.',
  },
  {
    key: 'title_asc',
    title: 'Title: A to Z',
    subtitle: 'Alphabetical order from A to Z.',
  },
  {
    key: 'title_desc',
    title: 'Title: Z to A',
    subtitle: 'Reverse alphabetical order from Z to A.',
  },
  {
    key: 'year_desc',
    title: 'Release Year: Newest First',
    subtitle: 'Most recent releases at the top.',
  },
  {
    key: 'year_asc',
    title: 'Release Year: Oldest First',
    subtitle: 'Classic releases at the top.',
  },
  {
    key: 'rating_desc',
    title: 'Highest Rated',
    subtitle: 'Sort by rating, placing unrated items last.',
  },
];

export default function DefaultSortingSettingsScreen() {
  const { defaultSort } = useSettings();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <SettingsScreenHeader
        title="Default Sorting"
        description="Choose how items are displayed in your collections."
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="gap-4">
          <SettingsGroup title="Collection Order">
            {SORT_OPTIONS.map((option, index) => (
              <SelectableOptionRow
                key={option.key}
                title={option.title}
                subtitle={option.subtitle}
                selected={defaultSort === option.key}
                showDivider={index < SORT_OPTIONS.length - 1}
                onPress={() => settingsStore.setDefaultSort(option.key)}
              />
            ))}
          </SettingsGroup>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
