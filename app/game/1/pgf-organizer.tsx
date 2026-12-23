import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Platform, KeyboardAvoidingView } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { useRewardsStore } from '@/src/store/rewardsStore';

export default function PGFOrganizer() {
  const [homeScore, setHomeScore] = useState(4);
  const [awayScore, setAwayScore] = useState(3);
  const { submitOrganizerPGF, xp, level } = useRewardsStore();
  const [showConfirm, setShowConfirm] = useState(false);
  const [focusedField, setFocusedField] = useState(0);
  useEffect(() => { setFocusedField(1); }, []);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}>
        <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Post-Game Report</Text>

        <Card>
          <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '700', marginBottom: spacing.md }}>Final Score</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: spacing.md }}>
            <TouchableOpacity onPress={() => setHomeScore(Math.max(0, homeScore - 1))} style={{ width: 60, padding: 12, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, alignItems: 'center', borderWidth: 1, borderColor: colors.borderSubtle }}><Text style={{ color: colors.textPrimary, fontWeight: '700' }}>-</Text></TouchableOpacity>
            <Text style={{ color: colors.textPrimary, fontSize: 28, fontWeight: '700', marginHorizontal: 10, textAlign: 'center' }}>{homeScore} vs {awayScore}</Text>
            <TouchableOpacity onPress={() => setAwayScore(Math.max(0, awayScore - 1))} style={{ width: 60, padding: 12, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, alignItems: 'center', borderWidth: 1, borderColor: colors.borderSubtle }}><Text style={{ color: colors.textPrimary, fontWeight: '700' }}>-</Text></TouchableOpacity>
          </View>
        </Card>

        <Card>
          <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '700', marginBottom: spacing.md }}>Fair Play & MVP</Text>
          <View style={{ flexDirection: 'row', gap: 20 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Fair Play Rating</Text>
              <View style={{ flexDirection: 'row', gap: 4, marginTop: 4 }}>
                {[1,2,3,4,5].map((i) => (
                  <TouchableOpacity key={i} onPress={() => {}} style={{ width: 32, height: 32, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.borderSubtle, backgroundColor: colors.accentMintGlow, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: i <= 3 ? colors.accentMint : colors.textSecondary }}>{i}</Text></TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>MVP</Text>
              <Text style={{ color: colors.textPrimary, fontWeight: '600' }}>Alex (Selected)</Text>
            </View>
          </View>
        </Card>

        <Card>
          <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '700', marginBottom: spacing.md }}>Attendance & Incidents</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Attendance</Text>
              <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>14/14 Present</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Incidents</Text>
              <TouchableOpacity style={{ backgroundColor: colors.bgSurfaceAlt, padding: 8, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle }}><Text style={{ color: colors.textMuted }}>Equipment/Bibs returned</Text></TouchableOpacity>
            </View>
          </View>
          <TextInput style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: spacing.md, minHeight: 80 }} />
        </Card>

        <Button title="Submit Official Report" onPress={() => { submitOrganizerPGF({ home: homeScore, away: awayScore }); setShowConfirm(true) }} />
        {showConfirm && <Text style={{ color: colors.accentLime, marginTop: spacing.lg }}>Official report submitted. +200 XP awarded.</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
