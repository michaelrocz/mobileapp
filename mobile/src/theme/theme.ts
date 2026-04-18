export const colors = {
  primary: '#10B981', // Emerald
  secondary: '#064E3B', // Dark Emerald
  background: '#0F172A', // Slate 900
  surface: '#1E293B', // Slate 800
  text: '#F8FAFC', // Slate 50
  textMuted: '#94A3B8', // Slate 400
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  border: '#334155', // Slate 700
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: colors.text,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    color: colors.text,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    color: colors.text,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    color: colors.textMuted,
  },
};

export const theme = {
  colors,
  spacing,
  typography,
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 20,
    full: 9999,
  },
};
