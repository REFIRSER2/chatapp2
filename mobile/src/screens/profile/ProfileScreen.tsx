import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { ProfileStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchProfile } from '@/store/slices/userSlice';
import { Avatar, Button, SafeArea, LoadingSpinner } from '@/components/common';
import { lightColors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';

type Props = StackScreenProps<ProfileStackParamList, 'Profile'>;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { profile, isLoading } = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  if (isLoading || !profile) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <SafeArea>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Avatar
            source={profile.avatar}
            size="3xl"
            status={profile.status}
            showStatus
            style={styles.avatar}
          />
          <Text style={styles.nickname}>{profile.nickname}</Text>
          {profile.statusMessage && (
            <Text style={styles.statusMessage}>{profile.statusMessage}</Text>
          )}
          <Text style={styles.email}>{profile.email}</Text>
        </View>

        <View style={styles.actions}>
          <Button
            title="Edit Profile"
            onPress={() => navigation.navigate('EditProfile')}
            variant="outline"
            fullWidth
          />
          <Button
            title="Update Status"
            onPress={() => navigation.navigate('StatusUpdate')}
            variant="outline"
            fullWidth
            style={styles.statusButton}
          />
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Email Verified</Text>
            <Text style={styles.infoValue}>
              {profile.isEmailVerified ? 'Yes' : 'No'}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Phone Verified</Text>
            <Text style={styles.infoValue}>
              {profile.isPhoneVerified ? 'Yes' : 'No'}
            </Text>
          </View>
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
  header: {
    alignItems: 'center',
    paddingVertical: spacing['3xl'],
    paddingHorizontal: spacing.xl,
    backgroundColor: lightColors.backgroundSecondary,
  },
  avatar: {
    marginBottom: spacing.lg,
  },
  nickname: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: lightColors.text,
    marginBottom: spacing.xs,
  },
  statusMessage: {
    fontSize: fontSize.base,
    color: lightColors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  email: {
    fontSize: fontSize.sm,
    color: lightColors.textSecondary,
  },
  actions: {
    padding: spacing.xl,
  },
  statusButton: {
    marginTop: spacing.md,
  },
  infoSection: {
    padding: spacing.xl,
    backgroundColor: lightColors.background,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: lightColors.text,
    marginBottom: spacing.base,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.border,
  },
  infoLabel: {
    fontSize: fontSize.base,
    color: lightColors.textSecondary,
  },
  infoValue: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: lightColors.text,
  },
});

export default ProfileScreen;
