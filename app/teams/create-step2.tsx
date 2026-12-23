import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { useTeamsStore } from '@/src/store/teamsStore';
import { useRouter } from 'expo-router';

const BADGE_SHAPES = ['Circle', 'Shield', 'Cresta'];
const COLOR_PRESETS = [
  { name: 'Primary', swatches: ['#C6FF00', '#10B981', '#38BDF8', '#F59E0B'] },
  { name: 'Secondary', swatches: ['#EF4444', '#F87171', '#FC8181'] },
  { name: 'Accent', swatches: ['#FBBF24', '#F87171', '#A3E635'] },
];

export default function CreateStep2() {
  const [badgeShape, setBadgeShape] = useState('Circle' as typeof BADGE_SHAPES[0]);
  const [colorPreset, setColorPreset] = useState('Primary' as typeof COLOR_PRESETS[0]['name']);
  const { draft, updateDraft } = useTeamsStore();
  const router = useRouter();

  const handleContinue = () => {
    const preset = COLOR_PRESETS.find(p => p.name === colorPreset);
    updateDraft({
      colorPrimary: preset?.swatches[0] || '#C6FF00',
      colorSecondary: '#10B981',
      colorAccent: '#F59E0B',
    });
    router.push('/teams/create-step3');
  };

  const currentPreset = COLOR_PRESETS.find(p => p.name === colorPreset);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}>
        <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Brand & Identity</Text>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Badge Shape</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: 4 }}>
              {BADGE_SHAPES.map((s) => (
                <TouchableOpacity
                  key={s}
                  style={{
                    flex: 1, padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: badgeShape === s ? colors.accentLime : colors.borderSubtle,
                    backgroundColor: badgeShape === s ? colors.accentLime + '1A' : colors.bgSurfaceAlt,
                  }}
                  onPress={() => setBadgeShape(s as any)}
                >
                  <Text style={{ color: badgeShape === s ? colors.bgBase : colors.textPrimary, fontWeight: '600' }}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Card>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Color Palette</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: 4 }}>
              {COLOR_PRESETS.map((c) => (
                <TouchableOpacity
                  key={c.name}
                  style={{
                    flex: 1, padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: colorPreset === c.name ? colors.accentLime : colors.borderSubtle,
                    backgroundColor: colorPreset === c.name ? colors.accentLime + '1A' : colors.bgSurfaceAlt,
                  }}
                  onPress={() => setColorPreset(c.name as any)}
                >
                  <Text style={{ color: colorPreset === c.name ? colors.bgBase : colors.textPrimary, fontWeight: '600' }}>{c.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Card>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Color Swatches Preview</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: 8 }}>
              {currentPreset?.swatches?.map((hex) => (
                <View
                  key={hex}
                  style={{ width: 32, height: 32, borderRadius: 6, backgroundColor: hex }}
                />
              )) || []}
            </View>
          </View>
        </Card>

        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: spacing.xl }}>
          <Button title="Cancel" onPress={() => router.push('/(tabs)/teams')} variant="secondary" />
          <Button title="Continue to Roster ->" onPress={handleContinue} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}