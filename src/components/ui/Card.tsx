import React from 'react';
import { View } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ backgroundColor: colors.bgSurface, borderRadius: radius.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.borderSubtle }}>
      {children}
    </View>
  );
}
