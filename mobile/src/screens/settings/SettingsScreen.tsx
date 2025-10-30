import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { SettingsStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { SafeArea, Button } from '@/components/common';
import { lightColors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';

type Props = StackScreenProps<SettingsStackParamList, 'Settings'>;

const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const settingsOptions = [
    { title: 'Account', description: 'Manage your account settings' },
    { title: 'Privacy', description: 'Control your privacy settings' },
    { title: 'Notifications', description: 'Manage notification preferences' },
    { title: 'Appearance', description: 'Customize app appearance' },
    { title: 'Language', description: 'Change app language' },
    { title: 'About', description: 'App version and information' },
  ];

  const handleLogout = async () => {
    await dispatch(logout());
  };

  const renderSettingItem = (item: { title: string; description: string }) => (
    <TouchableOpacity key={item.title} style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingTitle}>{item.title}</Text>
        <Text style={styles.settingDescription}>{item.description}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeArea>
      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>General</Text>
          {settingsOptions.map(renderSettingItem)}
        </View>

        <View style={styles.dangerZone}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="outline"
            fullWidth
            style={styles.logoutButton}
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
  section: {
    padding: spacing.base,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: lightColors.textSecondary,
    marginBottom: spacing.md,
    marginLeft: spacing.sm,
    textTransform: 'uppercase',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightColors.backgroundSecondary,
    padding: spacing.base,
    borderRadius: borderRadius.base,
    marginBottom: spacing.sm,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: lightColors.text,
    marginBottom: spacing.xs,
  },
  settingDescription: {
    fontSize: fontSize.sm,
    color: lightColors.textSecondary,
  },
  arrow: {
    fontSize: fontSize['2xl'],
    color: lightColors.textSecondary,
    marginLeft: spacing.md,
  },
  dangerZone: {
    padding: spacing.xl,
    marginTop: spacing['2xl'],
  },
  logoutButton: {
    borderColor: lightColors.error,
  },
});

export default SettingsScreen;
