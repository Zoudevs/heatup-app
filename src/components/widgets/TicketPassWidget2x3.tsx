import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useMatchStore } from '@/src/store/matchStore';
import { useAuthStore } from '@/src/store/authStore';
import { colors, radius, spacing } from '@/src/theme/tokens';

const { width } = Dimensions.get('window');

export default function TicketPassWidget2x3() {
  const { myTicket } = useMatchStore();
  const { profile } = useAuthStore();

  const styles = StyleSheet.create({
    container: { width: (width / 3 - spacing.sm) * 2, height: width / 3 + 60, backgroundColor: colors.bgSurface, borderRadius: radius.lg, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
    ticketCard: { width: '100%', height: '65%', backgroundColor: colors.bgSurfaceAlt, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, padding: spacing.md },
    matchTitle: { color: colors.textPrimary, fontSize: 11, fontWeight: '700', textAlign: 'center', marginBottom: spacing.xs },
    dateInfo: { color: colors.textSecondary, fontSize: 9, textAlign: 'center', marginBottom: spacing.xs },
    kickoffCountdown: { backgroundColor: colors.accentLime, borderRadius: radius.pill, paddingHorizontal: spacing.xs, paddingVertical: spacing.xs, marginBottom: spacing.xs },
    kickoffText: { color: colors.bgBase, fontWeight: '700', fontSize: 9 },
    spotStatus: { color: colors.accentMint, fontSize: 9, fontWeight: '700', marginBottom: spacing.xs },
    playerInfo: { color: colors.textSecondary, fontSize: 8, textAlign: 'center', marginBottom: spacing.xs },
    bibWrapper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginVertical: spacing.xs },
    bibDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.accentMint },
    qrSection: { width: '100%', height: '30%', backgroundColor: colors.bgSurfaceAlt, borderBottomLeftRadius: radius.lg, borderBottomRightRadius: radius.lg, padding: spacing.md, alignItems: 'center' },
    qrCode: { width: 80, height: 80 },
    qrValue: { color: colors.textSecondary, fontSize: 8, textAlign: 'center', marginTop: 4 },
  });

  if (!myTicket) {
    return (
      <View style={styles.container}>
        <Text style={{ color: colors.textSecondary, fontSize: 10, textAlign: 'center' }}>No ticket</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.ticketCard}>
        <Text style={styles.matchTitle}>{myTicket.matchTitle || 'Match Ticket'}</Text>
        <Text style={styles.dateInfo}>{myTicket.date || 'Jan 10, 2025'}</Text>
      </View>
      <View style={styles.kickoffCountdown}>
        <Text style={styles.kickoffText}>{myTicket.kickoff || '01h : 42m : 15s'}</Text>
      </View>
      <Text style={styles.spotStatus}>Spot Confirmed</Text>
      <Text style={styles.playerInfo}>{myTicket.playerName || 'Alex • Forward'}</Text>
      <View style={styles.bibWrapper}>
        <View style={styles.bibDot} />
        <Text style={{ color: colors.textPrimary, fontSize: 8 }}>7</Text>
      </View>
      <View style={styles.qrSection}>
        <QRCode value="#TH-88421-X" size={80} color={colors.textPrimary} backgroundColor={colors.bgSurface} />
        <Text style={styles.qrValue}>#TH-88421-X</Text>
      </View>
    </View>
  );
}