import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useAuthStore } from '@/src/store/authStore';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/Button';
import { colors, radius, spacing } from '@/src/theme/tokens';

export default function ChangePassword() {
  const { changePassword } = useAuthStore();
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validatePassword = (pwd: string) => ({
    minLength: pwd.length >= 8,
    hasNumber: /\d/.test(pwd),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    matches: pwd === confirmPassword,
  });

  const requirements = validatePassword(newPassword);

  const handleSubmit = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (!requirements.minLength || !requirements.hasNumber || !requirements.hasSpecial) {
      setError('New password does not meet requirements');
      return;
    }
    if (!requirements.matches) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');
    const result = await changePassword(currentPassword, newPassword);
    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => router.back(), 2000);
    }
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bgBase },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: spacing.lg },
    headerTitle: { color: colors.textPrimary, fontSize: 20, fontWeight: '700' },
    closeButton: { padding: spacing.sm },
    closeText: { color: colors.textPrimary, fontSize: 24, fontWeight: '700' },
    subtitle: { color: colors.textSecondary, fontSize: 14, paddingHorizontal: spacing.xl, marginBottom: spacing.xl },
    field: { paddingHorizontal: spacing.xl, marginBottom: spacing.md },
    label: { color: colors.textSecondary, fontSize: 12, marginBottom: spacing.xs },
    inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle },
    input: { flex: 1, color: colors.textPrimary, padding: 14, fontSize: 16 },
    eyeButton: { padding: 14 },
    eyeText: { color: colors.textMuted, fontSize: 18 },
    errorBanner: { marginHorizontal: spacing.xl, marginBottom: spacing.md, padding: spacing.md, backgroundColor: colors.danger + '20', borderRadius: radius.md, borderWidth: 1, borderColor: colors.danger },
    errorText: { color: colors.danger, fontSize: 14, fontWeight: '600' },
    successBanner: { marginHorizontal: spacing.xl, marginBottom: spacing.md, padding: spacing.md, backgroundColor: colors.accentMintGlow, borderRadius: radius.md, borderWidth: 1, borderColor: colors.accentMint },
    successText: { color: colors.accentMint, fontSize: 14, fontWeight: '600', textAlign: 'center' },
    requirements: { paddingHorizontal: spacing.xl, marginBottom: spacing.xl },
    reqTitle: { color: colors.textSecondary, fontSize: 12, marginBottom: spacing.sm },
    reqItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
    reqIcon: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    reqIconMet: { backgroundColor: colors.accentMintGlow, borderWidth: 1, borderColor: colors.accentMint },
    reqIconUnmet: { backgroundColor: colors.danger + '20', borderWidth: 1, borderColor: colors.danger },
    reqText: { color: colors.textSecondary, fontSize: 13 },
    reqTextMet: { color: colors.accentMint },
    submitButton: { marginHorizontal: spacing.xl, marginBottom: spacing.xxl },
  });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxl }} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Change Password</Text>
          <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>Update your password. Make sure it's strong and unique.</Text>

        {error && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {success && (
          <View style={styles.successBanner}>
            <Text style={styles.successText}>✓ Password updated successfully</Text>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Current Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={currentPassword}
              onChangeText={setCurrentPassword}
              placeholder="Enter current password"
              secureTextEntry={!showCurrent}
            />
            <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)}>
              <Text style={styles.eyeText}>{showCurrent ? '🙈' : '👁'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>New Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="Enter new password"
              secureTextEntry={!showNew}
            />
            <TouchableOpacity onPress={() => setShowNew(!showNew)}>
              <Text style={styles.eyeText}>{showNew ? '🙈' : '👁'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Confirm New Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm new password"
              secureTextEntry={!showConfirm}
            />
            <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
              <Text style={styles.eyeText}>{showConfirm ? '🙈' : '👁'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.requirements}>
          <Text style={styles.reqTitle}>Password Requirements</Text>
          <View style={styles.reqItem}>
            <View style={[styles.reqIcon, requirements.minLength ? styles.reqIconMet : styles.reqIconUnmet]}>
              <Text style={{ color: requirements.minLength ? colors.accentMint : colors.danger, fontSize: 12, fontWeight: '700' }}>{requirements.minLength ? '✓' : ''}</Text>
            </View>
            <Text style={[styles.reqText, requirements.minLength && styles.reqTextMet]}>Minimum 8 characters</Text>
          </View>
          <View style={styles.reqItem}>
            <View style={[styles.reqIcon, requirements.hasNumber ? styles.reqIconMet : styles.reqIconUnmet]}>
              <Text style={{ color: requirements.hasNumber ? colors.accentMint : colors.danger, fontSize: 12, fontWeight: '700' }}>{requirements.hasNumber ? '✓' : ''}</Text>
            </View>
            <Text style={[styles.reqText, requirements.hasNumber && styles.reqTextMet]}>At least 1 number</Text>
          </View>
          <View style={styles.reqItem}>
            <View style={[styles.reqIcon, requirements.hasSpecial ? styles.reqIconMet : styles.reqIconUnmet]}>
              <Text style={{ color: requirements.hasSpecial ? colors.accentMint : colors.danger, fontSize: 12, fontWeight: '700' }}>{requirements.hasSpecial ? '✓' : ''}</Text>
            </View>
            <Text style={[styles.reqText, requirements.hasSpecial && styles.reqTextMet]}>At least 1 special character</Text>
          </View>
          <View style={styles.reqItem}>
            <View style={[styles.reqIcon, requirements.matches ? styles.reqIconMet : styles.reqIconUnmet]}>
              <Text style={{ color: requirements.matches ? colors.accentMint : colors.danger, fontSize: 12, fontWeight: '700' }}>{requirements.matches ? '✓' : ''}</Text>
            </View>
            <Text style={[styles.reqText, requirements.matches && styles.reqTextMet]}>Passwords match</Text>
          </View>
        </View>

        <Button title="Update Password ->" onPress={handleSubmit} disabled={loading} style={{ marginHorizontal: 24, marginBottom: 32 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}