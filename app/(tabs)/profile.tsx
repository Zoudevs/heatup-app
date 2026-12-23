import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useAuthStore } from '@/src/store/authStore';
import { useRewardsStore } from '@/src/store/rewardsStore';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/Button';
import { colors, radius, spacing } from '@/src/theme/tokens';

export default function Profile() {
  const { profile, updateProfile } = useAuthStore();
  const { trophies, xp, level } = useRewardsStore();
  const router = useRouter();

  if (!profile) return <View style={{ flex: 1, backgroundColor: colors.bgBase }} />;

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bgBase },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: spacing.lg },
    headerTitle: { color: colors.textPrimary, fontSize: 20, fontWeight: '700' },
    headerIcon: { padding: 8 },
    avatarWrapper: { alignItems: 'center', marginTop: spacing.lg, marginBottom: spacing.md },
    avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.accentMint },
    avatarText: { color: colors.bgBase, fontSize: 36, fontWeight: '800' },
    levelRing: { position: 'absolute', bottom: 0, right: 12, width: 28, height: 28, borderRadius: 14, backgroundColor: colors.gold, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.bgBase },
    levelText: { color: colors.bgBase, fontSize: 12, fontWeight: '800' },
    name: { color: colors.textPrimary, fontSize: 24, fontWeight: '800', textAlign: 'center', marginTop: spacing.md },
    username: { color: colors.textSecondary, fontSize: 16, textAlign: 'center', marginTop: 2 },
    badge: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: spacing.sm },
    badgeText: { color: colors.gold, fontSize: 12, fontWeight: '700' },
    position: { color: colors.textMuted, fontSize: 14, textAlign: 'center', marginTop: 2 },
    xpContainer: { marginTop: spacing.xl, paddingHorizontal: spacing.xl },
    xpLabel: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
    xpText: { color: colors.textSecondary, fontSize: 12 },
    xpProgress: { height: 8, backgroundColor: colors.bgSurfaceAlt, borderRadius: 4, overflow: 'hidden' },
    xpFill: { height: '100%', backgroundColor: colors.accentLime, borderRadius: 4 },
    actions: { flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.xl, marginTop: spacing.xl },
    statsStrip: { flexDirection: 'row', justifyContent: 'space-around', marginTop: spacing.xl, paddingVertical: spacing.lg, backgroundColor: colors.bgSurface, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.borderSubtle },
    statItem: { alignItems: 'center' },
    statValue: { color: colors.textPrimary, fontSize: 24, fontWeight: '800' },
    statLabel: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    fairPlayBanner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', margin: spacing.xl, padding: spacing.lg, backgroundColor: colors.bgEmeraldTint, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.accentMintGlow },
    fairPlayText: { color: colors.accentMint, fontSize: 16, fontWeight: '700' },
    fairPlaySub: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    sectionTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '700', paddingHorizontal: spacing.xl, marginBottom: spacing.md },
    trophyRow: { flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.xl, marginBottom: spacing.lg },
    trophyItem: { flex: 1, backgroundColor: colors.bgSurface, borderRadius: radius.lg, padding: spacing.lg, alignItems: 'center', borderWidth: 1, borderColor: colors.borderSubtle },
    trophyIcon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.gold + '20', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
    trophyName: { color: colors.textPrimary, fontSize: 13, fontWeight: '600', textAlign: 'center' },
    trophyStatus: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
    viewAll: { alignItems: 'flex-end', paddingHorizontal: spacing.xl, marginBottom: spacing.lg },
    viewAllText: { color: colors.accentMint, fontSize: 14, fontWeight: '600' },
    infoSection: { paddingHorizontal: spacing.xl, marginBottom: spacing.xxl },
    infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle },
    infoLabel: { color: colors.textSecondary, fontSize: 14 },
    infoValue: { color: colors.textPrimary, fontSize: 14, fontWeight: '600' },
    bioText: { color: colors.textPrimary, fontSize: 14, marginTop: spacing.md, lineHeight: 22 },
  });

  const xpPercent = (xp / 3000) * 100;
  const topTrophies = trophies.filter(t => t.status === 'Unlocked').slice(0, 3);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <TouchableOpacity onPress={() => router.push('/menu')}>
            <Text style={{ color: colors.textPrimary, fontSize: 24 }}>≡</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/profile/edit')}>
            <Text style={{ color: colors.accentMint, fontSize: 16, fontWeight: '600' }}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.avatarWrapper}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{profile.full_name?.slice(0, 1) || 'A'}</Text>
        </View>
        <View style={styles.levelRing}>
          <Text style={styles.levelText}>{level}</Text>
        </View>
      </View>

      <Text style={styles.name}>{profile.full_name}</Text>
      <Text style={styles.username}>@{profile.username}</Text>

      <View style={styles.badge}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.gold }} />
        <Text style={styles.badgeText}>Level {level} PRO</Text>
      </View>
      <Text style={styles.position}>{profile.preferred_position} • {profile.location}</Text>

      <View style={styles.xpContainer}>
        <View style={styles.xpLabel}>
          <Text style={styles.xpText}>XP Progress</Text>
          <Text style={styles.xpText}>{xp.toLocaleString()} / 3,000 XP</Text>
        </View>
        <View style={styles.xpProgress}>
          <View style={[styles.xpFill, { width: `${Math.min(xpPercent, 100)}%` }]} />
        </View>
        <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 4 }}>+550 XP to next level</Text>
      </View>

      <View style={styles.actions}>
        <Button title="Edit Profile" onPress={() => router.push('/profile/edit')} variant="secondary" />
        <Button title="Share Profile" onPress={() => {}} />
      </View>

      <View style={styles.statsStrip}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{profile.matches_played}</Text>
          <Text style={styles.statLabel}>Matches</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{profile.goals}</Text>
          <Text style={styles.statLabel}>Goals</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{profile.assists}</Text>
          <Text style={styles.statLabel}>Assists</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{profile.mvps}</Text>
          <Text style={styles.statLabel}>MVPs</Text>
        </View>
      </View>

      <View style={styles.fairPlayBanner}>
        <View>
          <Text style={styles.fairPlayText}>Fair Play: {profile.fair_play_rating} ★</Text>
          <Text style={styles.fairPlaySub}>Elite Teammate</Text>
        </View>
        <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.accentMint, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.bgBase, fontSize: 20 }}>★</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Trophy Cabinet</Text>
      <View style={styles.trophyRow}>
        {topTrophies.map((trophy) => (
          <View key={trophy.id} style={styles.trophyItem}>
            <View style={styles.trophyIcon}>
              <Text style={{ color: colors.gold, fontSize: 24 }}>🏆</Text>
            </View>
            <Text style={styles.trophyName}>{trophy.name}</Text>
            <Text style={styles.trophyStatus}>Unlocked</Text>
          </View>
        ))}
        {topTrophies.length < 3 && Array.from({ length: 3 - topTrophies.length }).map((_, i) => (
          <View key={`empty-${i}`} style={styles.trophyItem}>
            <View style={styles.trophyIcon}>
              <Text style={{ color: colors.textMuted, fontSize: 24 }}>🏆</Text>
            </View>
            <Text style={styles.trophyName}>Locked</Text>
            <Text style={styles.trophyStatus}>In Progress</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity style={styles.viewAll} onPress={() => router.push('/rewards')}>
        <Text style={styles.viewAllText}>View All →</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Preferences & Bio</Text>
      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Preferred Format</Text>
          <Text style={styles.infoValue}>{profile.preferred_formats?.join(', ') || '—'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Preferred Foot</Text>
          <Text style={styles.infoValue}>{profile.preferred_foot || '—'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Secondary Position</Text>
          <Text style={styles.infoValue}>{profile.secondary_position || '—'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Phone</Text>
          <Text style={styles.infoValue}>{profile.phone || '—'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{profile.email || '—'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Location</Text>
          <Text style={styles.infoValue}>{profile.location || '—'}</Text>
        </View>
        {profile.bio && (
          <View style={{ paddingTop: spacing.md }}>
            <Text style={styles.infoLabel}>Bio</Text>
            <Text style={styles.bioText}>{profile.bio}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}