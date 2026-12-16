import { ChevronRight } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { MediaImage } from '@/components/media/MediaImage';
import { useAppTheme } from '@/store/settingsStore';
import {
  type LibraryEntry,
  MEDIA_TYPE_LABELS,
  type MediaItem,
} from '@/types/media';

interface YourNextAdventureProps {
  entries: LibraryEntry[];
  onItemPress: (item: MediaItem) => void;
  onExploreLibraryPress: () => void;
}

export function YourNextAdventure({
  entries,
  onItemPress,
  onExploreLibraryPress,
}: YourNextAdventureProps) {
  const { colors } = useAppTheme();
  const nextEntry = entries.find(
    (entry) => entry.status === 'to_watch' || entry.status === 'to_play'
  );

  if (!nextEntry) {
    return null;
  }

  const { item, note } = nextEntry;

  return (
    <View className="px-4">
      <Text className="mb-3 text-[19px] font-bold tracking-tight text-text-primary">
        Your Next Adventure
      </Text>

      <Pressable
        onPress={() => onItemPress(item)}
        accessibilityRole="button"
        accessibilityLabel={`Continue ${item.title} from your library`}
        className="flex-row items-center rounded-2xl bg-surface p-3 active:opacity-85"
      >
        <MediaImage
          uri={item.posterUrl}
          mediaType={item.mediaType}
          title={item.title}
          style={{ width: 72, height: 108, borderRadius: 10 }}
        />

        <View className="ml-3.5 flex-1 justify-between py-0.5">
          <View>
            <View className="mb-1.5 flex-row items-center gap-2">
              <View
                style={{ backgroundColor: colors.accentSoft }}
                className="rounded-md px-2 py-0.5"
              >
                <Text className="text-[10.5px] font-semibold uppercase tracking-wide text-accent">
                  {MEDIA_TYPE_LABELS[item.mediaType]}
                </Text>
              </View>
              <Text className="text-[12px] text-text-secondary">
                {item.releaseYear}
              </Text>
            </View>

            <Text
              numberOfLines={2}
              className="text-[16px] font-bold leading-5 text-text-primary"
            >
              {item.title}
            </Text>

            <Text
              numberOfLines={2}
              className="mt-1 text-[13px] text-text-secondary"
            >
              {note ?? 'Waiting in your collection.'}
            </Text>
          </View>

          <Pressable
            onPress={onExploreLibraryPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Explore your library"
            className="mt-2.5 flex-row items-center self-start active:opacity-70"
          >
            <Text className="text-[12.5px] font-semibold text-accent">
              Explore Library
            </Text>
            <ChevronRight
              size={14}
              color={colors.accent}
              strokeWidth={2.2}
            />
          </Pressable>
        </View>
      </Pressable>
    </View>
  );
}
