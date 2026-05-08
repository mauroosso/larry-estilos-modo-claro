import React, { useMemo } from 'react';
import type { TouchableOpacityProps, ViewStyle } from 'react-native';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { useSemanticColors } from '../hooks/useSemanticColors';
import { Icon, type IconName, type IconProps } from '../icons/Icon';
import type { SemanticColors } from '../styles/colors';

export interface IconButtonProps extends TouchableOpacityProps {
  /** @default 'primary' */
  variant?: 'primary' | 'secondary' | 'subtle';
  icon: IconName;
  iconColor?: IconProps['iconColor'];
  /** @default 16 */
  iconSize?: number;
}

function getVariantColors(variant: IconButtonProps['variant'], colors: SemanticColors): ViewStyle {
  switch (variant) {
    case 'primary': return { backgroundColor: colors.backgroundSurface };
    case 'secondary': return { backgroundColor: colors.backgroundSurfaceSecondary };
    case 'subtle': return { backgroundColor: 'transparent' };
    default: return { backgroundColor: colors.backgroundSurface };
  }
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = 'primary',
  icon,
  style,
  disabled,
  iconSize = 16,
  ...props
}) => {
  const colors = useSemanticColors();

  const variantColor = useMemo(() => getVariantColors(variant, colors), [variant, colors]);
  const disabledColor = useMemo(
    () => disabled ? { borderColor: colors.borderDisabled, backgroundColor: colors.backgroundDisabled } : undefined,
    [disabled, colors]
  );

  const buttonStyle = [styles.base, variantColor, disabledColor, style];

  return (
    <TouchableOpacity style={buttonStyle} disabled={disabled} activeOpacity={0.8} {...props}>
      <Icon name={icon} iconColor={props.iconColor ?? colors.icons.active} width={iconSize} height={iconSize} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
    padding: 6,
    flexShrink: 0,
  },
});
