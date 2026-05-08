import { useMemo } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { useSemanticColors } from '../hooks/useSemanticColors';
import { Icon, type IconName } from '../icons/Icon';
import { darkSemanticColors, type SemanticColors } from '../styles/colors';
import { spacing } from '../styles/dimensions';
import { Button, type ButtonProps } from './base/Button';
import { ThemedText, type ThemedTextProps } from './base/ThemedText';

export interface TextButtonProps extends Omit<ButtonProps, 'children'> {
  text: string;
  iconRight?: IconName;
  textStyle?: ThemedTextProps['style'];
  textContainerStyle?: ViewProps['style'];
}

function getTextColor(variant: ButtonProps['variant'], disabled: boolean | undefined, colors: SemanticColors): string {
  if (disabled) return colors.text.disabled;
  switch (variant) {
    case 'primary': return colors.buttonPrimaryText;
    case 'neutral': return colors.text.primary;
    case 'subtle': return colors.text.highlight;
    case 'ghost': return colors.text.primary;
    case 'danger': return colors.text.onDanger;
    case 'dangerSubtle': return colors.text.danger;
    case 'signal': return colors.text.onDanger;
    default: return colors.buttonPrimaryText;
  }
}

export function TextButton({ text, ...props }: TextButtonProps) {
  const colors = useSemanticColors();
  const textColor = useMemo(
    () => getTextColor(props.variant, props.disabled, colors),
    [props.variant, props.disabled, colors]
  );

  const textStyles = StyleSheet.flatten([
    { fontSize: 16, color: textColor },
    props.textStyle,
  ]);

  return (
    <Button {...props}>
      <View style={[{ flexDirection: 'row', alignItems: 'center', gap: spacing.padding.xs }, props.textContainerStyle]}>
        <ThemedText style={textStyles}>{text}</ThemedText>
        {props.iconRight && (
          <Icon name={props.iconRight} iconColor={textStyles.color as string} width={14} height={14} />
        )}
      </View>
    </Button>
  );
}

/**
 * @deprecated Use `useSemanticColors()` hook for theme-aware text colors.
 * This static export always uses dark theme values.
 */
export const textButtonStyles = StyleSheet.create({
  text: { fontSize: 16, color: darkSemanticColors.buttonPrimaryText },
  primary: { color: darkSemanticColors.buttonPrimaryText },
  neutral: { color: darkSemanticColors.text.primary },
  subtle: { color: darkSemanticColors.text.highlight },
  ghost: { color: darkSemanticColors.text.primary },
  danger: { color: darkSemanticColors.text.onDanger },
  dangerSubtle: { color: darkSemanticColors.text.danger },
  disabled: { color: darkSemanticColors.text.disabled },
  signal: { color: darkSemanticColors.text.onDanger },
});
