import '../../global.css';

import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MidnightViolet } from '@/constants/theme';

const EverfolioTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: MidnightViolet.accent,
    background: MidnightViolet.background,
    card: MidnightViolet.surface,
    text: MidnightViolet.textPrimary,
    border: MidnightViolet.borderSubtle,
    notification: MidnightViolet.accent,
  },
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView
      style={{ flex: 1, backgroundColor: MidnightViolet.background }}
    >
      <SafeAreaProvider>
        <ThemeProvider value={EverfolioTheme}>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: MidnightViolet.background },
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
          </Stack>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
