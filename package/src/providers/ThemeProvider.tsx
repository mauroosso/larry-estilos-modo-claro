import React, { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { darkSemanticColors, lightSemanticColors } from '../styles/colors';
import { ThemeContext } from '../hooks/useSemanticColors';

export interface NativeUIKitThemeProviderProps {
  /** Theme scheme to use. 'system' follows the device setting. @default 'system' */
  scheme?: 'light' | 'dark' | 'system';
  children: React.ReactNode;
}

/**
 * Provides the active semantic color palette to all child components
 * via `useSemanticColors()`.
 */
export function NativeUIKitThemeProvider({ scheme = 'system', children }: NativeUIKitThemeProviderProps) {
  const systemScheme = useColorScheme() ?? 'dark';
  const resolvedScheme = scheme === 'system' ? systemScheme : scheme;
  const colors = resolvedScheme === 'dark' ? darkSemanticColors : lightSemanticColors;

  const value = useMemo(() => ({ colors, scheme: resolvedScheme }), [resolvedScheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
