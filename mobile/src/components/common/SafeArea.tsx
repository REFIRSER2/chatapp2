import React from 'react';
import { SafeAreaView, StyleSheet, ViewStyle } from 'react-native';
import { lightColors } from '@/theme/colors';

interface SafeAreaProps {
  children: React.ReactNode;
  style?: ViewStyle;
  backgroundColor?: string;
}

const SafeArea: React.FC<SafeAreaProps> = ({
  children,
  style,
  backgroundColor = lightColors.background,
}) => {
  return (
    <SafeAreaView style={[styles.container, { backgroundColor }, style]}>
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SafeArea;
