import { StyleSheet } from 'react-native';

import { DisplayAvatarPicture, type DisplayAvatarPictureProps } from './DisplayAvatarPicture';
import { IconButton, type IconButtonProps } from './IconButton';
import { ThemedView } from './base/ThemedView';

export type AvatarProps = DisplayAvatarPictureProps & {
  icon?: IconButtonProps['icon'];
  iconColor?: IconButtonProps['iconColor'];
  pictureStyle?: DisplayAvatarPictureProps['style'];
};

export function Avatar({ style, ...props }: AvatarProps) {
  const rootStyles = [stylesheet.root, style];

  return (
    <ThemedView style={rootStyles}>
      <DisplayAvatarPicture style={[props.pictureStyle]} {...props} />
      {props.icon && <IconButton icon={props.icon} iconColor={props.iconColor} style={stylesheet.iconButton} />}
    </ThemedView>
  );
}

const stylesheet = StyleSheet.create({
  root: {
    backgroundColor: 'transparent',
    maxHeight: '100%',
  },
  iconButton: {
    // flexGrow: 1,
    position: 'absolute',
    bottom: -10,
    right: -10,
  },
});
