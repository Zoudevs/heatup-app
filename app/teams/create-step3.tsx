import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, FlatList, TextInput } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { useTeamsStore } from '@/src/store/teamsStore';
import { useRouter } from 'expo-router';

interface PlayerInvite {
  id: string;
  name: string;
  email: string;
  role: 'Captain' | 'Co-Captain' | 'Member';
}

const Avatar = ({ children }: { children: string }) => (
  <View style={{ width: 32, height: 32, borderRadius: 999, backgroundColor: colors.accentMint, alignItems: 'center', justifyContent: 'center' }}>
    <Text style={{ color: colors.bgBase, fontWeight: '700' }}>{children}</Text>
  </View>
);

export default function CreateStep3() {
  const [searchQuery, setSearchQuery] = useState('');
  const { draft, addInvite, removeInvite, updateDraft, clearDraft, addTeam } = useTeamsStore();
  const router = useRouter();

  const invitedPlayers: PlayerInvite[] = draft.invites || [];

  const handleFinalize = () => {
    const team = {
      ...draft,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      invites: [...draft.invites || []],
    };
    addTeam(team as any);
    clearDraft();
    router.push('/(tabs)/teams');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}>
        <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Roster Setup</Text>

        <Card>
          <View>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm }}>
              <TextInput
                placeholder="Search teammates..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={{ flex: 1, backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle }}
              />
              <Button title="+ Invite" onPress={() => {}} />
            </View>

            <Text style={{ color: colors.textSecondary, fontSize: 12, marginTop: spacing.sm }}>Recent Invites</Text>
            <FlatList
              data={invitedPlayers}
              keyExtractor={(item) => item.id}
              renderItem={({ item: invite }) => (
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 8, borderRadius: radius.md, backgroundColor: colors.bgSurfaceAlt }}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <Avatar>{invite.name.slice(0, 1)}</Avatar>
                    <Text style={{ color: colors.textPrimary }}>{invite.name}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 4 }}>
                    <TouchableOpacity style={{ padding: 4, borderRadius: radius.sm, backgroundColor: colors.accentMint + '20' }}><Text style={{ color: colors.accentMint, fontSize: 10 }}>Captain</Text></TouchableOpacity>
                    <TouchableOpacity style={{ padding: 4, borderRadius: radius.sm, backgroundColor: colors.bgSurfaceAlt }}><Text style={{ color: colors.textSecondary, fontSize: 10 }}>Member</Text></TouchableOpacity>
                    <TouchableOpacity onPress={() => removeInvite(invite.id)} style={{ padding: 4, borderRadius: radius.sm, backgroundColor: colors.danger + '20' }}><Text style={{ color: colors.danger, fontSize: 10 }}>Remove</Text></TouchableOpacity>
                  </View>
                </View>
              )}
              numColumns={1}
            />
          </View>
        </Card>

        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: spacing.xl }}>
          <Button title="Cancel" onPress={() => router.push('/(tabs)/teams')} variant="secondary" />
          <Button title="Finalize & Create Team" onPress={handleFinalize} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}