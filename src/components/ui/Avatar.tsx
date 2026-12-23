import React from 'react';
import { View, Text, Image } from 'react-native';
import { colors, radius } from '@/src/theme/tokens';

export function Avatar({ uri, name, size = 40 }: { uri?: string; name?: string; size?: number }) {
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.bgSurfaceAlt, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>{(name || '?').charAt(0).toUpperCase()}</Text>
    </View>
  );
}
