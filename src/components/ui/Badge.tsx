import React from 'react';
import { View, Text } from 'react-native';
import { colors, radius } from '@/src/theme/tokens';

export function Badge({ label, color = colors.accentMint }: { label: string; color?: string }) {
  return (
    <View style={{ backgroundColor: color + '22', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill, borderWidth: 1, borderColor: color }}>
      <Text style={{ color, fontSize: 11, fontWeight: '700' }}>{label}</Text>
    </View>
  );
}
