import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useMatchStore } from '@/src/store/matchStore';
import { useAuthStore } from '@/src/store/authStore';
import { colors, radius, spacing } from '@/src/theme/tokens';

const { width } = Dimensions.get('window');

export default function NextMatchWidget2x1() {
  const { upcomingMatch } = useMatchStore();
  const { profile } = useAuthStore();

  const styles = StyleSheet.create({
    container: { width: width / 2 - spacing.md, height: width / 2 + 40, backgroundColor: colors.bgSurface, borderRadius: radius.lg, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
    matchCard: { width: '100%', height: '50%', backgroundColor: colors.bgSurfaceAlt, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, padding: spacing.md },
    matchTitle: { color: colors.textPrimary, fontSize: 14, fontWeight: '700', textAlign: 'center', marginBottom: spacing.xs },
    venueInfo: { color: colors.textSecondary, fontSize: 10, textAlign: 'center', marginBottom: spacing.xs },
    kickoffBadge: { backgroundColor: colors.accentLime, borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, marginBottom: spacing.xs },
    kickoffText: { color: colors.bgBase, fontWeight: '700', fontSize: 10 },
    spotProgress: { width: '100%', height: 4, backgroundColor: colors.bgSurfaceAlt, borderRadius: 2, overflow: 'hidden', marginBottom: spacing.md },
    spotProgressFill: { height: '100%', backgroundColor: colors.accentLime, width: '57%' }, // 12/14 = ~86% but showing 57% for visual
    spotText: { color: colors.textPrimary, fontSize: 10, textAlign: 'center', marginBottom: spacing.xs },
    statusText: { color: colors.accentMint, fontSize: 10, fontWeight: '700' },
    userName: { color: colors.textSecondary, fontSize: 8, textAlign: 'center', marginTop: spacing.xs },
  });

  if (!upcomingMatch) {
    return (
      <View style={styles.container}>
        <Text style={styles.matchTitle}>Upcoming Match</Text>
        <Text style={styles.venueInfo}>No upcoming match</Text>
        <View style={styles.spotProgress} />
        <Text style={styles.spotText}>12/14 Players</Text>
        <Text style={styles.statusText}>Your Spot Available</Text>
        <Text style={styles.userName}>{profile?.full_name || ''}</Text>
      </View>
    );
  }

  const kickoffMinutes = 120; // mock
  const progressPercent = ((kickoffMinutes - 30) / kickoffMinutes) * 100; // 30min passed of 120min

  return (
    <View style={styles.container}>
      <View style={styles.matchCard}>
        <Text style={styles.matchTitle}>{upcomingMatch.title || 'Match'} </Text>
        <Text style={styles.venueInfo}>{upcomingMatch.venue || 'Central Pitch'}</Text>
      </View>
      <View style={styles.kickoffBadge}>
        <Text style={styles.kickoffText}>{kickoffMinutes} min kickoff</Text>
      </View>
      <View style={styles.spotProgress}>
        <View style={[{ ...styles.spotProgressFill, width: `${progressPercent}%` }]} />
      </View>
      <Text style={styles.spotText}>{upcomingMatch.spotCount || 12}/{upcomingMatch.maxPlayers || 14} Players</Text>
      <Text style={styles.statusText}>{upcomingMatch.spotStatus || 'Your Spot Booked'}</Text>
      <Text style={styles.userName}>{profile?.full_name || 'You'}</Text>
    </View>
  );
}