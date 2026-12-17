import { RotateCcw } from 'lucide-react-native';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { useAppTheme } from '@/store/settingsStore';

interface PaginatedListFooterProps {
  isLoadingMore: boolean;
  isLoadMoreError: boolean;
  onRetry: () => void;
}

export function PaginatedListFooter({
  isLoadingMore,
  isLoadMoreError,
  onRetry,
}: PaginatedListFooterProps) {
  const { colors } = useAppTheme();

  if (isLoadingMore) {
    return (
      <View className="items-center justify-center py-5">
        <ActivityIndicator size="small" color={colors.accent} />
      </View>
    );
  }

  if (isLoadMoreError) {
    return (
      <View className="items-center justify-center px-4 py-5">
        <Text className="text-xs text-text-secondary">
          Could not load more results.
        </Text>
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          accessibilityLabel="Retry loading more results"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.borderSubtle,
            borderWidth: 1,
          }}
          className="mt-2.5 flex-row items-center gap-1.5 rounded-full px-4 py-2 active:opacity-80"
        >
          <RotateCcw size={14} color={colors.accent} strokeWidth={2} />
          <Text className="text-xs font-semibold text-accent">Retry</Text>
        </Pressable>
      </View>
    );
  }

  return null;
}
