import React, { useMemo } from 'react';
import type { TouchableOpacityProps, ViewStyle } from 'react-native';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useSemanticColors } from '../../hooks/useSemanticColors';
import { type SemanticColors } from '../../styles/colors';
import { spacing } from '../../styles/dimensions';

export interface ButtonProps extends TouchableOpacityProps {
  /** @default 'primary' */
  variant?: 'primary' | 'neutral' | 'subtle' | 'ghost' | 'danger' | 'dangerSubtle' | 'signal';
  /** @default 'medium' */
  size?: 'small' | 'medium';
  children: React.ReactNode;
}

function getVariantColors(variant: ButtonProps['variant'], colors: SemanticColors): ViewStyle {
  switch (variant) {
    case 'primary':
      return { backgroundColor: colors.buttonPrimaryBg };
    case 'neutral':
      return { backgroundColor: colors.buttonNeutralBg, borderColor: colors.stroke.active };
    case 'subtle':
      return { backgroundColor: colors.backgroundPrimary };
    case 'ghost':
      return { backgroundColor: 'transparent' };
    case 'danger':
      return { backgroundColor: colors.backgroundDangerDefault };
    case 'dangerSubtle':
      return { backgroundColor: 'transparent' };
    case 'signal':
      return { backgroundColor: colors.buttonSignalBg };
    default:
      return { backgroundColor: colors.buttonPrimaryBg };
  }
}

function getDisabledColors(variant: ButtonProps['variant'], colors: SemanticColors): ViewStyle {
  if (variant === 'primary' || variant === 'dangerSubtle') return { opacity: 0.6 };
  return { borderColor: colors.borderDisabled, backgroundColor: colors.backgroundDisabled };
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  style,
  children,
  disabled,
  ...props
}) => {
  const colors = useSemanticColors();

  const variantColor = useMemo(() => getVariantColors(variant, colors), [variant, colors]);
  const disabledColor = useMemo(() => disabled ? getDisabledColors(variant, colors) : undefined, [disabled, variant, colors]);

  const buttonStyle = [styles.base, styles[variant], styles[size], variantColor, disabledColor, style];

  return (
    <TouchableOpacity style={buttonStyle} disabled={disabled} activeOpacity={0.8} {...props}>
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
    fontSize: 16,
  },
  // Structural variant styles (no colors)
  primary: {},
  neutral: { borderStyle: 'solid', borderWidth: 1 },
  subtle: {},
  ghost: {},
  danger: {},
  dangerSubtle: {},
  signal: {},
  // Sizes
  small: { padding: spacing.padding.sm },
  medium: { padding: spacing.padding.md },
});
