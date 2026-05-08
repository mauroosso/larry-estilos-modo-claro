import { useEffect, useState } from 'react';
import { Chip } from './base/Chip';

export interface ChipGroupProps<T extends string> {
  options: { label: string; value: T }[];
  value?: T | undefined;
  onChange: (value: T | undefined) => void;
}

export function ChipGroup<T extends string>(props: ChipGroupProps<T>) {
  const [selected, setSelected] = useState<string | undefined>(props.value);

  useEffect(() => {
    setSelected(props.value);
  }, [props.value]);

  return (
    <>
      {props.options.map((option) => (
        <Chip
          key={option.value}
          text={option.label}
          active={option.value === selected}
          onPress={(active) => {
            const value = active ? undefined : option.value;
            props.onChange(value);
            setSelected(value);
          }}
        />
      ))}
    </>
  );
}
