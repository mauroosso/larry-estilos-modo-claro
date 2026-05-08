export const brandColors = {
  _900: '#1d2731',
  _800: '#244f7a',
  _700: '#2e669e',
  _600: '#3b82ca',
  _500: '#5dabfa',
  _400: '#67a5e5',
  _300: '#80b4e9',
  _200: '#a8cbf0',
  _100: '#c4dcf5',
  _50: '#ecf4fc',
};

export const greyColors = {
  _900: '#191b1e',
  _800: '#2b2d30',
  _600: '#3c3e40',
  _500: '#62636b',
  _400: '#9ea7bc',
  _300: '#d4d4d6',
  _100: '#ffffff',
};

export const successColors = {
  _700: '#172520',
  _500: '#22c55e',
  _300: '#86efac',
};

export const warningColors = {
  _700: '#231e1d',
  _500: '#f59e0b',
  _300: '#fcd34d',
};

export const errorColors = {
  _800: '#2E1F22',
  _700: '#900b09',
  _600: '#c00f0c',
  _500: '#ef4444',
  _300: '#fca5a5',
  _100: '#fee9e7',
};

export const accentColors = {
  blue: {
    _500: brandColors._900,
    _300: '#418fde',
  },
  purple: {
    _700: '#483983',
    _500: '#775cdf',
  },
};

export const overlayColors = {
  black: {
    '60%': '#0000009999',
    '20%': '#0000003333',
  },
  white: {
    '100%': '#ffffff',
    '0%': '#ffffff0000',
  },
};

/**
 * Dark semantic colors — the original palette, used as the dark theme.
 */
export const darkSemanticColors = {
  backgroundDangerDefault: errorColors._500,
  backgroundDangerHover: errorColors._600,
  backgroundDisabled: '#d9d9d9',
  backgroundScreen: greyColors._900,
  backgroundSurface: greyColors._800,
  backgroundSurfaceSecondary: greyColors._600,
  backgroundPrimary: brandColors._900,
  borderDisabled: '#b3b3b3',
  buttonPrimaryBg: brandColors._500,
  buttonPrimaryText: greyColors._900,
  buttonNeutralBg: greyColors._900,
  buttonSignalBg: errorColors._800,
  inputs: {
    background: greyColors._600,
    placeholder: greyColors._400,
  },
  stroke: {
    active: greyColors._100,
    default: greyColors._600,
    danger: errorColors._500,
  },
  icons: {
    active: greyColors._100,
    default: greyColors._400,
    disabled: greyColors._500,
    highlight: brandColors._500,
    subtle: brandColors._300,
    danger: errorColors._500,
  },
  tags: {
    brandFill: brandColors._900,
    errorFill: errorColors._700,
    errorText: errorColors._500,
    neutralFill: '#ffffff1a',
    infoFill: greyColors._600,
    successFill: successColors._700,
    successText: successColors._500,
    warningFill: warningColors._700,
    warningText: warningColors._500,
  },
  text: {
    disabled: greyColors._800,
    highlight: brandColors._500,
    primary: greyColors._100,
    secondary: greyColors._400,
    tertiary: '#9f9f9f',
    danger: errorColors._700,
    onDanger: errorColors._100,
  },
  warningDefault: warningColors._500,
  matchStateInProgress: brandColors._500,
  matchStateFinished: successColors._500,
  matchStateCancelled: errorColors._500,
  tabsDefault: greyColors._400,
  tabsActive: greyColors._100,
};

/**
 * Light semantic colors — mirrors the shape of darkSemanticColors.
 */
export const lightSemanticColors: SemanticColors = {
  backgroundDangerDefault: errorColors._500,
  backgroundDangerHover: errorColors._600,
  backgroundDisabled: '#e8e9eb',
  backgroundScreen: greyColors._100,
  backgroundSurface: '#f2f3f5',
  backgroundSurfaceSecondary: '#e8e9eb',
  backgroundPrimary: brandColors._50,
  borderDisabled: greyColors._300,
  buttonPrimaryBg: brandColors._500,
  buttonPrimaryText: '#ffffff',
  buttonNeutralBg: '#ffffff',
  buttonSignalBg: errorColors._100,
  inputs: {
    background: '#f2f3f5',
    placeholder: greyColors._400,
  },
  stroke: {
    active: greyColors._900,
    default: greyColors._300,
    danger: errorColors._500,
  },
  icons: {
    active: greyColors._900,
    default: greyColors._500,
    disabled: greyColors._400,
    highlight: brandColors._500,
    subtle: brandColors._300,
    danger: errorColors._500,
  },
  tags: {
    brandFill: brandColors._50,
    errorFill: errorColors._100,
    errorText: errorColors._600,
    neutralFill: '#0000001a',
    infoFill: '#e8e9eb',
    successFill: '#dcfce7',
    successText: '#16a34a',
    warningFill: '#fef3c7',
    warningText: '#d97706',
  },
  text: {
    disabled: greyColors._300,
    highlight: brandColors._700,
    primary: greyColors._900,
    secondary: greyColors._500,
    tertiary: greyColors._400,
    danger: errorColors._600,
    onDanger: errorColors._100,
  },
  warningDefault: warningColors._500,
  matchStateInProgress: brandColors._500,
  matchStateFinished: successColors._500,
  matchStateCancelled: errorColors._500,
  tabsDefault: greyColors._500,
  tabsActive: greyColors._900,
};

/** Type representing the semantic color palette shape. */
export type SemanticColors = typeof darkSemanticColors;

/**
 * @deprecated Use `useSemanticColors()` hook for theme-aware colors.
 * This static export always returns dark theme values.
 */
export const semanticColors = darkSemanticColors;

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

/** @deprecated Use `useSemanticColors()` for theme-aware colors. */
export const themedColors = {
  light: {
    primary: '#539df3',
    text: '#11181c',
    mutedText: '#575959',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    secondaryBackground: '#fff',
  },
  dark: {
    primary: '#539df3',
    text: '#ecedee',
    mutedText: '#575959',
    background: darkSemanticColors.backgroundScreen,
    tint: tintColorDark,
    icon: '#9ba1a6',
    tabIconDefault: '#9ba1a6',
    tabIconSelected: tintColorDark,
    secondaryBackground: '#2c2f31',
  },
};
