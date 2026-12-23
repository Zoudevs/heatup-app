import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps } from 'react-native';
import { colors, radius } from '@/src/theme/tokens';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: any;
  disabled?: boolean;
}

export function Button({ title, onPress, variant = 'primary', style, disabled = false }: ButtonProps) {
  const bg = variant === 'primary' ? colors.accentLime : variant === 'danger' ? colors.danger : colors.bgSurfaceAlt;
  const fg = variant === 'primary' ? colors.textOnAccent : colors.textPrimary;
  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      style={[
        { backgroundColor: disabled ? colors.borderSubtle : bg, paddingVertical: 14, paddingHorizontal: 24, borderRadius: radius.pill, alignItems: 'center', minWidth: 160, ...style },
      ]}
    >
      <Text style={{ color: fg, fontWeight: '700', fontSize: 15 }}>{title}</Text>
    </TouchableOpacity>
  );
}