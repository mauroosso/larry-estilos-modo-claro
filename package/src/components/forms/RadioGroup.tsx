import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useEffect, useState } from 'react';
import { spacing } from '../../styles/dimensions';
import { RadioField } from './RadioField';

export interface RadioGroupProps<T extends string = string> {
  options: {
    label: string;
    subLabel?: string;
    value: T;
  }[];
  value?: string;
  onChange?: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}

export function RadioGroup<T extends string>({ options, ...props }: RadioGroupProps<T>) {
  const [selected, setSelected] = useState(props.value);

  useEffect(() => {
    setSelected(props.value);
  }, [props.value]);

  return (
    <View style={[stylesheet.root, props.style]}>
      {options.map((option) => (
        <RadioField
          key={option.value}
          label={option.label}
          subLabel={option.subLabel}
          selected={option.value === selected}
          onChange={(selected) => {
            if (selected) {
              setSelected(option.value);
              props.onChange?.(option.value);
            }
          }}
        />
      ))}
    </View>
  );
}

const stylesheet = StyleSheet.create({
  root: {
    flexDirection: 'column',
    gap: spacing.padding.md,
  },
});
