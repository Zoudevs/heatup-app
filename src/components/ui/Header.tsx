import React from 'react';
import { View, Text } from 'react-native';
import { colors, spacing } from '@/src/theme/tokens';

export function Header({ title }: { title: string }) {
  return (
    <View style={{ paddingTop: spacing.xl, paddingBottom: spacing.md, paddingHorizontal: spacing.lg, backgroundColor: colors.bgBase }}>
      <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: '700' }}>{title}</Text>
    </View>
  );
}
