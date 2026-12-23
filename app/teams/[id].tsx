import React, { useEffect } from 'react';
import { View, Text, ScrollView, Button, StyleSheet } from 'react-native';
import { useTeamsStore } from '@/src/store/teamsStore';
import { useRouter } from 'expo-router';
import { colors } from '@/src/theme/tokens';

interface Team {
  id: string;
  name: string;
  motto: string;
  format: '5v5' | '7v7' | '8v8' | '11v11';
  skillLevel: 'Casual' | 'Intermediate' | 'Competitive' | 'Elite';
  privacy: 'Public' | 'Private';
  captainId: string;
  memberCount: number;
  maxMembers: number;
  record: { wins: number; draws: number; losses: number };
  winRate: number;
  tier: string;
  crest: string;
  colorPrimary: string;
  colorSecondary: string;
  colorAccent: string;
  createdAt: string;
  invites: any[];
}

export default function TeamDetail({ params }: { params: { id: string } }) {
  const { teams, selectedTeam, setSelectedTeam } = useTeamsStore();
  const router = useRouter();

  useEffect(() => {
    const team = teams.find((t) => t.id === params.id);
    if (team) setSelectedTeam(team);
  }, [params.id]);

  if (!selectedTeam) {
    return (
      <View style={{ flex: 1, padding: 24 }}>
        <Text style={{ color: colors.textMuted, fontSize: 16 }}>Loading team...</Text>
      </View>
    );
  }

  const { name, motto, format, skillLevel, privacy, captainId, memberCount, maxMembers, record, winRate, tier, crest, colorPrimary, colorSecondary, colorAccent, createdAt, invites } = selectedTeam;

  const styles = StyleSheet.create({
    detailContainer: { flex: 1, padding: 24, backgroundColor: colors.bgBase },
    teamHeader: { backgroundColor: colors.bgSurfaceAlt, borderRadius: 16, padding: 24, marginBottom: 24 },
    teamName: { color: colors.textPrimary, fontSize: 28, fontWeight: '800' },
    teamMotto: { color: colors.textSecondary, fontSize: 16, marginTop: 8 },
    detailSection: { marginBottom: 24 },
    detailTitle: { color: colors.textSecondary, fontSize: 14, marginBottom: 8 },
    detailValue: { color: colors.textPrimary, fontSize: 18 },
    recordSection: { backgroundColor: colors.bgSurface, borderRadius: 12, padding: 16 },
    recordTitle: { color: colors.textSecondary, fontSize: 12, marginBottom: 8 },
    recordValue: { color: colors.textMuted, fontSize: 16 },
    playersSection: { marginTop: 24 },
    playersTitle: { color: colors.textSecondary, fontSize: 12, marginBottom: 8 },
    playerItem: { backgroundColor: colors.bgSurfaceAlt, borderRadius: 8, padding: 12, marginBottom: 8 },
    playerName: { color: colors.textPrimary, fontWeight: '600' },
    playerRole: { color: colors.textSecondary, fontSize: 12 },
  });

  return (
    <View style={styles.detailContainer}>
      <Button onPress={() => router.back()} title="Back" />
      <View style={styles.teamHeader}>
        <Text style={styles.teamName}>{name}</Text>
        <Text style={styles.teamMotto}>{motto}</Text>
      </View>
      <View style={styles.detailSection}>
        <Text style={styles.detailTitle}>Format</Text>
        <Text style={styles.detailValue}>{format}</Text>
      </View>
      <View style={styles.detailSection}>
        <Text style={styles.detailTitle}>Skill Level</Text>
        <Text style={styles.detailValue}>{skillLevel}</Text>
      </View>
      <View style={styles.detailSection}>
        <Text style={styles.detailTitle}>Privacy</Text>
        <Text style={styles.detailValue}>{privacy}</Text>
      </View>
      <View style={styles.detailSection}>
        <Text style={styles.detailTitle}>Record</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.recordValue}>{record.wins}W</Text>
          <Text style={styles.recordValue}>{record.draws}D</Text>
          <Text style={styles.recordValue}>{record.losses}L</Text>
        </View>
      </View>
      <View style={styles.playersSection}>
        <Text style={styles.playersTitle}>Members ({memberCount}/{maxMembers})</Text>
        {invites.map((invite: any) => (
          <View key={invite.id} style={styles.playerItem}>
            <Text style={styles.playerName}>{invite.name}</Text>
            <Text style={styles.playerRole}>({invite.role})</Text>
          </View>
        ))}
      </View>
      <View style={{ marginTop: 24, flexDirection: 'row', justifyContent: 'flex-end' }}>
        <Button title="Invite Player" onPress={() => {}} />
        <Button title="Leave Team" onPress={() => router.back()} />
      </View>
    </View>
  );
}