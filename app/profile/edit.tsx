import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useAuthStore } from '@/src/store/authStore';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/Button';
import { colors, radius, spacing } from '@/src/theme/tokens';

const POSITIONS = ['Goalkeeper', 'Defender', 'Midfielder', 'Striker', 'Winger'];
const FOOTS = ['Right', 'Left', 'Both'];
const FORMATS = ['5v5', '7v7', '8v8', '11v11'];

export default function EditProfile() {
  const { profile, updateProfile } = useAuthStore();
  const router = useRouter();

  const [form, setForm] = useState({
    full_name: profile?.full_name || '',
    username: profile?.username || '',
    preferred_position: profile?.preferred_position || '',
    preferred_foot: profile?.preferred_foot || '',
    secondary_position: profile?.secondary_position || '',
    phone: profile?.phone || '',
    email: profile?.email || '',
    location: profile?.location || '',
    bio: profile?.bio || '',
    preferred_formats: profile?.preferred_formats || [],
  });

  const [saved, setSaved] = useState(false);

  const toggleFormat = (format: string) => {
    const formats = [...form.preferred_formats];
    const idx = formats.indexOf(format);
    if (idx >= 0) formats.splice(idx, 1);
    else formats.push(format);
    setForm({ ...form, preferred_formats: formats });
  };

  const handleSave = () => {
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bgBase },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: spacing.lg },
    headerTitle: { color: colors.textPrimary, fontSize: 20, fontWeight: '700' },
    avatarWrapper: { alignItems: 'center', marginTop: spacing.lg, marginBottom: spacing.xl },
    avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.accentMint },
    avatarText: { color: colors.bgBase, fontSize: 36, fontWeight: '800' },
    changePhoto: { marginTop: spacing.sm, color: colors.accentMint, fontSize: 14, fontWeight: '600' },
    sectionTitle: { color: colors.textPrimary, fontSize: 16, fontWeight: '700', paddingHorizontal: spacing.xl, marginBottom: spacing.md, marginTop: spacing.lg },
    field: { paddingHorizontal: spacing.xl, marginBottom: spacing.md },
    label: { color: colors.textSecondary, fontSize: 12, marginBottom: spacing.xs },
    input: { backgroundColor: colors.bgSurfaceAlt, color: colors.textPrimary, borderRadius: radius.md, padding: 14, borderWidth: 1, borderColor: colors.borderSubtle, fontSize: 16 },
    dropdown: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.borderSubtle, backgroundColor: colors.bgSurfaceAlt },
    chipActive: { backgroundColor: colors.accentLime + '20', borderColor: colors.accentLime },
    chipText: { color: colors.textPrimary, fontSize: 13, fontWeight: '600' },
    chipTextActive: { color: colors.accentLime },
    bioInput: { height: 100, textAlignVertical: 'top' },
    saveButton: { marginHorizontal: spacing.xl, marginTop: spacing.xl, marginBottom: spacing.xxl },
    savedBanner: { marginHorizontal: spacing.xl, marginTop: spacing.md, padding: spacing.md, backgroundColor: colors.accentMintGlow, borderRadius: radius.md, borderWidth: 1, borderColor: colors.accentMint },
    savedText: { color: colors.accentMint, fontSize: 14, fontWeight: '600', textAlign: 'center' },
  });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxl }} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ color: colors.textPrimary, fontSize: 24 }}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.avatarWrapper}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{form.full_name?.slice(0, 1) || 'A'}</Text>
          </View>
          <Text style={styles.changePhoto}>Change Photo</Text>
        </View>

        {saved && (
          <View style={styles.savedBanner}>
            <Text style={styles.savedText}>✓ Profile saved successfully</Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>Basic Info</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={form.full_name} onChangeText={(v) => setForm({ ...form, full_name: v })} placeholder="Full Name" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Username</Text>
          <TextInput style={styles.input} value={form.username} onChangeText={(v) => setForm({ ...form, username: v })} placeholder="@username" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Primary Position</Text>
          <View style={styles.dropdown}>
            {POSITIONS.map((pos) => (
              <TouchableOpacity
                key={pos}
                style={[styles.chip, form.preferred_position === pos && styles.chipActive]}
                onPress={() => setForm({ ...form, preferred_position: pos })}
              >
                <Text style={[styles.chipText, form.preferred_position === pos && styles.chipTextActive]}>{pos}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Preferred Foot</Text>
          <View style={styles.dropdown}>
            {FOOTS.map((foot) => (
              <TouchableOpacity
                key={foot}
                style={[styles.chip, form.preferred_foot === foot && styles.chipActive]}
                onPress={() => setForm({ ...form, preferred_foot: foot })}
              >
                <Text style={[styles.chipText, form.preferred_foot === foot && styles.chipTextActive]}>{foot}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Secondary Position</Text>
          <View style={styles.dropdown}>
            {POSITIONS.map((pos) => (
              <TouchableOpacity
                key={pos}
                style={[styles.chip, form.secondary_position === pos && styles.chipActive]}
                onPress={() => setForm({ ...form, secondary_position: pos })}
              >
                <Text style={[styles.chipText, form.secondary_position === pos && styles.chipTextActive]}>{pos}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Contact & Location</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput style={styles.input} value={form.phone} onChangeText={(v) => setForm({ ...form, phone: v })} placeholder="+1 (555) 123-4567" keyboardType="phone-pad" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={form.email} onChangeText={(v) => setForm({ ...form, email: v })} placeholder="email@domain.com" keyboardType="email-address" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Primary Location / Hub</Text>
          <TextInput style={styles.input} value={form.location} onChangeText={(v) => setForm({ ...form, location: v })} placeholder="San Francisco, CA" />
        </View>

        <Text style={styles.sectionTitle}>Bio</Text>
        <View style={styles.field}>
          <TextInput style={[styles.input, styles.bioInput]} value={form.bio} onChangeText={(v) => setForm({ ...form, bio: v })} placeholder="Tell us about yourself..." multiline />
        </View>

        <Text style={styles.sectionTitle}>Preferred Game Formats</Text>
        <View style={styles.field}>
          <View style={styles.dropdown}>
            {FORMATS.map((fmt) => (
              <TouchableOpacity
                key={fmt}
                style={[styles.chip, form.preferred_formats.includes(fmt) && styles.chipActive]}
                onPress={() => toggleFormat(fmt)}
              >
                <Text style={[styles.chipText, form.preferred_formats.includes(fmt) && styles.chipTextActive]}>{fmt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Button title="Save Changes" onPress={handleSave} style={{ marginHorizontal: 24, marginTop: 24, marginBottom: 32 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}