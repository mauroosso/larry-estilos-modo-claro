import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { darkSemanticColors, lightSemanticColors, type SemanticColors } from '../styles/colors';

export const ThemeContext = createContext<{
  colors: SemanticColors;
  scheme: 'light' | 'dark';
} | null>(null);

/**
 * Returns the active semantic color palette based on the current theme.
 *
 * When wrapped in a `NativeUIKitThemeProvider`, uses the provider's scheme.
 * Otherwise falls back to the system color scheme (backward compatible).
 */
export function useSemanticColors(): SemanticColors {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx.colors;
  // Fallback: derive from system color scheme when no provider wraps the tree
  const scheme = useColorScheme() ?? 'dark';
  return scheme === 'dark' ? darkSemanticColors : lightSemanticColors;
}

/**
 * Returns the active theme scheme ('light' | 'dark').
 */
export function useThemeScheme(): 'light' | 'dark' {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx.scheme;
  return useColorScheme() ?? 'dark';
}
