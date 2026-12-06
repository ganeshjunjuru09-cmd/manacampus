// Mirrors components/trust/trust-badge.tsx from the website.
export type TrustBadgeType =
  | 'official'
  | 'verified-org'
  | 'verified-info'
  | 'community'
  | 'needs-verification'
  | 'reported'
  | 'under-review';

import { Colors } from '@/colors';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

interface TrustBadgeConfig {
  label: string;
  teluguLabel: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  color: string;
  bg: string;
  border: string;
}

export const trustConfig: Record<TrustBadgeType, TrustBadgeConfig> = {
  official: {
    label: 'Official Source',
    teluguLabel: 'అధికారిక మూలం',
    icon: 'shield-checkmark',
    color: Colors.success,
    bg: 'rgba(58,148,100,0.1)',
    border: 'rgba(58,148,100,0.3)',
  },
  'verified-org': {
    label: 'Verified Organization',
    teluguLabel: 'ధృవీకృత సంస్థ',
    icon: 'business',
    color: Colors.primary,
    bg: 'rgba(13,78,76,0.1)',
    border: 'rgba(13,78,76,0.3)',
  },
  'verified-info': {
    label: 'Verified Information',
    teluguLabel: 'ధృవీకృత సమాచారం',
    icon: 'document-checkmark-outline',
    color: Colors.secondary,
    bg: 'rgba(37,43,49,0.1)',
    border: 'rgba(37,43,49,0.3)',
  },
  community: {
    label: 'Community Post',
    teluguLabel: 'సంఘ పోస్ట్',
    icon: 'people',
    color: Colors.accent,
    bg: 'rgba(184,134,11,0.1)',
    border: 'rgba(184,134,11,0.3)',
  },
  'needs-verification': {
    label: 'Needs Verification',
    teluguLabel: 'ధృవీకరణ అవసరం',
    icon: 'help-circle-outline',
    color: Colors.warning,
    bg: 'rgba(245,158,11,0.1)',
    border: 'rgba(245,158,11,0.3)',
  },
  reported: {
    label: 'Reported',
    teluguLabel: 'నివేదించబడింది',
    icon: 'flag',
    color: Colors.destructive,
    bg: 'rgba(220,38,38,0.1)',
    border: 'rgba(220,38,38,0.3)',
  },
  'under-review': {
    label: 'Under Review',
    teluguLabel: 'సమీక్షలో',
    icon: 'eye-outline',
    color: Colors.warning,
    bg: 'rgba(245,158,11,0.1)',
    border: 'rgba(245,158,11,0.3)',
  },
};

export function TrustBadge({ type, size = 'sm' }: { type: TrustBadgeType; size?: 'sm' | 'md' }) {
  const config = trustConfig[type];
  return (
    <View style={[styles.badge, { backgroundColor: config.bg, borderColor: config.border }, size === 'md' && styles.md]}>
      <Ionicons name={config.icon} size={size === 'sm' ? 11 : 13} color={config.color} />
      <Text style={[styles.label, { color: config.color }, size === 'md' && styles.labelMd]} numberOfLines={1}>
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  md: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
  },
  labelMd: {
    fontSize: 12,
  },
});
