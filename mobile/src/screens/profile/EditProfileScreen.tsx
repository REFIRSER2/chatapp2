import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { ProfileStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { updateProfile } from '@/store/slices/userSlice';
import { Button, Input, SafeArea, Avatar } from '@/components/common';
import { lightColors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type Props = StackScreenProps<ProfileStackParamList, 'EditProfile'>;

const EditProfileScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { profile, isLoading } = useAppSelector((state) => state.user);

  const [nickname, setNickname] = useState(profile?.nickname || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [statusMessage, setStatusMessage] = useState(profile?.statusMessage || '');

  const handleSave = async () => {
    try {
      await dispatch(updateProfile({ nickname, bio, statusMessage })).unwrap();
      navigation.goBack();
    } catch (err) {
      // Error handling
    }
  };

  return (
    <SafeArea>
      <ScrollView style={styles.container}>
        <View style={styles.avatarSection}>
          <Avatar source={profile?.avatar} size="xl" />
          <Button
            title="Change Avatar"
            onPress={() => {
              // Implement avatar change
            }}
            variant="ghost"
            style={styles.changeAvatarButton}
          />
        </View>

        <View style={styles.form}>
          <Input
            label="Nickname"
            value={nickname}
            onChangeText={setNickname}
            maxLength={20}
          />

          <Input
            label="Status Message"
            value={statusMessage}
            onChangeText={setStatusMessage}
            maxLength={100}
          />

          <Input
            label="Bio"
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            maxLength={200}
          />

          <Button
            title="Save Changes"
            onPress={handleSave}
            loading={isLoading}
            fullWidth
            style={styles.saveButton}
          />
        </View>
      </ScrollView>
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: spacing['2xl'],
  },
  changeAvatarButton: {
    marginTop: spacing.md,
  },
  form: {
    padding: spacing.xl,
  },
  saveButton: {
    marginTop: spacing.xl,
  },
});

export default EditProfileScreen;
