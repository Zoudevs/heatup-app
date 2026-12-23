import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { useRouter } from 'expo-router';

export default function CreateStep1() {
  const [title, setTitle] = useState('');
  const [venue, setVenue] = useState('');
  const [format, setFormat] = useState('7v7');
  const router = useRouter();
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
        <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800', marginBottom: spacing.lg }}>Create Game — Step 1</Text>
        <Input placeholder="Title" value={title} onChangeText={setTitle} />
        <View style={{ height: spacing.md }} />
        <Input placeholder="Venue" value={venue} onChangeText={setVenue} />
        <View style={{ height: spacing.md }} />
        <Input placeholder="Format (e.g. 7v7)" value={format} onChangeText={setFormat} />
        <View style={{ height: spacing.xl }} />
        <Button title="Next" onPress={() => router.push({ pathname: '/create-step2', params: { title, venue, format } })} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
