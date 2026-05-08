import type { StyleProp, ViewStyle } from 'react-native';
import { Image, StyleSheet, View } from 'react-native';

import { AvatarDefaultImage } from '../icons/AvatarDefaultImage';

export interface DisplayAvatarPictureProps {
  imageUrl?: string;
  style?: StyleProp<ViewStyle>;
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const dimensions = {
  sm: 24,
  md: 40,
  lg: 48,
  xl: 64,
};

export function DisplayAvatarPicture({ size = 'md', ...props }: DisplayAvatarPictureProps) {
  const sizeAsNumber = dimensions[size];
  const rootStyles = [stylesheet.root, { width: sizeAsNumber, height: sizeAsNumber }, props.style];
  const imageUrl = props.imageUrl?.trim();

  return (
    <View style={rootStyles}>
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={stylesheet.image} />
      ) : (
        <AvatarDefaultImage width={sizeAsNumber} height={sizeAsNumber} style={stylesheet.image} />
      )}
    </View>
  );
}

const stylesheet = StyleSheet.create({
  root: {
    flexDirection: 'row',
    paddingHorizontal: 0,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
  },
});
