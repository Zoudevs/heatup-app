import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors, radius, spacing } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import QRCode from 'react-native-qrcode-svg';

export default function Ticket() {
  const [countdown, setCountdown] = useState('01h : 42m : 15s');
  useEffect(() => {
    const t = setInterval(() => setCountdown('01h : 41m : 59s'), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgBase }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
      <Text style={{ color: colors.textPrimary, fontSize: 24, fontWeight: '800' }}>Digital Match Ticket</Text>
      <Card>
        <Text style={{ color: colors.accentLime, fontSize: 20, fontWeight: '800', textAlign: 'center' }}>{countdown}</Text>
      </Card>
      <Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
          <View style={{ flex: 1, minWidth: '45%' }}><Text style={{ color: colors.textMuted, fontSize: 12 }}>Pitch</Text><Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Pitch 4</Text></View>
          <View style={{ flex: 1, minWidth: '45%' }}><Text style={{ color: colors.textMuted, fontSize: 12 }}>Date</Text><Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Jan 10, 2025</Text></View>
          <View style={{ flex: 1, minWidth: '45%' }}><Text style={{ color: colors.textMuted, fontSize: 12 }}>Time</Text><Text style={{ color: colors.textPrimary, fontWeight: '700' }}>19:00</Text></View>
          <View style={{ flex: 1, minWidth: '45%' }}><Text style={{ color: colors.textMuted, fontSize: 12 }}>Weather</Text><Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Clear 18°C</Text></View>
        </View>
      </Card>
      <Card>
        <View style={{ alignItems: 'center', gap: spacing.md }}>
          <QRCode value="#TH-88421-X" size={160} color={colors.textPrimary} backgroundColor={colors.bgSurface} />
          <Text style={{ color: colors.textSecondary, fontWeight: '700' }}>#TH-88421-X</Text>
        </View>
      </Card>
      <Card>
        <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Alex • Forward</Text>
        <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Green Team • Host: Sam</Text>
      </Card>
      <Button title="Add to Wallet" onPress={() => {}} />
    </ScrollView>
  );
}
