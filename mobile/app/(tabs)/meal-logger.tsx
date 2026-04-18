import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { Mic, Send, ChevronRight } from 'lucide-react-native';
import { colors, theme, typography } from '../../src/theme/theme';
import { useMealParser } from '../../src/hooks/useMealParser';

export default function MealLogger() {
  const [inputText, setInputText] = useState('');
  const { parseMeal, loading, error, result } = useMealParser();

  const handleSend = async () => {
    if (!inputText.trim()) return;
    await parseMeal(inputText);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={typography.h2}>Identify your meal</Text>
        <Text style={styles.subtitle}>Type or speak what you ate.</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="e.g. 2 idlis with sambar and coconut chutney"
          placeholderTextColor={colors.textMuted}
          multiline
          value={inputText}
          onChangeText={setInputText}
        />
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.voiceButton}>
            <Mic color={colors.text} size={24} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.sendButton, !inputText.trim() && { opacity: 0.5 }]} 
            onPress={handleSend}
            disabled={loading || !inputText.trim()}
          >
            {loading ? <ActivityIndicator color="white" /> : <Send color="white" size={24} />}
          </TouchableOpacity>
        </View>
      </View>

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {result && (
        <View style={styles.resultContainer}>
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>{result.mealName}</Text>
            <View style={styles.statsRow}>
              <StatItem label="Calories" value={result.calories} unit="kcal" />
              <StatItem label="Protein" value={result.protein} unit="g" />
              <StatItem label="Carbs" value={result.carbs} unit="g" />
              <StatItem label="Fat" value={result.fat} unit="g" />
            </View>
            <View style={styles.giContainer}>
              <Text style={styles.giLabel}>Glycemic Index: </Text>
              <Text style={[styles.giValue, { color: result.glycemicIndex > 55 ? colors.warning : colors.primary }]}>
                {result.glycemicIndex}
              </Text>
            </View>
            <Text style={styles.breakdownText}>{result.breakdown}</Text>
            
            <TouchableOpacity style={styles.confirmButton}>
              <Text style={styles.confirmText}>Add to Log</Text>
              <ChevronRight color="white" size={18} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {!result && !loading && (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            AI will estimate calories, macros, and glycemic index for you.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

function StatItem({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{unit} {label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: theme.spacing.md,
  },
  header: {
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
  },
  subtitle: {
    ...typography.caption,
    marginTop: theme.spacing.xs,
  },
  inputContainer: {
    backgroundColor: colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    ...typography.body,
    color: colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: theme.spacing.md,
    gap: theme.spacing.md,
  },
  voiceButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoBox: {
    marginTop: theme.spacing.xl,
    padding: theme.spacing.md,
    backgroundColor: colors.surface + '80',
    borderRadius: theme.borderRadius.md,
  },
  infoText: {
    ...typography.caption,
    textAlign: 'center',
  },
  resultContainer: {
    marginTop: theme.spacing.xl,
  },
  resultCard: {
    backgroundColor: colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  resultTitle: {
    ...typography.h2,
    color: colors.primary,
    marginBottom: theme.spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  statItem: {
    minWidth: '45%',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    ...typography.caption,
  },
  giContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  giLabel: {
    ...typography.body,
    fontWeight: '600',
  },
  giValue: {
    ...typography.h2,
  },
  breakdownText: {
    ...typography.caption,
    fontStyle: 'italic',
    marginBottom: theme.spacing.lg,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
  },
  confirmText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  errorBox: {
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: colors.error + '20',
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.error,
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
  },
});
