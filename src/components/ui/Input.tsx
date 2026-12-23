import React from 'react';
import { TextInput } from 'react-native';
import { colors, radius } from '@/src/theme/tokens';

export function Input(props: any) {
  return (
    <TextInput
      placeholderTextColor={colors.textMuted}
      style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle }}
      {...props}
    />
  );
}
