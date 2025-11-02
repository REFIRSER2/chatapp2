import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { AuthStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { verifyEmail, verifyPhone } from '@/store/slices/authSlice';
import { Button, Input, SafeArea } from '@/components/common';
import { lightColors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';

type Props = StackScreenProps<AuthStackParamList, 'Verification'>;

const VerificationScreen: React.FC<Props> = ({ route, navigation }) => {
  const { type, value } = route.params;
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);

  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');

  const handleVerify = async () => {
    setCodeError('');

    if (code.length !== 6) {
      setCodeError('Please enter a 6-digit code');
      return;
    }

    try {
      if (type === 'email') {
        await dispatch(verifyEmail({ email: value, code })).unwrap();
      } else {
        await dispatch(verifyPhone({ phone: value, code })).unwrap();
      }
      // Navigate back to login or main app
      navigation.navigate('Login');
    } catch (err) {
      // Error is handled in Redux state
    }
  };

  return (
    <SafeArea>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Verify Your {type === 'email' ? 'Email' : 'Phone'}</Text>
          <Text style={styles.subtitle}>
            We've sent a verification code to
          </Text>
          <Text style={styles.value}>{value}</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Verification Code"
            value={code}
            onChangeText={setCode}
            placeholder="Enter 6-digit code"
            keyboardType="number-pad"
            maxLength={6}
            error={codeError}
          />

          {error && <Text style={styles.errorText}>{error}</Text>}

          <Button
            title="Verify"
            onPress={handleVerify}
            loading={isLoading}
            fullWidth
            style={styles.verifyButton}
          />

          <Button
            title="Resend Code"
            onPress={() => {
              // Implement resend logic
            }}
            variant="ghost"
            fullWidth
            style={styles.resendButton}
          />
        </View>
      </View>
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
    padding: spacing['2xl'],
    justifyContent: 'center',
  },
  header: {
    marginBottom: spacing['3xl'],
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    color: lightColors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fontSize.base,
    color: lightColors.textSecondary,
    textAlign: 'center',
  },
  value: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: lightColors.text,
    marginTop: spacing.sm,
  },
  form: {
    width: '100%',
  },
  verifyButton: {
    marginTop: spacing.lg,
  },
  resendButton: {
    marginTop: spacing.md,
  },
  errorText: {
    fontSize: fontSize.sm,
    color: lightColors.error,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});

export default VerificationScreen;
