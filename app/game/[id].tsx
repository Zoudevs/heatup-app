import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { useMatchStore } from '@/src/store/matchStore';
import { useRouter } from 'expo-router';

export default function MatchHub({ params }: { params: { id: string } }) {
  const { participants, balance } = useMatchStore();
  const router = useRouter();
  const home = participants.filter((p) => p.side === 'Home');
  const away = participants.filter((p) => p.side === 'Away');
  const homeAvg = home.length ? (home.reduce((a, b) => a + b.skill, 0) / home.length).toFixed(1) : '0.0';
  const awayAvg = away.length ? (away.reduce((a, b) => a + b.skill, 0) / away.length).toFixed(1) : '0.0';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgBase }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
      <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Match Hub</Text>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Home Avg {homeAvg} ★</Text>
          <Badge label="Upcoming" color={colors.accentMint} />
          <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Away Avg {awayAvg} ★</Text>
        </View>
      </Card>

      <Card>
        <Text style={{ color: colors.textPrimary, fontWeight: '700', marginBottom: spacing.sm }}>Tactical Pitch</Text>
        <View style={{ backgroundColor: colors.bgEmeraldTint, borderRadius: radius.lg, padding: spacing.md, minHeight: 220 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, alignItems: 'center', gap: spacing.sm }}>
              {home.map((p) => (
                <View key={p.id} style={{ backgroundColor: colors.bgSurface, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 }}>
                  <Text style={{ color: colors.textPrimary, fontSize: 12 }}>{p.name.charAt(0)} • {p.position} {p.skill}</Text>
                </View>
              ))}
            </View>
            <View style={{ flex: 1, alignItems: 'center', gap: spacing.sm }}>
              {away.map((p) => (
                <View key={p.id} style={{ backgroundColor: colors.bgSurface, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 }}>
                  <Text style={{ color: colors.textPrimary, fontSize: 12 }}>{p.name.charAt(0)} • {p.position} {p.skill}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Card>

      <Button title="Auto-Balance Teams" onPress={balance} />
      <Button title="Lock & Confirm Teams" onPress={() => {}} />

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <TouchableOpacity onPress={() => router.push(`/game/${params.id}/ticket`)} style={{ flex: 1, padding: 12, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '600' }}>Ticket</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push(`/game/${params.id}/chat`)} style={{ flex: 1, padding: 12, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '600' }}>Chat</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
