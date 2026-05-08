import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useSemanticColors } from '../hooks/useSemanticColors';
import { spacing } from '../styles/dimensions';
import { ThemedView, type ThemedViewProps } from './base/ThemedView';

export interface CardProps extends ThemedViewProps {
  /** @default 'primary' */
  variant?: 'primary' | 'secondary' | 'subtle';
  children: React.ReactNode;
}

export function Card({ children, style, variant = 'primary', ...props }: CardProps) {
  const colors = useSemanticColors();

  const variantColor = useMemo(() => {
    switch (variant) {
      case 'primary': return { backgroundColor: colors.backgroundPrimary };
      case 'secondary': return { backgroundColor: colors.backgroundSurface };
      case 'subtle': return { backgroundColor: 'transparent', borderColor: colors.stroke.default };
      default: return { backgroundColor: colors.backgroundPrimary };
    }
  }, [variant, colors]);

  return (
    <ThemedView style={[styles.root, variant === 'subtle' && styles.subtleBorder, variantColor, style]} {...props}>
      {children}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    padding: spacing.padding.md,
    gap: spacing.padding.sm,
    borderRadius: spacing.radius.xs,
  },
  subtleBorder: {
    borderStyle: 'solid',
    borderWidth: 1,
  },
});
