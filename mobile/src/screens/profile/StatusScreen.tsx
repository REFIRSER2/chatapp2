import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { ProfileStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { updateStatus } from '@/store/slices/userSlice';
import { SafeArea } from '@/components/common';
import { UserStatus } from '@/types';
import { lightColors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';

type Props = StackScreenProps<ProfileStackParamList, 'StatusUpdate'>;

const StatusScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { profile } = useAppSelector((state) => state.user);
  const [selectedStatus, setSelectedStatus] = useState(profile?.status || UserStatus.ONLINE);

  const statuses = [
    { value: UserStatus.ONLINE, label: 'Online', color: lightColors.online },
    { value: UserStatus.AWAY, label: 'Away', color: lightColors.away },
    { value: UserStatus.BUSY, label: 'Busy', color: lightColors.busy },
    { value: UserStatus.OFFLINE, label: 'Offline', color: lightColors.offline },
  ];

  const handleStatusSelect = async (status: UserStatus) => {
    setSelectedStatus(status);
    await dispatch(updateStatus(status));
    navigation.goBack();
  };

  return (
    <SafeArea>
      <View style={styles.container}>
        <Text style={styles.title}>Select Your Status</Text>

        {statuses.map((status) => (
          <TouchableOpacity
            key={status.value}
            style={styles.statusItem}
            onPress={() => handleStatusSelect(status.value)}>
            <View style={[styles.statusIndicator, { backgroundColor: status.color }]} />
            <Text style={styles.statusLabel}>{status.label}</Text>
            {selectedStatus === status.value && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
        ))}
      </View>
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
    padding: spacing.xl,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: lightColors.text,
    marginBottom: spacing.xl,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  statusLabel: {
    flex: 1,
    fontSize: fontSize.lg,
    color: lightColors.text,
  },
  checkmark: {
    fontSize: fontSize.xl,
    color: lightColors.primary,
  },
});

export default StatusScreen;
