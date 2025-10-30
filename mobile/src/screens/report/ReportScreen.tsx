import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '@/navigation/types';
import { Button, Input, SafeArea } from '@/components/common';
import { lightColors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';
import { api } from '@/services';

type Props = StackScreenProps<RootStackParamList, 'Report'>;

const ReportScreen: React.FC<Props> = ({ route, navigation }) => {
  const { type, targetId } = route.params;
  const [selectedReason, setSelectedReason] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const reportReasons = [
    'Spam or Scam',
    'Inappropriate Content',
    'Harassment or Bullying',
    'Hate Speech',
    'Violence or Threats',
    'False Information',
    'Other',
  ];

  const handleSubmit = async () => {
    if (!selectedReason) {
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/reports', {
        type,
        targetId,
        reason: selectedReason,
        description,
      });
      navigation.goBack();
    } catch (error) {
      console.error('Failed to submit report', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeArea>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Report {type}</Text>
          <Text style={styles.subtitle}>
            Help us understand what's happening
          </Text>
        </View>

        <View style={styles.reasonsContainer}>
          <Text style={styles.label}>Select a reason:</Text>
          {reportReasons.map((reason) => (
            <TouchableOpacity
              key={reason}
              style={[
                styles.reasonItem,
                selectedReason === reason && styles.reasonItemSelected,
              ]}
              onPress={() => setSelectedReason(reason)}>
              <Text
                style={[
                  styles.reasonText,
                  selectedReason === reason && styles.reasonTextSelected,
                ]}>
                {reason}
              </Text>
              {selectedReason === reason && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.descriptionContainer}>
          <Input
            label="Additional Details (Optional)"
            value={description}
            onChangeText={setDescription}
            placeholder="Provide more context..."
            multiline
            numberOfLines={4}
            maxLength={500}
          />
        </View>

        <View style={styles.actions}>
          <Button
            title="Submit Report"
            onPress={handleSubmit}
            loading={isSubmitting}
            disabled={!selectedReason}
            fullWidth
          />
          <Button
            title="Cancel"
            onPress={() => navigation.goBack()}
            variant="ghost"
            fullWidth
            style={styles.cancelButton}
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
  header: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: lightColors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: lightColors.textSecondary,
    textAlign: 'center',
  },
  reasonsContainer: {
    padding: spacing.base,
  },
  label: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: lightColors.text,
    marginBottom: spacing.md,
  },
  reasonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: lightColors.backgroundSecondary,
    padding: spacing.base,
    borderRadius: borderRadius.base,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  reasonItemSelected: {
    borderColor: lightColors.primary,
    backgroundColor: lightColors.primaryLight,
  },
  reasonText: {
    fontSize: fontSize.base,
    color: lightColors.text,
  },
  reasonTextSelected: {
    fontWeight: fontWeight.semibold,
  },
  checkmark: {
    fontSize: fontSize.lg,
    color: lightColors.primary,
    fontWeight: fontWeight.bold,
  },
  descriptionContainer: {
    padding: spacing.base,
  },
  actions: {
    padding: spacing.xl,
  },
  cancelButton: {
    marginTop: spacing.md,
  },
});

export default ReportScreen;
