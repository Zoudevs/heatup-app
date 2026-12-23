import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { useTeamsStore } from '@/src/store/teamsStore';
import { useRouter } from 'expo-router';

export default function CreateStep1() {
  const [name, setName] = useState('');
  const [motto, setMotto] = useState('');
  const [format, setFormat] = useState('7v7' as '5v5' | '7v7' | '8v8' | '11v11');
  const [skillLevel, setSkillLevel] = useState('Casual' as 'Casual' | 'Intermediate' | 'Competitive' | 'Elite');
  const [privacy, setPrivacy] = useState('Public' as 'Public' | 'Private');
  const { draft, updateDraft, clearDraft } = useTeamsStore();
  const router = useRouter();

  const handleContinue = () => {
    if (!name.trim()) return;
    updateDraft({
      name,
      motto,
      format,
      skillLevel,
      privacy,
    });
    router.push('/teams/create-step2');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}>
        <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Team Info</Text>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Team Name</Text>
            <TextInput
              placeholder="e.g. FC Strikers"
              value={name}
              onChangeText={setName}
              style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle }}
            />
          </View>
        </Card>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Motto / Tagline</Text>
            <TextInput
              placeholder="e.g. Unity in Diversity"
              value={motto}
              onChangeText={setMotto}
              style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, height: 60 }}
            />
          </View>
        </Card>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Format</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: 4 }}>
              {[ '5v5', '7v7', '8v8', '11v11' ].map((f) => (
                <TouchableOpacity
                  key={f}
                  style={{
                    flex: 1, padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: format === f ? colors.accentLime : colors.borderSubtle,
                    backgroundColor: format === f ? colors.accentLime + '1A' : colors.bgSurfaceAlt,
                  }}
                  onPress={() => setFormat(f as any)}
                >
                  <Text style={{ color: format === f ? colors.bgBase : colors.textPrimary, fontWeight: '600' }}>{f}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Card>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Skill Level</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: 4 }}>
              {[ 'Casual', 'Intermediate', 'Competitive', 'Elite' ].map((s) => (
                <TouchableOpacity
                  key={s}
                  style={{
                    flex: 1, padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: skillLevel === s ? colors.accentLime : colors.borderSubtle,
                    backgroundColor: skillLevel === s ? colors.accentLime + '1A' : colors.bgSurfaceAlt,
                  }}
                  onPress={() => setSkillLevel(s as any)}
                >
                  <Text style={{ color: skillLevel === s ? colors.bgBase : colors.textPrimary, fontWeight: '600' }}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Card>

        <Card>
          <View>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Privacy</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: 4 }}>
              <TouchableOpacity
                style={{ flex: 1, padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: privacy === 'Public' ? colors.accentLime : colors.borderSubtle, backgroundColor: privacy === 'Public' ? colors.accentLime + '1A' : colors.bgSurfaceAlt }}
                onPress={() => setPrivacy('Public')}
              >
                <Text style={{ color: privacy === 'Public' ? colors.bgBase : colors.textPrimary, fontWeight: '600' }}>Public</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ flex: 1, padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: privacy === 'Private' ? colors.accentLime : colors.borderSubtle, backgroundColor: privacy === 'Private' ? colors.accentLime + '1A' : colors.bgSurfaceAlt }}
                onPress={() => setPrivacy('Private')}
              >
                <Text style={{ color: privacy === 'Private' ? colors.bgBase : colors.textPrimary, fontWeight: '600' }}>Private</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Card>

        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: spacing.xl }}>
          <Button title="Cancel" onPress={() => router.push('/(tabs)/teams')} variant="secondary" />
          <Button title="Continue to Branding ->" onPress={handleContinue} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}