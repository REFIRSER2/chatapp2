import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import FastImage from 'react-native-fast-image';
import { lightColors } from '@/theme/colors';
import { avatarSize } from '@/theme/spacing';
import { UserStatus } from '@/types';

interface AvatarProps {
  source?: string;
  size?: keyof typeof avatarSize;
  status?: UserStatus;
  showStatus?: boolean;
  style?: ViewStyle;
}

const Avatar: React.FC<AvatarProps> = ({
  source,
  size = 'base',
  status,
  showStatus = false,
  style,
}) => {
  const avatarSizeValue = avatarSize[size];

  const getStatusColor = (): string => {
    if (!status) return lightColors.offline;
    switch (status) {
      case UserStatus.ONLINE:
        return lightColors.online;
      case UserStatus.AWAY:
        return lightColors.away;
      case UserStatus.BUSY:
        return lightColors.busy;
      default:
        return lightColors.offline;
    }
  };

  return (
    <View style={[styles.container, style]}>
      {source ? (
        <FastImage
          source={{ uri: source, priority: FastImage.priority.normal }}
          style={[
            styles.avatar,
            { width: avatarSizeValue, height: avatarSizeValue, borderRadius: avatarSizeValue / 2 },
          ]}
          resizeMode={FastImage.resizeMode.cover}
        />
      ) : (
        <View
          style={[
            styles.placeholder,
            {
              width: avatarSizeValue,
              height: avatarSizeValue,
              borderRadius: avatarSizeValue / 2,
            },
          ]}
        />
      )}

      {showStatus && status && (
        <View
          style={[
            styles.statusIndicator,
            {
              width: avatarSizeValue * 0.3,
              height: avatarSizeValue * 0.3,
              borderRadius: (avatarSizeValue * 0.3) / 2,
              backgroundColor: getStatusColor(),
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  avatar: {
    backgroundColor: lightColors.backgroundSecondary,
  },
  placeholder: {
    backgroundColor: lightColors.backgroundTertiary,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: lightColors.background,
  },
});

export default Avatar;
