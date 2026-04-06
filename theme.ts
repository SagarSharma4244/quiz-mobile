// ─────────────────────────────────────────────
//  Quiz App — Design Tokens
//  Single source of truth for all design values.
//
//  Usage:
//    import { colors, spacing, typography } from '@/theme'
//
//  Also consumed by tailwind.config.js via require('./src/theme')
// ─────────────────────────────────────────────

// ── COLORS ──────────────────────────────────
export const colors = {
  // Primary — Green
  primary:          '#53B175',
  primaryDark:      '#379A5F',
  primaryLight:     '#B7DFC8',
  primarySurface:   '#F4FBF7',

  // Secondary — Orange
  secondary:        '#F8A44C',
  secondaryDark:    '#E08320',
  secondaryLight:   '#FDE8CB',
  secondarySurface: '#FFF9F0',

  // Semantic
  error:            '#F7453C',
  errorLight:       '#FFC5C2',
  errorSurface:     '#FFF4F4',

  warning:          '#FDE74C',
  warningSurface:   '#FFFCE5',

  accent:           '#7B61FF',
  accentSurface:    '#F0EDFF',

  // Neutrals
  neutral900:       '#181725',
  neutral800:       '#2C2C2C',
  neutral600:       '#7C7C7C',
  neutral400:       '#B3B3B3',
  neutral200:       '#E2E2E2',
  neutral100:       '#F2F3F2',
  neutral50:        '#FAFAFA',
  white:            '#FFFFFF',
  black:            '#000000',

  // Transparent
  transparent:      'transparent',
} as const

// ── TYPOGRAPHY ──────────────────────────────
// Font families — make sure these match your
// loaded font names in your React Native project
export const fontFamily = {
  regular:   'PlusJakartaSans_400Regular',
  medium:    'PlusJakartaSans_500Medium',
  semiBold:  'PlusJakartaSans_600SemiBold',
  bold:      'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
  systemRegular: 'System',
  systemBold:    'System',
} as const

export const fontSize = {
  h1:       32,
  h2:       24,
  h3:       20,
  subtitle: 18,
  bodyLg:   16,
  body:     14,
  caption:  12,
  overline: 10,
} as const

export const lineHeight = {
  h1:       40,
  h2:       32,
  h3:       28,
  subtitle: 26,
  bodyLg:   24,
  body:     22,
  caption:  18,
  overline: 16,
} as const

export const fontWeight = {
  regular:   '400',
  medium:    '500',
  semiBold:  '600',
  bold:      '700',
  extraBold: '800',
} as const

export const letterSpacing = {
  tight:  -0.5,
  normal:  0,
  wide:    0.1,
  wider:   0.2,
  widest:  0.8,
} as const

// Pre-composed text styles — use these directly
// in your components for consistency
export const textStyles = {
  h1: {
    fontFamily:    fontFamily.extraBold,
    fontSize:      fontSize.h1,
    lineHeight:    lineHeight.h1,
    letterSpacing: letterSpacing.tight,
    color:         colors.neutral900,
  },
  h2: {
    fontFamily:    fontFamily.bold,
    fontSize:      fontSize.h2,
    lineHeight:    lineHeight.h2,
    letterSpacing: letterSpacing.tight,
    color:         colors.neutral900,
  },
  h3: {
    fontFamily:    fontFamily.bold,
    fontSize:      fontSize.h3,
    lineHeight:    lineHeight.h3,
    letterSpacing: letterSpacing.normal,
    color:         colors.neutral900,
  },
  subtitle: {
    fontFamily:    fontFamily.semiBold,
    fontSize:      fontSize.subtitle,
    lineHeight:    lineHeight.subtitle,
    letterSpacing: letterSpacing.normal,
    color:         colors.neutral900,
  },
  bodyLg: {
    fontFamily:    fontFamily.semiBold,
    fontSize:      fontSize.bodyLg,
    lineHeight:    lineHeight.bodyLg,
    letterSpacing: letterSpacing.wide,
    color:         colors.neutral900,
  },
  body: {
    fontFamily:    fontFamily.regular,
    fontSize:      fontSize.body,
    lineHeight:    lineHeight.body,
    letterSpacing: letterSpacing.wide,
    color:         colors.neutral600,
  },
  caption: {
    fontFamily:    fontFamily.medium,
    fontSize:      fontSize.caption,
    lineHeight:    lineHeight.caption,
    letterSpacing: letterSpacing.wider,
    color:         colors.neutral600,
  },
  overline: {
    fontFamily:    fontFamily.bold,
    fontSize:      fontSize.overline,
    lineHeight:    lineHeight.overline,
    letterSpacing: letterSpacing.widest,
    textTransform: 'uppercase' as const,
    color:         colors.neutral600,
  },
  // Specific use-case styles
  price: {
    fontFamily:    fontFamily.bold,
    fontSize:      fontSize.bodyLg,
    lineHeight:    lineHeight.bodyLg,
    color:         colors.neutral900,
  },
  buttonLabel: {
    fontFamily:    fontFamily.semiBold,
    fontSize:      fontSize.bodyLg,
    lineHeight:    lineHeight.bodyLg,
    letterSpacing: letterSpacing.wide,
  },
  inputLabel: {
    fontFamily:    fontFamily.semiBold,
    fontSize:      fontSize.body,
    lineHeight:    lineHeight.body,
    color:         colors.neutral900,
  },
  placeholder: {
    fontFamily:    fontFamily.regular,
    fontSize:      fontSize.body,
    color:         colors.neutral400,
  },
} as const

