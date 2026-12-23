import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { useGamesStore } from '@/src/store/gamesStore';

export default function Upcoming() {
  const games = useGamesStore((s) => s.games.filter((g) => g.status === 'Upcoming'));
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgBase }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
      <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Upcoming Games</Text>
      {games.map((g) => (
        <Card key={g.id}>
          <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>{g.title}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 13 }}>{g.venue} • {new Date(g.kickoff_at).toLocaleString()}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
