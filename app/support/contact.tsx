import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Platform, KeyboardAvoidingView, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { useAuthStore } from '@/src/store/authStore';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/Button';
import { colors, radius, spacing } from '@/src/theme/tokens';

export default function ContactSupport() {
  const { profile } = useAuthStore();
  const router = useRouter();

  const [topic, setTopic] = useState('app_issue');
  const [matchId, setMatchId] = useState('');
  const [teamName, setTeamName] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [hasScreenshot, setHasScreenshot] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);

  const TOPICS = [
    { value: 'report_bug', label: 'Report a Bug / App Issue' },
    { value: 'payment_issue', label: 'Payment / Booking' },
    { value: 'feature_request', label: 'Feature Request' },
    { value: 'account_help', label: 'Account Help' },
  ];

  const handleSubmit = async () => {
    if (!issueDescription.trim()) {
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSuccess(true);
        setTimeout(() => router.back(), 2000);
      }, 2000);
    }, 1500);
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bgBase },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: spacing.lg },
    headerTitle: { color: colors.textPrimary, fontSize: 20, fontWeight: '700' },
    closeButton: { padding: spacing.sm },
    closeText: { color: colors.textPrimary, fontSize: 24, fontWeight: '700' },
    subtitle: { color: colors.textSecondary, fontSize: 14, paddingHorizontal: spacing.xl, marginBottom: spacing.xl },
    topicWrapper: { paddingHorizontal: spacing.xl, marginBottom: spacing.md },
    topicItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle, marginBottom: 8 },
    topicLabel: { color: colors.textPrimary, fontSize: 14, flex: 1, marginRight: spacing.sm },
    topicArrow: { color: colors.textMuted, fontSize: 16 },
    textField: { paddingHorizontal: spacing.xl, paddingBottom: spacing.md, marginBottom: spacing.md, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle, color: colors.textPrimary },
    matchIdRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
    description: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, marginBottom: spacing.md, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle, color: colors.textPrimary, minHeight: 120 },
    screenshot: { paddingHorizontal: spacing.xl, paddingBottom: spacing.md, marginBottom: spacing.md, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle, alignItems: 'center', height: 120 },
    screenshotText: { color: colors.textSecondary, fontSize: 14, marginTop: 4, textAlign: 'center' },
    submitButton: { marginHorizontal: spacing.xl, marginBottom: spacing.xxl },
    successBanner: { paddingHorizontal: spacing.xl, padding: spacing.md, marginTop: spacing.md, backgroundColor: colors.accentMintGlow, borderRadius: radius.md, borderWidth: 1, borderColor: colors.accentMint, alignItems: 'center' },
    successText: { color: colors.accentMint, fontSize: 14, fontWeight: '600' },
    supportInfo: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
    infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle },
    infoLabel: { color: colors.textSecondary, fontSize: 14 },
    infoValue: { color: colors.textPrimary, fontSize: 14 },
    chatHours: { marginTop: spacing.xl, color: colors.textMuted, fontSize: 14, textAlign: 'center' },
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxl }} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Contact Support</Text>
          <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>Let us know how we can help you.</Text>

        <View style={styles.topicWrapper}>
          <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: spacing.sm }}>Topic / Inquiry Type</Text>
          {TOPICS.map((item) => (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.topicItem,
                topic === item.value && { borderColor: colors.accentLime, borderWidth: 2 },
              ]}
              onPress={() => setTopic(item.value)}
            >
              <Text style={{ color: topic === item.value ? colors.accentMint : colors.textPrimary, fontSize: 14 }}>{item.label}</Text>
              <Text style={styles.topicArrow}>{topic === item.value ? '▸' : ''}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.textField}>Report an Issue</Text>
        <TextInput style={styles.description} placeholder="Describe the issue... What happened, when, and on which device?" value={issueDescription} onChangeText={setIssueDescription} multiline />
        <Text style={{ color: colors.textMuted, fontSize: 12, marginBottom: 8 }}>Include: Match ID, Team Name, or Screenshot if available</Text>

        {matchId || teamName && (
          <View style={styles.matchIdRow}>
            <View style={{ flex: 1, paddingVertical: 10, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle }}>
              <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Match ID</Text>
              <TextInput style={{ flex: 1 }} value={matchId} onChangeText={setMatchId} placeholder="e.g. MATCH-12345" />
            </View>
            <View style={{ flex: 1, paddingVertical: 10, backgroundColor: colors.bgSurfaceAlt, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle }}>
              <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Team Name</Text>
              <TextInput style={{ flex: 1 }} value={teamName} onChangeText={setTeamName} placeholder="e.g. FC Strikers" />
            </View>
          </View>
        )}

        <View style={styles.screenshot}>
          <Text style={styles.screenshotText}>Screenshot</Text>
          <TouchableOpacity style={{ padding: spacing.xl, borderRadius: radius.md, backgroundColor: colors.bgBase, alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm }}>
            {hasScreenshot ? <Image source={{ uri: 'https://via.placeholder.com/200x200' }} style={{ width: 200, height: 200 }} /> : <Text style={{ color: colors.textMuted }}>Add Screenshot</Text>}
          </TouchableOpacity>
        </View>

        <Button title="Submit Support Ticket ->" onPress={handleSubmit} disabled={isSubmitting} style={{ marginHorizontal: 24, marginBottom: 32 }} />

        {submitted && (
          <View style={styles.successBanner}>
            <Text style={styles.successText}>Ticket submitted successfully!</Text>
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 4 }}>We'll get back to you within 48 hours</Text>
          </View>
        )}

        <View style={styles.supportInfo}>
          <Text style={styles.infoLabel}>Need Immediate Help?</Text>
          <Text style={styles.chatHours}>Live Chat: Weekdays 9AM - 6PM EST</Text>
          <Text style={{ color: 'mailto:support@teammates.app' }}>{'support@teammates.app'}</Text>
        </View>
      </ScrollView>
    </View>
  );
}