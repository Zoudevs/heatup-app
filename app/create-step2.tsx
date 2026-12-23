import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { useGamesStore } from '@/src/store/gamesStore';
import { useRouter } from 'expo-router';

export default function CreateStep2() {
  const [surface, setSurface] = useState('Synthetic Turf');
  const [maxPlayers, setMaxPlayers] = useState('14');
  const [price, setPrice] = useState('0');
  const createGame = useGamesStore((s) => s.createGame);
  const router = useRouter();
  const params = (router as any).params || {};
  const submit = () => {
    createGame({ id: String(Date.now()), title: params.title || 'New Game', venue: params.venue || 'TBD', kickoff_at: new Date().toISOString(), format: params.format || '7v7', surface, max_players: Number(maxPlayers), price_cents: Number(price) * 100, status: 'Upcoming' });
    router.replace('/(tabs)/games');
  };
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
        <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800', marginBottom: spacing.lg }}>Create Game — Step 2</Text>
        <Input placeholder="Surface" value={surface} onChangeText={setSurface} />
        <View style={{ height: spacing.md }} />
        <Input placeholder="Max players" value={maxPlayers} onChangeText={setMaxPlayers} keyboardType="numeric" />
        <View style={{ height: spacing.md }} />
        <Input placeholder="Price ($)" value={price} onChangeText={setPrice} keyboardType="numeric" />
        <View style={{ height: spacing.xl }} />
        <Button title="Create Game" onPress={submit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
