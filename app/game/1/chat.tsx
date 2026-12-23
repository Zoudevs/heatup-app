import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { useMatchStore } from '@/src/store/matchStore';

export default function Chat() {
  const { messages, sendMessage } = useMatchStore();
  const [input, setInput] = useState('');
  const send = () => { if (input.trim()) { sendMessage(input.trim()); setInput(''); } };
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.sm }}>
        <View style={{ backgroundColor: colors.bgEmeraldTint, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.sm }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Pinned: Pitch 4 • Arrive 15 min early • Bibs provided</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm }}>
          <View style={{ backgroundColor: colors.bgSurfaceAlt, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill }}><Text style={{ color: colors.textSecondary, fontSize: 12 }}>14 Confirmed</Text></View>
          <View style={{ backgroundColor: colors.bgSurfaceAlt, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill }}><Text style={{ color: colors.textSecondary, fontSize: 12 }}>Checked In</Text></View>
          <View style={{ backgroundColor: colors.bgSurfaceAlt, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill }}><Text style={{ color: colors.textSecondary, fontSize: 12 }}>2 spots open</Text></View>
        </View>
        {messages.map((m) => (
          <Card key={m.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700', fontSize: 13 }}>{m.sender} {m.side !== 'System' ? `• ${m.side}` : ''}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 11 }}>{m.time}</Text>
            </View>
            <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{m.body}</Text>
          </Card>
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', padding: spacing.md, borderTopWidth: 1, borderTopColor: colors.borderSubtle, backgroundColor: colors.bgSurface }}>
        <TextInput value={input} onChangeText={setInput} placeholder="Message..." placeholderTextColor={colors.textMuted} style={{ flex: 1, backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.pill, paddingHorizontal: 16, paddingVertical: 10, marginRight: spacing.sm }} />
        <TouchableOpacity onPress={send} style={{ backgroundColor: colors.accentLime, borderRadius: radius.pill, paddingHorizontal: 18, justifyContent: 'center' }}>
          <Text style={{ color: colors.textOnAccent, fontWeight: '700' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
