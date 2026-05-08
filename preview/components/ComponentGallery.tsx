import {
  Avatar,
  Chip,
  DisplayAvatarPicture,
  IconButton,
  PasswordInput,
  spacing,
  TextButton,
  ThemedText,
  ThemedTextInput,
  ThemedView,
  useSemanticColors,
} from '@tecdata/native-ui-kit';
import {
  Appearance,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
  type ViewProps,
} from 'react-native';

function Component(props: { title: string; children: React.ReactNode; style?: ViewProps['style'] }) {
  return (
    <View style={[styles.component, props.style]}>
      <ThemedText>{props.title}</ThemedText>
      {props.children}
    </View>
  );
}

export function ComponentGallery() {
  const colorScheme = useColorScheme();
  const colors = useSemanticColors();
  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1, width: '100%', height: '100%' }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        // keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            width: '100%',
            justifyContent: 'center',
            paddingBottom: spacing.padding.lg * 3, // margen extra para no tapar el último input
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
            <IconButton
              icon={colorScheme === 'dark' ? 'sun' : 'moon'}
              onPress={() => Appearance.setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')}
              iconSize={24}
            />
          </View>
          <ThemedText type="heading2">Medium button</ThemedText>
         
          <View style={styles.componentGroup}>
            <Component title="Default">
              <TextButton text="Click me" variant="primary" size="medium" />
            </Component>
            <Component title="Subtle">
              <TextButton text="Click me" variant="subtle" size="medium" />
            </Component>
            <Component title="Neutral">
              <TextButton text="Click me" variant="neutral" size="medium" />
            </Component>
            <Component title="Disabled">
              <TextButton text="Click me" variant="primary" size="medium" disabled />
            </Component>
            <Component title="Disabled subtle">
              <TextButton text="Click me" variant="subtle" size="medium" disabled />
            </Component>
            <Component title="Danger">
              <TextButton text="Click me" variant="danger" size="medium" />
            </Component>
            <Component title="Danger subtle">
              <TextButton text="Click me" variant="dangerSubtle" size="medium" />
            </Component>
          </View>

          <ThemedText type="heading2">Small button</ThemedText>
          <View style={styles.componentGroup}>
            <Component title="Default">
              <TextButton text="Click me" variant="primary" size="small" />
            </Component>
            <Component title="Subtle">
              <TextButton text="Click me" variant="subtle" size="small" />
            </Component>
            <Component title="Neutral">
              <TextButton text="Click me" variant="neutral" size="small" />
            </Component>
          </View>

          <ThemedText type="heading2">Chips</ThemedText>
          <View style={styles.componentGroup}>
            <Component title="Active">
              <Chip text="🏆 Chip" active />
            </Component>
            <Component title="Inactive">
              <Chip text="🏆 Chip" />
            </Component>
          </View>

          <ThemedText type="heading2">Avatar</ThemedText>
          <View style={styles.componentGroup}>
            <Component title="Default">
              <DisplayAvatarPicture />
            </Component>
            <Component title="Image">
              <DisplayAvatarPicture imageUrl="https://avatars.githubusercontent.com/u/56361727?s=100&v=4" />
            </Component>
            <Component title="Default With Icon">
              <Avatar icon="x" />
            </Component>
            <Component title="With Icon">
              <Avatar imageUrl="https://avatars.githubusercontent.com/u/56361727?s=100&v=4" icon="star" />
            </Component>
            <Component title="XL">
              <Avatar imageUrl="https://avatars.githubusercontent.com/u/56361727?s=100&v=4" icon="play" size="xl" />
            </Component>
          </View>

          <ThemedText type="heading2">Icon Button</ThemedText>
          <View style={styles.componentGroup}>
            <Component title="Primary">
              <IconButton icon="star" variant="primary" />
            </Component>
            <Component title="Subtle">
              <IconButton icon="star" variant="subtle" />
            </Component>
            <Component title="Disabled">
              <IconButton icon="star" disabled />
            </Component>
          </View>

          <View style={styles.componentGroup}>
            <IconButton icon="star" />
            <IconButton icon="play" />
            <IconButton icon="play" iconColor={colors.icons.active} />
          </View>

          <ThemedText type="heading2">Inputs</ThemedText>
          <View style={styles.componentGroup}>
            <Component title="" style={{ width: '100%' }}>
              <ThemedTextInput label="Normal" inputProps={{}} style={{ width: '90%' }} />
            </Component>
            <Component title="" style={{ width: '100%' }}>
              <ThemedTextInput
                label="Error"
                inputProps={{}}
                style={{ width: '90%' }}
                error
                errorHints={['Error message', 'Another error message']}
              />
            </Component>
            <Component title="" style={{ width: '100%' }}>
              <PasswordInput label="Contraseña" inputProps={{}} style={{ width: '90%' }} />
            </Component>
          </View>

          {/* <View style={{ height: 50 }} /> */}
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  componentGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flexGrow: 0,
  },
  component: {
    marginVertical: 5,
    flexDirection: 'column',
    alignItems: 'center',
    // gap: 10,
  },
  paragraph: {
    margin: 24,
    marginTop: 0,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logo: {
    height: 128,
    width: 128,
  },
});
