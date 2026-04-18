import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Send } from 'lucide-react-native';
import { colors, theme, typography } from '../../src/theme/theme';

export default function CoachChat() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.chatContent}>
        <View style={styles.aiMessage}>
          <Text style={styles.aiName}>AI Coach</Text>
          <Text style={styles.messageText}>
            Hi! I'm your personal health coach. How can I help you today? You can ask me things like "plan a sugar-free week" or "why am I not losing weight?".
          </Text>
        </View>
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Ask anything..."
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity style={styles.sendButton}>
          <Send color="white" size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  chatContent: {
    padding: theme.spacing.md,
  },
  aiMessage: {
    backgroundColor: colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignSelf: 'flex-start',
    maxWidth: '85%',
    borderWidth: 1,
    borderColor: colors.border,
  },
  aiName: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    marginBottom: theme.spacing.xs,
  },
  messageText: {
    ...typography.body,
    color: colors.text,
  },
  inputArea: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: colors.background,
    borderRadius: 22,
    paddingHorizontal: theme.spacing.md,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
