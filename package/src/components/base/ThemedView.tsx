import { Pressable, ScrollView, View, type ScrollViewProps, type ViewProps } from 'react-native';
import { useSemanticColors } from '../../hooks/useSemanticColors';
import type { useThemeColor } from '../../hooks/useThemeColor';

export type ThemedViewProps = ViewProps & {
  colorName?: Parameters<typeof useThemeColor>[0];
  scrollViewStyle?: ScrollViewProps['style'];
  scrollable?: boolean;
  scrollProps?: ScrollViewProps;
  horizontal?: boolean;
  onPress?: () => void;
};

const colorNameToBackground = {
  background: 'backgroundScreen',
  secondaryBackground: 'backgroundSurface',
} as const;

export function ThemedView({
  style,
  colorName = 'background',
  scrollViewStyle,
  scrollable,
  scrollProps,
  horizontal,
  onPress,
  ...viewProps
}: ThemedViewProps) {
  const colors = useSemanticColors();
  const bgKey = colorNameToBackground[colorName as keyof typeof colorNameToBackground];
  const backgroundColor = bgKey ? colors[bgKey] : colors.backgroundScreen;

  if (scrollable) {
    return (
      <ScrollView
        {...viewProps}
        {...(scrollProps ?? {})}
        style={[{ backgroundColor }, scrollViewStyle]}
        horizontal={horizontal}
        contentContainerStyle={style}
      />
    );
  }

  if (onPress) {
    return <Pressable onPress={onPress} style={[{ backgroundColor }, style]} {...viewProps} />;
  }

  return <View style={[{ backgroundColor }, style]} {...viewProps} />;
}
