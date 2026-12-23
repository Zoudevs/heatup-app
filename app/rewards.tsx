import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from '@/src/components/ui/Card';
import { colors } from '@/src/theme/tokens';
import { useRewardsStore } from '@/src/store/rewardsStore';

export default function Rewards() {
  const { xp, level, mvps, trophies } = useRewardsStore();
  const progress = ((xp % 3000) / 3000) * 100;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgBase }} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Card>
        <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Trophy Cabinet</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: colors.textPrimary }}>{xp} XP • Level {level}</Text>
          <Text style={{ color: colors.textMuted }}>{mvps} MVPs</Text>
        </View>
        <View style={{ width: '100%', height: 16, backgroundColor: colors.bgSurfaceAlt, borderRadius: 12, overflow: 'hidden' }}>
          <View style={{ width: `${progress}%`, height: '100%', backgroundColor: colors.accentLime }} />
        </View>
      </Card>

      <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '700' }}>Featured Rewards</Text>
      {trophies.map((t) => (
        <Card key={t.id}>
          <View style={{ padding: 8, borderRadius: 12, backgroundColor: t.status === 'Unlocked' ? colors.accentLime + '22' : colors.bgSurfaceAlt }}>
            <Text style={{ color: t.status === 'Unlocked' ? colors.accentLime : colors.textPrimary, fontWeight: '700' }}>{t.name}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 11 }}>{String(t.progress * 100).padStart(3, '0')}%</Text>
          </View>
        </Card>
      ))}

      <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '700' }}>Upcoming Rewards</Text>
      <View style={{ gap: 8 }}>
        <Text style={{ color: colors.textSecondary }}>Assist King</Text>
        <Text style={{ color: colors.textSecondary }}>Streak Master</Text>
        <Text style={{ color: colors.textSecondary }}>Clean Sheet</Text>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.borderSubtle, marginTop: 16 }}>
        <Text style={{ color: colors.textPrimary }}>Trophies</Text>
        <Text style={{ color: colors.textSecondary }}>Matches</Text>
        <Text style={{ color: colors.textSecondary }}>MVPs</Text>
      </View>
    </ScrollView>
  );
}
