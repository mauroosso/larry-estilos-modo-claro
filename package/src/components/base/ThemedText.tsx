import { useMemo } from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';

import { useSemanticColors } from '../../hooks/useSemanticColors';
import type { useThemeColor } from '../../hooks/useThemeColor';
import { darkSemanticColors } from '../../styles/colors';
import { fontSize } from '../../styles/dimensions';

export type ThemedTextProps = TextProps & {
  colorName?: Parameters<typeof useThemeColor>[0];
  type?: 'bodySmall' | 'caption' | 'default' | 'heading1' | 'heading2' | 'heading3' | 'link' | 'semibold';
  italic?: boolean;
};

/** Map of text types that need dynamic color resolution. */
const typeColorMap = {
  bodySmall: 'text.secondary',
  caption: 'text.secondary',
  heading3: 'text.tertiary',
  link: 'text.highlight',
} as const;

export function ThemedText({ style, colorName = 'text', type = 'default', italic = false, ...rest }: ThemedTextProps) {
  const colors = useSemanticColors();

  const baseColor = useMemo(() => {
    switch (colorName) {
      case 'primary': return colors.text.highlight;
      case 'mutedText': return colors.text.secondary;
      default: return colors.text.primary;
    }
  }, [colorName, colors]);

  const typeColor = useMemo(() => {
    const mapping = typeColorMap[type as keyof typeof typeColorMap];
    if (!mapping) return undefined;
    const [group, key] = mapping.split('.') as ['text', string];
    return (colors[group] as Record<string, string>)[key];
  }, [type, colors]);

  const textStyles = StyleSheet.flatten([{ color: baseColor }, structuralStyles[type], typeColor && { color: typeColor }, style]);

  return <Text style={[textStyles, italic && { fontStyle: 'italic' }]} {...rest} />;
}

/** Structural (non-color) text styles. */
const structuralStyles = StyleSheet.create({
  bodySmall: { fontSize: 14 },
  caption: { lineHeight: 14, fontSize: fontSize.sm },
  default: { fontSize: 16, lineHeight: 24 },
  heading1: { fontSize: fontSize.xl, fontWeight: 700 },
  heading2: { fontSize: 18, fontWeight: 600, lineHeight: 20, letterSpacing: -0.36 },
  heading3: { fontSize: fontSize.md, fontWeight: 500 },
  link: { fontSize: 16 },
  semibold: { fontSize: 18, fontWeight: 600 },
});

/**
 * @deprecated Use `useSemanticColors()` hook for theme-aware text colors.
 * This static export always uses dark theme values.
 */
export const themedTextStyles = StyleSheet.create({
  bodySmall: { fontSize: 14, color: darkSemanticColors.text.secondary },
  caption: { lineHeight: 14, fontSize: fontSize.sm, color: darkSemanticColors.text.secondary },
  default: { fontSize: 16, lineHeight: 24 },
  heading1: { fontSize: fontSize.xl, fontWeight: 700 },
  heading2: { fontSize: 18, fontWeight: 600, lineHeight: 20, letterSpacing: -0.36 },
  heading3: { fontSize: fontSize.md, fontWeight: 500, color: darkSemanticColors.text.tertiary },
  link: { fontSize: 16, color: darkSemanticColors.text.highlight },
  semibold: { fontSize: 18, fontWeight: 600 },
});
