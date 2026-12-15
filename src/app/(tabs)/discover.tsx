import { useLocalSearchParams } from 'expo-router';
import { Search, X } from 'lucide-react-native';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SearchVectorIllustration } from '@/components/discover/SearchVectorIllustration';
import { MidnightViolet } from '@/constants/theme';

export default function DiscoverScreen() {
  const { focusSearch } = useLocalSearchParams<{ focusSearch?: string }>();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (focusSearch !== 'true') {
      return;
    }

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    return () => clearTimeout(timer);
  }, [focusSearch]);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="px-4 pt-3 pb-3">
        <Text
          accessibilityRole="header"
          className="text-[28px] font-bold tracking-tight text-text-primary"
        >
          Search
        </Text>

        <View
          style={{
            backgroundColor: MidnightViolet.surface,
            borderColor: isFocused
              ? MidnightViolet.accent
              : MidnightViolet.borderSubtle,
            borderWidth: 1,
          }}
          className="mt-3.5 h-12 flex-row items-center rounded-2xl px-3.5"
        >
          <Search
            size={19}
            color={
              isFocused ? MidnightViolet.accent : MidnightViolet.textMuted
            }
            strokeWidth={2}
          />

          <TextInput
            ref={inputRef}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search Movies, Tv Shows and Games"
            placeholderTextColor={MidnightViolet.textMuted}
            selectionColor={MidnightViolet.accent}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Search Movies, Tv Shows and Games"
            className="ml-2.5 flex-1 text-[15px] text-text-primary"
          />

          {query.length > 0 && (
            <Pressable
              onPress={() => setQuery('')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              className="ml-1.5 h-7 w-7 items-center justify-center rounded-full active:bg-surface-elevated"
            >
              <X
                size={16}
                color={MidnightViolet.textSecondary}
                strokeWidth={2}
              />
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={Keyboard.dismiss}
          className="flex-1 items-center justify-center px-6 pb-10"
        >
          <SearchVectorIllustration size={220} />

          <Text className="mt-4 text-center text-base font-semibold text-text-primary">
            Explore your next favorite
          </Text>
          <Text className="mt-1.5 max-w-[260px] text-center text-sm leading-5 text-text-secondary">
            Type a title above to search across movies, TV shows, and games.
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
