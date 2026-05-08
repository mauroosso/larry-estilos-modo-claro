import type { PressableProps, StyleProp } from 'react-native';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useSemanticColors } from '../../hooks/useSemanticColors';
import { spacing } from '../../styles/dimensions';

export interface ChipProps {
  text: string;
  active?: boolean;
  style?: StyleProp<PressableProps>;
  onPress?: (active: boolean) => void;
}

export function Chip(props: ChipProps) {
  const { active } = props;
  const colors = useSemanticColors();

  const rootColor = active
    ? { backgroundColor: colors.buttonPrimaryBg, borderColor: colors.buttonPrimaryBg }
    : { borderColor: colors.stroke.default };
  const textColor = active
    ? { color: colors.buttonPrimaryText }
    : { color: colors.text.secondary };

  return (
    <Pressable
      style={[stylesheet.root, rootColor, props.style]}
      onPress={() => props.onPress?.(!!active)}
    >
      <Text style={[stylesheet.title, textColor]}>{props.text}</Text>
    </Pressable>
  );
}

const stylesheet = StyleSheet.create({
  root: {
    paddingVertical: spacing.padding.sm,
    paddingHorizontal: spacing.padding.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    borderWidth: 1,
    borderStyle: 'solid',
  },
  title: {
    textAlign: 'right',
    fontSize: 14,
  },
});
