import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useAuthStore } from '@/src/store/authStore';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/Button';
import { colors, radius, spacing } from '@/src/theme/tokens';

const MENU_ITEMS = [
  { label: 'Match Feed & Discovery', href: '/(tabs)/matches', badge: null },
  { label: 'My Match Tickets', href: '/tickets', badge: '3' },
  { label: 'My Teams & Squads', href: '/(tabs)/teams', badge: '2' },
  { label: 'Leagues & Standings', href: '/(tabs)/leagues', badge: null },
  { label: 'Trophy Cabinet & Rewards', href: '/rewards', badge: null },
  { label: 'Player Stats & History', href: '/stats', badge: null },
  { label: 'Notifications & Alerts', href: '/notifications', badge: null },
  { label: 'Settings & Account Privacy', href: '/settings', badge: null },
  { label: 'Help, Support & Bug Report', href: '/support/contact', badge: null },
  { label: 'Widgets', href: '/widgets', badge: null },
];

const FOOTER_LINKS = [
  { label: 'Change Password', href: '/settings/change-password' },
  { label: 'Terms & Pitch Rules', href: '/terms' },
];

export default function Menu() {
  const { profile, signOut } = useAuthStore();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bgBase },
    overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
    drawer: { flex: 1, backgroundColor: colors.bgBase, paddingTop: spacing.xl },
    handle: { width: 40, height: 4, backgroundColor: colors.borderSubtle, borderRadius: 2, alignSelf: 'center', marginBottom: spacing.lg },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, marginBottom: spacing.lg },
    closeButton: { padding: spacing.sm },
    closeText: { color: colors.textPrimary, fontSize: 24, fontWeight: '700' },
    userCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.xl, marginBottom: spacing.xl, paddingVertical: spacing.md, backgroundColor: colors.bgSurface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.borderSubtle },
    userAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.accentMint },
    userAvatarText: { color: colors.bgBase, fontSize: 20, fontWeight: '800', textAlign: 'center', lineHeight: 48 },
    userInfo: { flex: 1 },
    userName: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
    userUsername: { color: colors.textSecondary, fontSize: 13 },
    userXP: { color: colors.accentMint, fontSize: 12, fontWeight: '600', marginTop: 2 },
    divider: { height: 1, backgroundColor: colors.borderSubtle, marginHorizontal: spacing.xl, marginVertical: spacing.md },
    item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingVertical: spacing.md },
    itemText: { color: colors.textPrimary, fontSize: 16, fontWeight: '500' },
    badge: { backgroundColor: colors.accentLime, paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.pill },
    badgeText: { color: colors.bgBase, fontSize: 11, fontWeight: '700' },
    footer: { paddingHorizontal: spacing.xl, marginTop: spacing.xl },
    footerItem: { paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle },
    footerText: { color: colors.textSecondary, fontSize: 15 },
    logoutButton: { marginHorizontal: spacing.xl, marginTop: spacing.lg, marginBottom: spacing.xxl },
  });

  return (
    <View style={styles.container}>
      <View style={styles.drawer}>
        <View style={styles.handle} />
        <View style={styles.header}>
          <View style={{ width: 40 }} />
          <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.userCard}>
          <View style={styles.userAvatar}>
            <Text style={styles.userAvatarText}>{profile?.full_name?.slice(0, 1) || 'A'}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{profile?.full_name || 'User'}</Text>
            <Text style={styles.userUsername}>@{profile?.username || 'username'}</Text>
            <Text style={styles.userXP}>{profile?.xp?.toLocaleString() || '0'} XP • Level {profile?.level || 1}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <ScrollView showsVerticalScrollIndicator={false}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity key={item.label} style={styles.item} onPress={() => router.push(item.href)}>
              <Text style={styles.itemText}>{item.label}</Text>
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.divider} />

        <View style={styles.footer}>
          {FOOTER_LINKS.map((link) => (
            <TouchableOpacity key={link.label} style={styles.footerItem} onPress={() => router.push(link.href)}>
              <Text style={styles.footerText}>{link.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button title="LOG OUT" onPress={handleSignOut} variant="danger" style={{ marginHorizontal: 24, marginTop: 16, marginBottom: 32 }} />
      </View>
    </View>
  );
}