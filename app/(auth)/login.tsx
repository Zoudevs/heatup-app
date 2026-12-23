import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Button } from '@/src/components/ui/Button';
import { useAuthStore } from '@/src/store/authStore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const signIn = useAuthStore((s) => s.signIn);

  const submit = async () => {
    setError('');
    if (!email.includes('@')) return setError('Enter a valid email');
    if (password.length < 6) return setError('Password must be at least 6 chars');
    setLoading(true);
    const res = await signIn(email, password);
    setLoading(false);
    if (res.error) setError(res.error);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bgBase }}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl, flexGrow: 1, justifyContent: 'center' }}>
        <Text style={{ color: colors.textPrimary, fontSize: 28, fontWeight: '800', marginBottom: spacing.xs }}>Welcome back</Text>
        <Text style={{ color: colors.textSecondary, marginBottom: spacing.xl }}>Log in to your pitch</Text>

        <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={colors.textMuted} autoCapitalize="none" style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: spacing.md }} />
        <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={colors.textMuted} secureTextEntry style={{ backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: spacing.md }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg }}>
          <TouchableOpacity onPress={() => setRemember(!remember)} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 18, height: 18, borderRadius: 4, borderWidth: 1, borderColor: colors.borderActive, backgroundColor: remember ? colors.accentLime : 'transparent', marginRight: 8 }} />
            <Text style={{ color: colors.textSecondary }}>Remember me</Text>
          </TouchableOpacity>
          <Text style={{ color: colors.accentLime, fontWeight: '600' }}>Forgot Password?</Text>
        </View>

        {error ? <Text style={{ color: colors.danger, marginBottom: spacing.md }}>{error}</Text> : null}
        <Button title={loading ? 'Logging in...' : 'Log In to Pitch'} onPress={submit} />

        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl }}>
          <Text style={{ color: colors.textSecondary }}>No account? </Text>
          <Text style={{ color: colors.accentLime, fontWeight: '700' }} onPress={() => {}}>Sign Up</Text>
        </View>

        <View style={{ marginTop: spacing.xl, gap: spacing.sm }}>
          <Button title="Continue with Apple" onPress={() => {}} variant="secondary" />
          <Button title="Continue with Google" onPress={() => {}} variant="secondary" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
