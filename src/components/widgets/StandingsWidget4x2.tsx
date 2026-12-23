import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useLeaguesStore } from '@/src/store/leaguesStore';
import { useAuthStore } from '@/src/store/authStore';
import { colors, radius, spacing } from '@/src/theme/tokens';

const { width } = Dimensions.get('window');

const STANDINGS_DATA = [
  { pos: 1, teamName: 'FC Strikers', played: 12, won: 8, drawn: 2, lost: 2, gd: 15, pts: 26 },
  { pos: 2, teamName: 'Emerald FC', played: 12, won: 7, drawn: 3, lost: 2, gd: 10, pts: 24 },
  { pos: 3, teamName: 'Midtown United', played: 12, won: 6, drawn: 4, lost: 2, gd: 7, pts: 22 },
  { pos: 4, teamName: 'River Ravens', played: 12, won: 5, drawn: 5, lost: 2, gd: 3, pts: 20 },
  { pos: 5, teamName: 'Blue Stars', played: 12, won: 4, drawn: 4, lost: 4, gd: -1, pts: 16 },
  { pos: 6, teamName: 'West FC', played: 12, won: 3, drawn: 5, lost: 4, gd: -3, pts: 14 },
];

export default function StandingsWidget4x2() {
  const { selectedLeague } = useLeaguesStore();
  const { profile } = useAuthStore();

  const userTeam = profile?.preferred_formats?.includes('7v7') ? 'FC Strikers' : 'Emerald FC';

  const getRowStyle = (isUserTeam: boolean) => [
    styles.row,
    isUserTeam && styles.userRow,
  ];

  const styles = StyleSheet.create({
    container: { width: width / 2 - spacing.md, height: (width / 2 - spacing.md) * 1.8 + 80, backgroundColor: colors.bgSurface, borderRadius: radius.lg, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
    standingsCard: { width: '100%', height: '75%', backgroundColor: colors.bgSurfaceAlt, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, padding: spacing.md },
    leagueTitle: { color: colors.textPrimary, fontSize: 10, fontWeight: '700', textAlign: 'center', marginBottom: spacing.xs },
    matchdayBadge: { backgroundColor: colors.accentLime, borderRadius: radius.pill, paddingHorizontal: spacing.xs, paddingVertical: spacing.xs, marginBottom: spacing.md },
    matchdayText: { color: colors.bgBase, fontWeight: '700', fontSize: 8 },
    table: { width: '100%' },
    headerRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.borderSubtle, paddingBottom: spacing.xs, marginBottom: spacing.xs },
    headerCell: { flex: 1, color: colors.textSecondary, fontSize: 7, fontWeight: '600' },
    row: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.borderSubtle, paddingVertical: spacing.xs },
    rowCell: { flex: 1, color: colors.textPrimary, fontSize: 7 },
    userRow: { backgroundColor: colors.accentLime + '1A', borderRadius: radius.md },
  });

  if (!selectedLeague) {
    return (
      <View style={styles.container}>
        <View style={styles.standingsCard}>
          <Text style={styles.leagueTitle}>League Table</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 8, textAlign: 'center', marginBottom: spacing.xs }}>No league selected</Text>
        </View>
        <View style={styles.matchdayBadge}>
          <Text style={styles.matchdayText}>Matchday 5</Text>
        </View>
      </View>
    );
  }

  const isUserTeam = (teamName: string) => teamName === userTeam;

  return (
    <View style={styles.container}>
      <View style={styles.standingsCard}>
        <Text style={styles.leagueTitle}>League Table</Text>
        <View style={styles.matchdayBadge}>
          <Text style={styles.matchdayText}>Matchday 5</Text>
        </View>
        <View style={styles.table}>
          <View style={styles.headerRow}>
            <View style={styles.headerCell}>POS</View>
            <View style={styles.headerCell}>TEAM</View>
            <View style={styles.headerCell}>P</View>
            <View style={styles.headerCell}>W</View>
            <View style={styles.headerCell}>D</View>
            <View style={styles.headerCell}>L</View>
            <View style={styles.headerCell}>GD</View>
            <View style={styles.headerCell}>PTS</View>
          </View>
          {STANDINGS_DATA.map((team) => (
            <View key={team.pos} style={getRowStyle(isUserTeam(team.teamName))}>
              <View style={styles.rowCell}>{team.pos}</View>
              <View style={styles.rowCell}>{team.teamName}</View>
              <View style={styles.rowCell}>{team.played}</View>
              <View style={styles.rowCell}>{team.won}</View>
              <View style={styles.rowCell}>{team.drawn}</View>
              <View style={styles.rowCell}>{team.lost}</View>
              <View style={styles.rowCell}>{team.gd}</View>
              <View style={styles.rowCell}>{team.pts}</View>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.matchdayBadge}>
        <Text style={styles.matchdayText}>Next: Matchday 6</Text>
      </View>
    </View>
  );
}