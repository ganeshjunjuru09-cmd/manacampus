// Mirrors app/globals.css :root light theme and .dark theme.
// Source of truth: ManaCampus website design system (emerald / gold / charcoal).

export const Colors = {
  // Primary — Deep Royal Emerald
  primary: '#0D4E4C',
  primaryDark: '#0A3B3A',
  primaryLight: '#1A6360',
  primaryForeground: '#FFFFFF',

  // Secondary — Deep Charcoal
  secondary: '#252B31',
  secondaryForeground: '#FFFFFF',

  // Accent — Gold
  accent: '#B8860B',
  accentForeground: '#FFFFFF',

  // Semantic
  success: '#3A9464',
  successForeground: '#FFFFFF',
  warning: '#F59E0B',
  warningForeground: '#1F1F1F',
  destructive: '#DC2626',
  destructiveForeground: '#FFFFFF',

  // Neutrals — light theme
  background: '#FFFFFF',
  foreground: '#1F1F1F',
  card: '#FFFFFF',
  cardForeground: '#1F1F1F',
  muted: '#F0F0F0',
  mutedForeground: '#6B6B6B',
  border: '#E5E5E5',
  ring: '#0D4E4C',

  // Structural dark surface (nav, gaps, separators)
  surfaceDark: '#1A1A1E',
  surfaceDarkForeground: '#EBEBEB',
  gap: '#DBDBDB',

  // Dark theme
  backgroundDark: '#121212',
  foregroundDark: '#EBEBEB',
  cardDark: '#1A1A1A',
  mutedDark: '#272727',
  mutedForegroundDark: '#999999',
  borderDark: '#2E2E2E',
  primaryDarkTheme: '#1F6B68',
  accentDark: '#D4A017',

  // Blood urgency (web blood-request conventions)
  critical: '#DC2626',
  urgent: '#D97706',
  moderate: '#0D4E4C',
} as const;

export type ThemeColors = typeof Colors;
