import React from 'react';
import { View, Text } from 'react-native';
import { colors, spacing } from '@/src/theme/tokens';
import { Button } from '@/src/components/ui/Button';
import { useRouter } from 'expo-router';

export default function CreateTab() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bgBase, alignItems: 'center', justifyContent: 'center', padding: spacing.xl }}>
      <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800', marginBottom: spacing.lg }}>Create a Game</Text>
      <Button title="Start Creating" onPress={() => router.push('/create-step1')} />
    </View>
  );
}
