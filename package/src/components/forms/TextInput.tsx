import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { useSemanticColors } from '../../hooks/useSemanticColors';
import { Icon } from '../../icons/Icon';
import { spacing } from '../../styles/dimensions';
import { ThemedText } from '../base/ThemedText';
import { ThemedView, type ThemedViewProps } from '../base/ThemedView';

export interface ThemedTextInputProps {
  style?: ThemedViewProps['style'];
  label?: string;
  inputProps: TextInputProps;
  onDirtyChange?: (isDirty: boolean) => void;
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  error?: boolean;
  errorHints?: string[];
}

export function ThemedTextInput({ size = 'md', ...props }: ThemedTextInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const colors = useSemanticColors();

  const hasError = !!props.error || !!props.errorHints;

  const dynamicInputColors = useMemo(() => ({
    backgroundColor: colors.inputs.background,
    color: colors.text.primary,
  }), [colors]);

  const focusedColors = useMemo(() => ({
    borderColor: colors.stroke.active,
  }), [colors]);

  const errorColors = useMemo(() => ({
    borderColor: colors.stroke.danger,
  }), [colors]);

  const inputStyles = useMemo(
    () => [
      styles.default,
      dynamicInputColors,
      styles[size],
      hasError && [styles.border, errorColors],
      props.inputProps?.style,
      isFocused && [styles.border, focusedColors],
    ],
    [isFocused, hasError, size, dynamicInputColors, focusedColors, errorColors, props.inputProps?.style]
  );

  useEffect(() => {
    if (props.onDirtyChange) props.onDirtyChange(isDirty);
  }, [isDirty, props.onDirtyChange]);

  const onFocus = useCallback<NonNullable<TextInputProps['onFocus']>>(
    (e) => {
      setIsFocused(true);
      setIsDirty(false);
      props.inputProps.onFocus?.(e);
    },
    [props.inputProps]
  );

  const onBlur = useCallback<NonNullable<TextInputProps['onBlur']>>(
    (e) => {
      setIsFocused(false);
      setIsDirty(props.inputProps.value !== '');
      props.inputProps.onBlur?.(e);
    },
    [props.inputProps]
  );

  return (
    <ThemedView style={[styles.root, props.style]}>
      {props.label && (
        <ThemedText type="bodySmall" style={{ color: colors.text.primary }}>
          {props.label}
        </ThemedText>
      )}
      <TextInput
        style={inputStyles}
        placeholderTextColor={colors.inputs.placeholder}
        {...props.inputProps}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      {hasError && props.errorHints && props.errorHints.length > 0
        ? props.errorHints.map((hint) => (
            <View key={hint} style={styles.errorHintContainer}>
              <Icon name="warning" iconColor={colors.icons.danger} />
              <ThemedText key={hint} type="bodySmall" style={{ color: colors.text.danger }}>
                {hint}
              </ThemedText>
            </View>
          ))
        : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: 'transparent',
    flexDirection: 'column',
    gap: spacing.padding.xs,
  },
  default: {
    borderRadius: spacing.radius.xs,
  },
  border: {
    borderWidth: 1,
    borderStyle: 'solid',
  },
  errorHintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.padding.xs,
  },
  sm: { padding: spacing.padding.sm },
  md: { padding: spacing.padding.md },
  lg: { padding: spacing.padding.lg },
});