// ── SPACING ─────────────────────────────────
// 8px base grid
export const spacing = {
  0:    0,
  0.5:  2,
  1:    4,
  2:    8,
  3:    12,
  4:    16,
  5:    20,
  6:    24,
  7:    28,
  8:    32,
  10:   40,
  12:   48,
  16:   64,
  20:   80,
  // Named aliases
  xs:   4,
  sm:   8,
  md:   16,
  lg:   24,
  xl:   32,
  xxl:  48,
} as const

// ── BORDER RADIUS ───────────────────────────
export const radius = {
  none: 0,
  xs:   4,
  sm:   8,
  md:   12,
  lg:   18,
  xl:   24,
  xxl:  32,
  full: 999,
} as const

// ── SHADOWS ─────────────────────────────────
// iOS uses shadow* props, Android uses elevation
export const shadows = {
  none: {
    shadowColor:   'transparent',
    shadowOffset:  { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius:  0,
    elevation:     0,
  },
  sm: {
    shadowColor:   colors.black,
    shadowOffset:  { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius:  4,
    elevation:     2,
  },
  md: {
    shadowColor:   colors.black,
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius:  16,
    elevation:     4,
  },
  lg: {
    shadowColor:   colors.black,
    shadowOffset:  { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius:  32,
    elevation:     8,
  },
} as const

// ── LAYOUT ──────────────────────────────────
export const layout = {
  // Base screen dimensions (iPhone 14)
  screenWidth:       390,
  screenHeight:      844,

  // Padding
  screenPaddingH:    20,   // horizontal screen padding
  screenPaddingV:    24,   // vertical screen padding

  // Content
  contentWidth:      350,  // screenWidth - (screenPaddingH * 2)

  // iOS chrome
  statusBarHeight:   44,
  navBarHeight:      98,
  tabBarHeight:      83,   // includes home indicator

  // Grid
  gridColumns:       2,
  gridGutter:        15,

  // Touch targets
  minTouchTarget:    44,

  // Component sizes
  buttonHeightSm:    36,
  buttonHeightMd:    52,
  buttonHeightLg:    60,
  inputHeight:       52,
  iconSize:          24,
  iconSizeSm:        18,
  iconSizeLg:        32,
  avatarSm:          36,
  avatarMd:          52,
  avatarLg:          80,
  productCardWidth:  173,
  productImageSize:  96,
  categoryCardWidth: 248,
  categoryCardHeight:105,
  bannerHeight:      115,
  bottomNavHeight:   83,
} as const

// ── Z-INDEX ──────────────────────────────────
export const zIndex = {
  base:    0,
  card:    10,
  header:  20,
  modal:   30,
  overlay: 40,
  toast:   50,
} as const

// ── ANIMATION ───────────────────────────────
export const animation = {
  durationFast:   150,
  durationNormal: 250,
  durationSlow:   400,
} as const

// ── THEME OBJECT ────────────────────────────
// One unified export — use this if you want to
// pass the whole theme via Context or Gluestack
const theme = {
  colors,
  fontFamily,
  fontSize,
  lineHeight,
  fontWeight,
  letterSpacing,
  textStyles,
  spacing,
  radius,
  shadows,
  layout,
  zIndex,
  animation,
} as const

export type Theme       = typeof theme
export type Colors      = typeof colors
export type Spacing     = typeof spacing
export type Radius      = typeof radius
export type TextStyles  = typeof textStyles

export default theme
