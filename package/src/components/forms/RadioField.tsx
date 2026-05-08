import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useEffect, useState } from 'react';
import { spacing } from '../../styles/dimensions';
import { ThemedText } from '../base/ThemedText';
import { RadioButton } from './RadioButton';

export interface RadioFieldProps {
  label: string;
  subLabel?: string;
  selected?: boolean;
  onChange?: (selected: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

export function RadioField({ label, selected, ...props }: RadioFieldProps) {
  const [inputSelected, setInputSelected] = useState(!!selected);

  useEffect(() => {
    setInputSelected(!!selected);
  }, [selected]);

  const onPress = () => {
    const value = !inputSelected;
    // setInputSelected(value);
    props.onChange?.(value);
  };

  return (
    <Pressable style={[stylesheet.root, props.style]} onPress={onPress}>
      <RadioButton selected={inputSelected} />
      <View style={stylesheet.labelContainer}>
        <ThemedText>{label}</ThemedText>
        {props.subLabel ? <ThemedText type="bodySmall">{props.subLabel}</ThemedText> : null}
      </View>
    </Pressable>
  );
}

const stylesheet = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.padding.md,
  },
  labelContainer: {
    flexDirection: 'column',
  },
});
