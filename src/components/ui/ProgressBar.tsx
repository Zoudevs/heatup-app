import React from 'react';
import { View } from 'react-native';
import { colors, radius } from '@/src/theme/tokens';

export function ProgressBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View style={{ height: 8, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.pill, overflow: 'hidden' }}>
      <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: colors.accentLime }} />
    </View>
  );
}
