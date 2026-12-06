// Mirrors components/shared/resource-card.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TrustBadge, type TrustBadgeType } from '@/trust';

export type MetaIcon = 'location' | 'date' | 'phone' | 'website';

const META_ICONS: Record<MetaIcon, ComponentProps<typeof Ionicons>['name']> = {
  location: 'location-outline',
  date: 'calendar-outline',
  phone: 'call-outline',
  website: 'globe-outline',
};

interface ResourceCardProps {
  title: string;
  teluguTitle?: string;
  description: string;
  onPress: () => void;
  badge?: string;
  trustBadgeType?: TrustBadgeType;
  meta?: { icon: MetaIcon; text: string }[];
  actionLabel?: string;
}

import type { ComponentProps } from 'react';

export function ResourceCard({
  title,
  teluguTitle,
  description,
  onPress,
  badge,
  trustBadgeType,
  meta,
  actionLabel = 'View Details',
}: ResourceCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      android_ripple={{ color: 'rgba(13,78,76,0.06)' }}
    >
      {(badge || trustBadgeType) && (
        <View style={styles.badgeRow}>
          {badge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          ) : null}
          {trustBadgeType ? <TrustBadge type={trustBadgeType} size="sm" /> : null}
        </View>
      )}

      <View style={styles.titleBlock}>
        <Text style={styles.title}>{title}</Text>
        {teluguTitle ? <Text style={styles.telugu}>{teluguTitle}</Text> : null}
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {description}
      </Text>

      {meta && meta.length > 0 ? (
        <View style={styles.metaRow}>
          {meta.map((m, i) => (
            <View key={i} style={styles.metaItem}>
              <Ionicons name={META_ICONS[m.icon]} size={11} color="rgba(13,78,76,0.5)" />
              <Text style={styles.metaText} numberOfLines={1}>
                {m.text}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.actionRow}>
        <Text style={styles.actionLabel}>{actionLabel}</Text>
        <Ionicons name="arrow-forward" size={11} color={Colors.primary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  pressed: {
    transform: [{ scale: 0.99 }],
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  badge: {
    backgroundColor: Colors.muted,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.mutedForeground,
  },
  titleBlock: { gap: 3 },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    color: Colors.foreground,
  },
  telugu: {
    fontSize: 12,
    color: 'rgba(13,78,76,0.6)',
  },
  description: {
    fontSize: 12,
    lineHeight: 18,
    color: Colors.mutedForeground,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    rowGap: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginRight: 8,
  },
  metaText: {
    fontSize: 10,
    color: 'rgba(107,107,107,0.8)',
    flexShrink: 1,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 'auto',
    paddingTop: 4,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
});
