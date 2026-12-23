import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { useGamesStore } from '@/src/store/gamesStore';
import { useRouter } from 'expo-router';

export default function GamesFeed() {
  const games = useGamesStore((s) => s.games);
  const router = useRouter();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgBase }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
      <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800', marginBottom: spacing.sm }}>Games Feed</Text>
      {games.map((g) => (
        <TouchableOpacity key={g.id} onPress={() => router.push(`/game/${g.id}`)}>
          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm }}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700', fontSize: 16 }}>{g.title}</Text>
              <Badge label={g.status} color={g.status === 'Upcoming' ? colors.accentMint : colors.textMuted} />
            </View>
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>{g.venue} • {g.format}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 4 }}>{new Date(g.kickoff_at).toLocaleString()}</Text>
          </Card>
        </TouchableOpacity>
      ))}
      <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md }}>
        <TouchableOpacity onPress={() => router.push('/upcoming')} style={{ flex: 1, padding: 12, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '600' }}>Upcoming</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/past')} style={{ flex: 1, padding: 12, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '600' }}>Past Played</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
