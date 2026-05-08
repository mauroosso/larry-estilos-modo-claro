import { themedColors } from '../styles/colors';
import { useThemeScheme } from './useSemanticColors';

/**
 * Returns a color from the legacy `themedColors` palette based on the active theme.
 * @deprecated Use `useSemanticColors()` for theme-aware semantic colors.
 */
export function useThemeColor(colorName: keyof typeof themedColors.light = 'background') {
  const scheme = useThemeScheme();
  return themedColors[scheme][colorName];
}
