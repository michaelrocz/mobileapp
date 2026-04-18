import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Settings, CreditCard, Users, Share2, LogOut } from 'lucide-react-native';
import { colors, theme, typography } from '../../src/theme/theme';

export default function Profile() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={typography.h2}>John Doe</Text>
        <Text style={typography.caption}>Free Tier</Text>
        
        <TouchableOpacity style={styles.upgradeButton}>
          <Text style={styles.upgradeText}>Upgrade to Pro</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <MenuItem icon={<Settings color={colors.textMuted} size={20} />} title="Preferences" />
        <MenuItem icon={<CreditCard color={colors.textMuted} size={20} />} title="Subscription" />
        <MenuItem icon={<Users color={colors.textMuted} size={20} />} title="Family Plan" />
        <MenuItem icon={<Share2 color={colors.textMuted} size={20} />} title="Share Progress" />
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <LogOut color={colors.error} size={20} />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function MenuItem({ icon, title }: { icon: any; title: string }) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      {icon}
      <Text style={styles.menuItemText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  profileHeader: {
    alignItems: 'center',
    padding: theme.spacing.xxl,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  avatarText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '700',
  },
  upgradeButton: {
    marginTop: theme.spacing.lg,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  upgradeText: {
    color: 'white',
    fontWeight: '700',
  },
  section: {
    marginTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: theme.spacing.md,
  },
  menuItemText: {
    ...typography.body,
    color: colors.text,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    marginTop: theme.spacing.xl,
    gap: theme.spacing.sm,
  },
  logoutText: {
    ...typography.body,
    color: colors.error,
    fontWeight: '600',
  },
});
