import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSemanticColors } from '../../hooks/useSemanticColors';
import { Icon } from '../../icons/Icon';
import { ThemedTextInput, type ThemedTextInputProps } from './TextInput';

export interface PasswordInputProps extends ThemedTextInputProps {
  /** @default true */
  allowVisibilityToggle?: boolean;
  additionalInputPropsWhenSecure?: ThemedTextInputProps['inputProps'];
}

export function PasswordInput({
  allowVisibilityToggle = true,
  additionalInputPropsWhenSecure,
  inputProps,
  ...props
}: PasswordInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const colors = useSemanticColors();

  const togglePasswordVisibility = useCallback(() => setIsPasswordVisible((prev) => !prev), []);

  const inputPropsToUse = useMemo(
    () =>
      isPasswordVisible ? inputProps : { secureTextEntry: true, ...inputProps, ...additionalInputPropsWhenSecure },
    [isPasswordVisible, inputProps, additionalInputPropsWhenSecure]
  );

  return (
    <View style={styles.container}>
      <ThemedTextInput {...props} inputProps={inputPropsToUse} />
      {allowVisibilityToggle ? (
        <Icon
          name={isPasswordVisible ? 'eyeOffAlt' : 'eyeOnAlt'}
          hitSlop={20}
          onPress={togglePasswordVisibility}
          iconColor={colors.text.secondary}
          style={styles.icon}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    position: 'absolute',
    right: 15,
    bottom: 15,
  },
});
