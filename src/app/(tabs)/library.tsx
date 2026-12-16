import { type Href, useRouter } from "expo-router";
import { Search, SlidersHorizontal, X } from "lucide-react-native";
import { useCallback, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { CollectionCard } from "@/components/library/CollectionCard";
import { MidnightViolet } from "@/constants/theme";
import {
  getCollectionCount,
  LIBRARY_SECTIONS,
  MOCK_LIBRARY_ENTRIES,
} from "@/data/mockLibrary";
import type { LibraryStatus, MediaType } from "@/types/media";

type MediaFilter = "all" | MediaType;

const FILTER_OPTIONS: { key: MediaFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "movie", label: "Movies" },
  { key: "tv", label: "TV Shows" },
  { key: "game", label: "Games" },
];

export default function LibraryScreen() {
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const [showSearch, setShowSearch] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");

  // 16px left + 16px right padding (32) + 12px gap between 2 columns = 44
  const cardWidth = Math.floor((screenWidth - 44) / 2);

  const filteredEntries = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    return MOCK_LIBRARY_ENTRIES.filter((entry) => {
      const matchesType =
        mediaFilter === "all" || entry.item.mediaType === mediaFilter;
      if (!matchesType) {
        return false;
      }
      if (!trimmed) {
        return true;
      }
      return entry.item.title.toLowerCase().includes(trimmed);
    });
  }, [mediaFilter, searchQuery]);

  const handleToggleSearch = useCallback(() => {
    setShowSearch((prev) => {
      if (prev) {
        setSearchQuery("");
      }
      return !prev;
    });
  }, []);

  const handleToggleFilters = useCallback(() => {
    setShowFilters((prev) => {
      if (prev) {
        setMediaFilter("all");
      }
      return !prev;
    });
  }, []);

  const handleCollectionPress = useCallback(
    (mediaType: MediaType, status: LibraryStatus) => {
      router.push(
        `/library/collection?mediaType=${mediaType}&status=${status}` as Href,
      );
    },
    [router],
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="h-[52px] flex-row items-center justify-between px-4">
        <Text
          accessibilityRole="header"
          className="text-[22px] font-bold tracking-tight text-text-primary"
        >
          My Library
        </Text>

        <View className="flex-row items-center gap-1">
          <Pressable
            onPress={handleToggleFilters}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Filter library by media type"
            style={
              showFilters || mediaFilter !== "all"
                ? { backgroundColor: MidnightViolet.accentSoft }
                : undefined
            }
            className="h-9 w-9 items-center justify-center rounded-full active:bg-surface"
          >
            <SlidersHorizontal
              size={19}
              color={
                showFilters || mediaFilter !== "all"
                  ? MidnightViolet.accent
                  : MidnightViolet.textPrimary
              }
              strokeWidth={2}
            />
          </Pressable>

          <Pressable
            onPress={handleToggleSearch}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Search my library"
            style={
              showSearch
                ? { backgroundColor: MidnightViolet.accentSoft }
                : undefined
            }
            className="h-9 w-9 items-center justify-center rounded-full active:bg-surface"
          >
            <Search
              size={20}
              color={
                showSearch ? MidnightViolet.accent : MidnightViolet.textPrimary
              }
              strokeWidth={2}
            />
          </Pressable>
        </View>
      </View>

      {showSearch ? (
        <View className="px-4 pb-2 pt-1">
          <View
            style={{
              backgroundColor: MidnightViolet.surface,
              borderColor: MidnightViolet.borderSubtle,
              borderWidth: 1,
            }}
            className="h-11 flex-row items-center rounded-xl px-3"
          >
            <Search
              size={17}
              color={MidnightViolet.textMuted}
              strokeWidth={2}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Filter library by title..."
              placeholderTextColor={MidnightViolet.textMuted}
              selectionColor={MidnightViolet.accent}
              autoFocus
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              className="ml-2.5 flex-1 text-[14px] text-text-primary"
            />
            {searchQuery.length > 0 ? (
              <Pressable
                onPress={() => setSearchQuery("")}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Clear library filter"
                className="h-6 w-6 items-center justify-center rounded-full active:bg-surface-elevated"
              >
                <X
                  size={15}
                  color={MidnightViolet.textSecondary}
                  strokeWidth={2}
                />
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : null}

      {showFilters ? (
        <View className="flex-row gap-2 px-4 pb-2 pt-1">
          {FILTER_OPTIONS.map((option) => {
            const selected = mediaFilter === option.key;
            return (
              <Pressable
                key={option.key}
                onPress={() => setMediaFilter(option.key)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={{
                  backgroundColor: selected
                    ? MidnightViolet.accentSoft
                    : MidnightViolet.surface,
                  borderColor: selected
                    ? MidnightViolet.accent
                    : MidnightViolet.borderSubtle,
                  borderWidth: 1,
                }}
                className="rounded-full px-3.5 py-1.5 active:opacity-80"
              >
                <Text
                  style={{
                    color: selected
                      ? MidnightViolet.accent
                      : MidnightViolet.textSecondary,
                  }}
                  className="text-[12.5px] font-semibold"
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: 18, paddingBottom: 32 }}
      >
        <Animated.View entering={FadeIn.duration(260)}>
          {LIBRARY_SECTIONS.map((section, sectionIndex) => {
            const sectionTotal = section.cards.reduce(
              (sum, card) =>
                sum +
                getCollectionCount(
                  filteredEntries,
                  card.mediaType,
                  card.status,
                ),
              0,
            );
            const formattedTotal = String(sectionTotal).padStart(2, "0");
            const isLastSection = sectionIndex === LIBRARY_SECTIONS.length - 1;

            return (
              <View
                key={section.id}
                style={{
                  borderBottomWidth: isLastSection ? 0 : 1,
                  borderBottomColor: "rgba(245, 245, 247, 0.24)",
                  paddingBottom: isLastSection ? 8 : 22,
                  marginBottom: isLastSection ? 0 : 22,
                }}
              >
                <View className="mb-3.5 flex-row items-center justify-between px-4">
                  <Text className="flex-1 pr-3 text-[18px] font-bold tracking-tight text-text-primary">
                    {section.title}
                  </Text>

                  <View
                    style={{ backgroundColor: MidnightViolet.accentSoft }}
                    className="rounded-full px-2.5 py-1"
                  >
                    <Text
                      style={{ color: "#A78BFA" }}
                      className="text-[11.5px] font-semibold"
                    >
                      {formattedTotal} {sectionTotal === 1 ? "item" : "items"}
                    </Text>
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    paddingHorizontal: 10,
                  }}
                >
                  {section.cards.map((card) => (
                    <View key={card.id} style={{ width: "50%", padding: 6 }}>
                      <CollectionCard
                        mediaType={card.mediaType}
                        mediaLabel={card.mediaLabel}
                        statusLabel={card.statusLabel}
                        count={getCollectionCount(
                          filteredEntries,
                          card.mediaType,
                          card.status,
                        )}
                        onPress={() =>
                          handleCollectionPress(card.mediaType, card.status)
                        }
                      />
                    </View>
                  ))}
                </View>
              </View>
            );
          })}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
