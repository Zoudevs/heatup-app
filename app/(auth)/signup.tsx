import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Button } from '@/src/components/ui/Button';
import { useAuthStore } from '@/src/store/authStore';

const POSITIONS = ['Forward', 'Midfielder', 'Defender', 'Goalkeeper'];

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [position, setPosition] = useState('Midfielder');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const signUp = useAuthStore((s) => s.signUp);

  const submit = async () => {
    setError('');
    if (!fullName) return setError('Full name required');
    if (!email.includes('@')) return setError('Valid email required');
    if (password.length < 6) return setError('Password must be at least 6 chars');
    setLoading(true);
    const res = await signUp(email, password, fullName, phone, position);
    setLoading(false);
    if (res.error) setError(res.error);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl, flexGrow: 1 }}>
        <Text style={{ color: colors.textPrimary, fontSize: 28, fontWeight: '800', marginBottom: spacing.xs }}>Create account</Text>
        <Text style={{ color: colors.textSecondary, marginBottom: spacing.xl }}>Join the pitch</Text>

        <TextInput value={fullName} onChangeText={setFullName} placeholder="Full name" placeholderTextColor={colors.textMuted} style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: spacing.md }} />
        <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={colors.textMuted} autoCapitalize="none" style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: spacing.md }} />
        <TextInput value={phone} onChangeText={setPhone} placeholder="Phone number" placeholderTextColor={colors.textMuted} keyboardType="phone-pad" style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: spacing.md }} />
        <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={colors.textMuted} secureTextEntry style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: spacing.md }} />

        <Text style={{ color: colors.textSecondary, marginBottom: spacing.sm }}>Preferred position</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg }}>
          {POSITIONS.map((p) => (
            <TouchableOpacity key={p} onPress={() => setPosition(p)} style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill, borderWidth: 1, borderColor: position === p ? colors.accentLime : colors.borderSubtle, backgroundColor: position === p ? colors.accentLime + '22' : 'transparent' }}>
              <Text style={{ color: position === p ? colors.accentLime : colors.textSecondary, fontWeight: '600' }}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {error ? <Text style={{ color: colors.danger, marginBottom: spacing.md }}>{error}</Text> : null}
        <Button title={loading ? 'Creating...' : 'Create Account & Join'} onPress={submit} />

        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl }}>
          <Text style={{ color: colors.textSecondary }}>Have an account? </Text>
          <Text style={{ color: colors.accentLime, fontWeight: '700' }}>Log In</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
