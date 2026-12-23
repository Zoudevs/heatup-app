import React from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { useMatchStore } from '@/src/store/matchStore';
import { useLeaguesStore } from '@/src/store/leaguesStore';
import { useAuthStore } from '@/src/store/authStore';
import NextMatchWidget2x1 from '@/src/components/widgets/NextMatchWidget2x1';
import TicketPassWidget2x3 from '@/src/components/widgets/TicketPassWidget2x3';
import StandingsWidget4x2 from '@/src/components/widgets/StandingsWidget4x2';
import { colors, spacing } from '@/src/theme/tokens';

const { width } = Dimensions.get('window');

export default function Widgets() {
  const { upcomingMatch, myTicket } = useMatchStore();
  const { selectedLeague } = useLeaguesStore();
  const { profile } = useAuthStore();

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bgBase, padding: spacing.xl },
    header: { color: colors.textPrimary, fontSize: 20, fontWeight: '700', marginBottom: spacing.xl },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    widget: {
      width: width / 2 - spacing.md,
      // height will be intrinsic based on components
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>Widgets</Text>

      {/* Next Match 2x1 Widget */}
      <View style={styles.widget}>
        <NextMatchWidget2x1 />
      </View>

      {/* Ticket Pass 2x3 Widget */}
      <View style={styles.widget}>
        <TicketPassWidget2x3 />
      </View>

      {/* Standings 4x2 Widget */}
      <View style={styles.widget}>
        <StandingsWidget4x2 />
      </View>
    </ScrollView>
  );
}