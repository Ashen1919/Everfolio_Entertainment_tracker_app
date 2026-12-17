import '../../global.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { vars } from 'nativewind';
import { useEffect, useMemo } from 'react';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { queryClient } from '@/hooks/queries/queryClient';
import { hydrateLibrary } from '@/store/libraryStore';
import { hydrateSettings, useAppTheme } from '@/store/settingsStore';

export default function RootLayout() {
  const { isDark, colors } = useAppTheme();

  useEffect(() => {
    hydrateSettings();
    hydrateLibrary();
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      SystemUI.setBackgroundColorAsync(colors.background).catch(() => {});
    }
  }, [colors.background]);

  const themeVars = useMemo(
    () =>
      vars({
        '--color-background': colors.background,
        '--color-surface': colors.surface,
        '--color-surface-elevated': colors.surfaceElevated,
        '--color-accent': colors.accent,
        '--color-accent-muted': colors.accentSoft,
        '--color-text-primary': colors.textPrimary,
        '--color-text-secondary': colors.textSecondary,
      }),
    [colors]
  );

  const navigationTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.accent,
        background: colors.background,
        card: colors.surface,
        text: colors.textPrimary,
        border: colors.borderSubtle,
        notification: colors.accent,
      },
    };
  }, [isDark, colors]);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView
        style={[themeVars, { flex: 1, backgroundColor: colors.background }]}
      >
        <SafeAreaProvider>
          <ThemeProvider value={navigationTheme}>
            <StatusBar style={isDark ? 'light' : 'dark'} />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.background },
              }}
            >
              <Stack.Screen name="(tabs)" />
              <Stack.Screen
                name="library/collection"
                options={{
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="media/[id]"
                options={{
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="settings/appearance"
                options={{ animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="settings/sorting"
                options={{ animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="settings/storage"
                options={{ animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="settings/backup"
                options={{ animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="settings/about"
                options={{ animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="settings/privacy"
                options={{ animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="settings/licenses"
                options={{ animation: 'slide_from_right' }}
              />
            </Stack>
          </ThemeProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
