// src/theme/tokens.ts
// Design system tokens matching the Heatup dark-slate & emerald turf mockups

export const colors = {
  // Backgrounds
  bgBase: '#0B1114',       // Deep dark slate background
  bgSurface: '#131C21',    // Card / container surface
  bgSurfaceAlt: '#19252B', // Elevated input / modal surface
  bgEmeraldTint: '#0D261C',// Deep forest emerald gradient accent

  // Brand & Primary Accents
  accentLime: '#C6FF00',   // Primary CTA, active tab, progress bar
  accentMint: '#10B981',   // Emerald turf accent, win status, confirmed
  accentMintGlow: 'rgba(16, 185, 129, 0.20)',

  // Semantic & Badges
  gold: '#F59E0B',         // 1st Place trophy, MVP, competitive
  bronze: '#B45309',       // Fairplay Bronze
  danger: '#EF4444',       // Loss / logout / alert
  warning: '#F59E0B',      // Draw / waitlist
  info: '#38BDF8',         // Away team / info badge

  // Text
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textOnAccent: '#0B1114',

  // Borders
  borderSubtle: '#1E2D35',
  borderActive: '#C6FF00',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 9999,
} as const;
