import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { useTeamsStore } from '@/src/store/teamsStore';
import { useRouter } from 'expo-router';
import { colors } from '@/src/theme/tokens';

interface Team {
  id: string;
  name: string;
  motto: string;
  captainId: string;
  crest: string;
  createdAt: string;
  invites: any[];
}

export default function Teams() {
  const { teams, selectedTeam, fetchTeams } = useTeamsStore();
  const router = useRouter();

  useEffect(() => fetchTeams(), []);

  if (teams.length === 0) {
    return (
      <View style={{ flex: 1, padding: 24 }}>
        <Text style={{ color: colors.textMuted, fontSize: 16, marginTop: 24 }}>No teams yet</Text>
        <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Create your first team to get started.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ padding: 24 }}>
      <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>My Teams</Text>
      {teams.map((team: Team) => (
        <View key={team.id} style={{ backgroundColor: colors.bgSurfaceAlt, borderRadius: 16, padding: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <View style={{ width: 40, height: 40, borderRadius: 999, backgroundColor: colors.accentMint, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: colors.bgBase, fontWeight: '700' }}>{team.name.slice(0, 2)}</Text>
            </View>
            <View>
              <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '700' }}>{team.name}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{team.motto}</Text>
            </View>
          </View>
          <Button onPress={() => router.push(`/teams/${team.id}`)} title="Details" />
        </View>
      ))}
      <View style={{ marginTop: 24, flexDirection: 'row', justifyContent: 'flex-end' }}>
        <Button title="+ Create New Team" onPress={() => router.push('/teams/create-step1')} />
      </View>
    </ScrollView>
  );
}