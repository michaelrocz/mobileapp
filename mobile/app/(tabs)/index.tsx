import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, theme, typography } from '../../src/theme/theme';

export default function Dashboard() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={typography.h1}>Good Morning!</Text>
        <Text style={typography.caption}>Here is your plan for today.</Text>
      </View>

      <View style={styles.card}>
        <Text style={typography.h2}>Daily Movement</Text>
        <Text style={styles.cardBody}>15 min brisk walk after breakfast</Text>
      </View>

      <View style={styles.card}>
        <Text style={typography.h2}>Habit Streaks</Text>
        <View style={styles.habitRow}>
          <View style={styles.habitCircle}><Text style={styles.habitText}>💧</Text></View>
          <View style={styles.habitCircle}><Text style={styles.habitText}>🚶</Text></View>
          <View style={styles.habitCircle}><Text style={[styles.habitText, { opacity: 0.3 }]}>💊</Text></View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: theme.spacing.md,
  },
  header: {
    marginBottom: theme.spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardBody: {
    ...typography.body,
    marginTop: theme.spacing.sm,
    color: colors.textMuted,
  },
  habitRow: {
    flexDirection: 'row',
    marginTop: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  habitCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  habitText: {
    fontSize: 24,
  },
});
