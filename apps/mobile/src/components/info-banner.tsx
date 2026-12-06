// Mirrors components/shared/info-banner.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const VARIANTS = {
  info: {
    icon: 'information-circle' as const,
    borderColor: 'rgba(13,78,76,0.15)',
    bg: 'rgba(13,78,76,0.04)',
    iconColor: Colors.primary,
    titleColor: Colors.primary,
  },
  warning: {
    icon: 'warning' as const,
    borderColor: 'rgba(245,158,11,0.2)',
    bg: 'rgba(245,158,11,0.05)',
    iconColor: '#D97706',
    titleColor: '#B45309',
  },
  disclaimer: {
    icon: 'alert-circle' as const,
    borderColor: Colors.border,
    bg: 'rgba(240,240,240,0.3)',
    iconColor: Colors.mutedForeground,
    titleColor: Colors.foreground,
  },
};

export function InfoBanner({
  variant = 'info',
  title,
  children,
  style,
}: {
  variant?: keyof typeof VARIANTS;
  title?: string;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const c = VARIANTS[variant];
  return (
    <View style={[styles.wrap, { backgroundColor: c.bg, borderColor: c.borderColor }, style]}>
      <View style={[styles.iconWrap, { backgroundColor: 'rgba(31,31,31,0.03)' }]}>
        <Ionicons name={c.icon} size={16} color={c.iconColor} />
      </View>
      <View style={styles.body}>
        {title ? <Text style={[styles.title, { color: c.titleColor }]}>{title}</Text> : null}
        <Text style={styles.text}>{children}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'flex-start',
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  body: { flex: 1 },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  text: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 18,
    color: Colors.mutedForeground,
  },
});
