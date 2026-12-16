export type ResolvedTheme = 'light' | 'dark';

export interface ThemePalette {
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  cardSurface: string;
  cardBorder: string;
  navBackground: string;
  accent: string;
  accentSecondary: string;
  accentSoft: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderSubtle: string;
  overlayDark: string;
  star: string;
  destructive: string;
  destructiveSoft: string;
  shimmerColors: readonly [string, string, string];
}

export const MidnightViolet: ThemePalette = {
  background: '#101116',
  surface: '#22232D',
  surfaceElevated: '#2A2B37',
  surfaceMuted: '#1B1C24',
  cardSurface: '#1B1C24',
  cardBorder: 'rgba(245, 245, 247, 0.12)',
  navBackground: '#14151C',
  accent: '#8B5CF6',
  accentSecondary: '#A78BFA',
  accentSoft: 'rgba(139, 92, 246, 0.18)',
  textPrimary: '#F5F5F7',
  textSecondary: '#A8A8B5',
  textMuted: '#7C7D8C',
  borderSubtle: 'rgba(245, 245, 247, 0.08)',
  overlayDark: 'rgba(16, 17, 22, 0.85)',
  star: '#F5B942',
  destructive: '#F87171',
  destructiveSoft: 'rgba(248, 113, 113, 0.14)',
  shimmerColors: ['#2A2B37', '#22232D', '#16171F'],
};

export const SoftLavender: ThemePalette = {
  background: '#F7F7FB',
  surface: '#FFFFFF',
  surfaceElevated: '#EFECF8',
  surfaceMuted: '#EFECF8',
  cardSurface: '#FFFFFF',
  cardBorder: '#E8E6F0',
  navBackground: '#FFFFFF',
  accent: '#7952D6',
  accentSecondary: '#A78BFA',
  accentSoft: 'rgba(121, 82, 214, 0.12)',
  textPrimary: '#20202B',
  textSecondary: '#777789',
  textMuted: '#8E8EA0',
  borderSubtle: '#E8E6F0',
  overlayDark: 'rgba(32, 32, 43, 0.5)',
  star: '#E5A024',
  destructive: '#DC2626',
  destructiveSoft: 'rgba(220, 38, 38, 0.1)',
  shimmerColors: ['#EFECF8', '#E8E6F0', '#F7F7FB'],
};

export function getThemePalette(resolvedTheme: ResolvedTheme): ThemePalette {
  return resolvedTheme === 'light' ? SoftLavender : MidnightViolet;
}

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  section: 28,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;
