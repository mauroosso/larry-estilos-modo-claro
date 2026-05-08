import { StyleSheet, View } from 'react-native';

import type { StyleProp, ViewStyle } from 'react-native';
import { useSemanticColors } from '../../hooks/useSemanticColors';

export interface RadioButtonProps {
  selected?: boolean;
  /** Used to override the default root style. */
  style?: StyleProp<ViewStyle>;
}

export function RadioButton({ selected, ...props }: RadioButtonProps) {
  const colors = useSemanticColors();

  return (
    <View style={[stylesheet.root, { borderColor: colors.buttonPrimaryBg }, props.style]}>
      {selected ? <View style={[stylesheet.bg, { backgroundColor: colors.buttonPrimaryBg }]} /> : null}
    </View>
  );
}

const stylesheet = StyleSheet.create({
  root: {
    width: 20,
    height: 20,
    borderRadius: 20,
    flexShrink: 0,
    borderWidth: 2,
    borderStyle: 'solid',
  },
  bg: {
    width: 10,
    height: 10,
    borderRadius: 10,
    position: 'relative',
    top: 3,
    left: 3,
  },
});
