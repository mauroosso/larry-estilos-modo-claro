import type React from 'react';
import { useMemo } from 'react';
import type { TextProps, ViewStyle } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSemanticColors } from '../hooks/useSemanticColors';
import { Icon, type IconName } from '../icons/Icon';
import type { SemanticColors } from '../styles/colors';
import { fontSize, spacing } from '../styles/dimensions';

export interface TagProps {
  text: string;
  /** @default 'neutral' */
  variant?: 'brand' | 'danger' | 'positive' | 'warning' | 'neutral' | 'info';
  iconRight?: IconName;
  style?: ViewStyle;
  textStyle?: TextProps['style'];
  onPress?: () => void;
}

function getVariantBg(variant: TagProps['variant'], colors: SemanticColors): ViewStyle {
  switch (variant) {
    case 'brand': return { backgroundColor: colors.tags.brandFill };
    case 'danger': return { backgroundColor: colors.tags.errorFill };
    case 'positive': return { backgroundColor: colors.tags.successFill };
    case 'warning': return { backgroundColor: colors.tags.warningFill };
    case 'info': return { backgroundColor: colors.tags.infoFill };
    case 'neutral': return { backgroundColor: colors.tags.neutralFill, borderColor: colors.stroke.active };
    default: return { backgroundColor: colors.tags.neutralFill };
  }
}

function getVariantTextColor(variant: TagProps['variant'], colors: SemanticColors): string {
  switch (variant) {
    case 'brand': return colors.text.highlight;
    case 'danger': return colors.tags.errorText;
    case 'positive': return colors.tags.successText;
    case 'warning': return colors.tags.warningText;
    case 'info': return colors.text.primary;
    case 'neutral': return colors.text.primary;
    default: return colors.text.primary;
  }
}

export function Tag({ variant = 'neutral', ...props }: TagProps) {
  const colors = useSemanticColors();

  const variantBg = useMemo(() => getVariantBg(variant, colors), [variant, colors]);
  const textColor = useMemo(() => getVariantTextColor(variant, colors), [variant, colors]);

  const viewStyles = [baseStyles.root, variant === 'neutral' && baseStyles.neutralBorder, variantBg, props.style];
  const tagTextStyles = { ...baseStyles.tag, color: textColor };

  const Component = props.onPress ? Pressable : View;

  return (
    <Component style={viewStyles} onPress={props.onPress}>
      <Text style={[tagTextStyles, props.textStyle]}>{props.text}</Text>
      {props.iconRight ? (
        <View style={{ paddingLeft: spacing.padding.sm }}>
          <Icon name={props.iconRight} iconColor={textColor} />
        </View>
      ) : null}
    </Component>
  );
}

const baseStyles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    padding: spacing.padding.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: spacing.radius.xs,
  },
  neutralBorder: {
    borderWidth: 0.5,
    borderStyle: 'solid',
  },
  tag: {
    fontSize: fontSize.md,
    fontStyle: 'normal',
    fontWeight: '400',
    letterSpacing: -0.32,
  },
});
