import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { useLeaguesStore } from '@/src/store/leaguesStore';
import { useTeamsStore } from '@/src/store/teamsStore';
import { useRouter } from 'expo-router';
import { Card } from '@/src/components/ui/Card';
import { colors } from '@/src/theme/tokens';

const FILTERS = ['All', '7v7', '5v5', 'Weekend', 'Competitive'];

export default function Leagues() {
  const { leagues, fetchLeagues, selectLeague, createLeague } = useLeaguesStore();
  const { teams } = useTeamsStore();
  const router = useRouter();

  useEffect(() => fetchLeagues(), []);

  const styles = StyleSheet.create({
    leagueCard: { backgroundColor: colors.bgSurfaceAlt, borderRadius: 16, padding: 16, marginBottom: 16 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    avatar: { width: 40, height: 40, borderRadius: 999, backgroundColor: colors.accentMint, alignItems: 'center', justifyContent: 'center' },
    teamName: { color: colors.textPrimary, fontWeight: '600' },
    teamFormat: { color: colors.textSecondary, fontSize: 12 },
    registrationInfo: { flexDirection: 'row', gap: 4, marginTop: 4 },
    statusBadge: { padding: 4, borderRadius: 999, backgroundColor: colors.accentLime + '20' },
    prizeInfo: { padding: 8, backgroundColor: colors.bgSurfaceAlt, borderRadius: 12, marginTop: 8 },
    filterChip: { padding: 10, borderRadius: 999, borderWidth: 1, borderColor: colors.borderSubtle, backgroundColor: colors.bgSurfaceAlt, marginRight: 4 },
    filterText: { color: colors.textPrimary, fontWeight: '600', fontSize: 12 },
    leaguesTitle: { color: colors.textPrimary, fontSize: 24, fontWeight: '800' },
    leagueName: { color: colors.textPrimary, fontSize: 18, fontWeight: '700' },
    leagueSubtitle: { color: colors.textSecondary, fontSize: 14 },
    registerNow: { color: colors.textPrimary, fontSize: 18, fontWeight: '700', marginTop: 16 },
    createButton: { marginTop: 24, marginBottom: 24, flexDirection: 'row', justifyContent: 'space-between' },
  });

  useEffect(() => fetchLeagues(), []);

  const renderLeagueCard = (league: { name: string; format: string; season: string; teamsRegistered: number; maxTeams: number; status: string; prizePool: string }) => (
    <View style={styles.leagueCard}>
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={{ color: colors.bgBase, fontWeight: '700' }}>{league.name.slice(0, 2)}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 120 }}>
          <Text style={styles.teamName}>{league.name}</Text>
          <Text style={styles.teamFormat}>{league.format} • {league.season}</Text>
        </View>
        <View style={styles.registrationInfo}>
          <Text style={{ color: colors.accentMint, fontWeight: '600' }}>{league.teamsRegistered}/{league.maxTeams}</Text>
          <View style={styles.statusBadge}>
            <Text style={{ color: colors.accentLime, fontSize: 10 }}>{league.status}</Text>
          </View>
        </View>
      </View>
      <View style={styles.prizeInfo}>
        <Text style={{ color: colors.textMuted, fontSize: 12 }}>{league.prizePool} prize • {league.status}</Text>
      </View>
      <Button onPress={() => selectLeague(league as any)} title="View Details" />
    </View>
  );

  const renderMyLeagueCard = (league: { name: string; format: string; season: string; teamsRegistered: number; maxTeams: number; status: string; prizePool: string }) => (
    <View style={styles.leagueCard}>
      <View style={styles.cardHeader}>
        <View style={{ width: 40, height: 40, borderRadius: 999, backgroundColor: colors.accentLime, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.bgBase, fontWeight: '700' }}>{league.name.slice(0, 2)}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 120 }}>
          <Text style={styles.teamName}>{league.name}</Text>
          <Text style={styles.teamFormat}>{league.format} • {league.season}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          <Text style={{ color: colors.accentMint, fontWeight: '600', fontSize: 14 }}>{league.teamsRegistered}/{league.maxTeams}</Text>
        </View>
      </View>
      <View style={styles.prizeInfo}>
        <Text style={{ color: colors.textMuted, fontSize: 12 }}>{league.prizePool} prize</Text>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView style={{ padding: 24 }}>
        <Text style={styles.leaguesTitle}>Leagues</Text>
        <Button title="+ Create League" onPress={() => createLeague({ name: 'New League', sport: 'Football', format: '7v7', season: '2024', maxTeams: 16, teamsRegistered: 8, prizePool: '$500', status: 'Registration' } as any)} />
        <View style={styles.createButton}>
          {FILTERS.map((f) => (
            <TouchableOpacity key={f} style={{ ...styles.filterChip, marginRight: 4 }}>
              <Text style={styles.filterText}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Card><Text>My League</Text></Card>
        <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '700' }}>Registering Now</Text>
        <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{leagues[0]?.name || 'City Championship'} - {leagues[0]?.teamsRegistered || 8}/{leagues[0]?.maxTeams || 16} spots left</Text>
        <Button title="View Details" />
        <Text style={styles.registerNow}>Active Regional Leagues</Text>
        {leagues.slice(1).map((league) => renderLeagueCard(league))}
      </ScrollView>
    </View>
  );
}