import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import { Emoticon } from '@/types';
import { spacing } from '@/theme/spacing';
import { lightColors } from '@/theme/colors';

interface EmoticonItemProps {
  emoticon: Emoticon;
  onPress: () => void;
  size?: number;
}

const EmoticonItem: React.FC<EmoticonItemProps> = ({
  emoticon,
  onPress,
  size = 60,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, { width: size + 16, height: size + 16 }]}
      onPress={onPress}
      activeOpacity={0.7}>
      <FastImage
        source={{ uri: emoticon.thumbnailUrl || emoticon.imageUrl }}
        style={[styles.image, { width: size, height: size }]}
        resizeMode={FastImage.resizeMode.contain}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: spacing.xs,
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: 8,
  },
  image: {
    borderRadius: 4,
  },
});

export default EmoticonItem;
