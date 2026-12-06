// Mirrors components/shared/item-detail.tsx from the website:
// back link, badge + trust row, title, description, meta strip, field tiles,
// checklist sections, CTA buttons.
import { Colors } from '@/colors';
import { View, Text, Pressable, Linking, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { TrustBadge, type TrustBadgeType } from '@/trust';

export interface DetailField {
  label: string;
  value: string;
}

export interface ItemDetailProps {
  backHref: string;
  backLabel: string;
  title: string;
  teluguTitle?: string;
  badge?: string;
  trustBadgeType?: TrustBadgeType;
  description?: string;
  fields?: DetailField[];
  listFields?: { label: string; items: string[] }[];
  location?: string;
  date?: string;
  phone?: string;
  officialUrl?: string;
  actionLabel?: string;
  actionHref?: string;
  children?: React.ReactNode;
}

export function ItemDetail({
  backHref,
  backLabel,
  title,
  teluguTitle,
  badge,
  trustBadgeType,
  description,
  fields,
  listFields,
  location,
  date,
  phone,
  officialUrl,
  actionLabel = 'Visit Official Page',
  actionHref,
  children,
}: ItemDetailProps) {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
      <Pressable style={styles.backLink} onPress={() => router.push(backHref as never)} hitSlop={4}>
        <Ionicons name="arrow-back" size={16} color={Colors.mutedForeground} />
        <Text style={styles.backText}>{backLabel}</Text>
      </Pressable>

      <View style={styles.card}>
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

        <Text style={styles.title}>{title}</Text>
        {teluguTitle ? <Text style={styles.telugu}>{teluguTitle}</Text> : null}

        {description ? <Text style={styles.description}>{description}</Text> : null}

        {(location || date || phone) && (
          <View style={styles.metaStrip}>
            {location ? (
              <View style={styles.metaItem}>
                <Ionicons name="location-outline" size={14} color={Colors.primary} />
                <Text style={styles.metaText}>{location}</Text>
              </View>
            ) : null}
            {date ? (
              <View style={styles.metaItem}>
                <Ionicons name="calendar-outline" size={14} color={Colors.primary} />
                <Text style={styles.metaText}>{date}</Text>
              </View>
            ) : null}
            {phone ? (
              <View style={styles.metaItem}>
                <Ionicons name="call-outline" size={14} color={Colors.primary} />
                <Text style={styles.metaText}>{phone}</Text>
              </View>
            ) : null}
          </View>
        )}

        {fields && fields.length > 0 ? (
          <View style={styles.fieldsGrid}>
            {fields.map((field) => (
              <View key={field.label} style={styles.fieldTile}>
                <Text style={styles.fieldLabel}>{field.label}</Text>
                <Text style={styles.fieldValue}>{field.value}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {listFields && listFields.length > 0 ? (
          <View style={styles.listFieldsWrap}>
            {listFields.map((list) => (
              <View key={list.label}>
                <Text style={styles.listTitle}>{list.label}</Text>
                <View style={styles.listItems}>
                  {list.items.map((item, i) => (
                    <View key={i} style={styles.listItem}>
                      <Ionicons name="checkmark-circle" size={16} color="rgba(13,78,76,0.5)" />
                      <Text style={styles.listItemText}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {children}

        {(officialUrl || actionHref) && (
          <View style={styles.ctaRow}>
            {actionHref ? (
              <Pressable
                style={({ pressed }) => [styles.primaryCta, pressed && { transform: [{ scale: 0.98 }] }]}
                onPress={() => {
                  const url = actionHref.startsWith('http') ? actionHref : `https://manacampus.org${actionHref}`;
                  Linking.openURL(url).catch(() => {});
                }}
              >
                <Text style={styles.primaryCtaText}>{actionLabel}</Text>
                <Ionicons name="open-outline" size={16} color={Colors.primaryForeground} />
              </Pressable>
            ) : null}
            {officialUrl ? (
              <Pressable
                style={({ pressed }) => [styles.secondaryCta, pressed && { transform: [{ scale: 0.98 }] }]}
                onPress={() => Linking.openURL(officialUrl).catch(() => {})}
              >
                <Text style={styles.secondaryCtaText}>Official Website</Text>
                <Ionicons name="open-outline" size={16} color={Colors.foreground} />
              </Pressable>
            ) : null}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16, paddingBottom: 32 },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  backText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.mutedForeground,
  },
  card: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 20,
    gap: 16,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: Colors.foreground,
    lineHeight: 28,
  },
  telugu: {
    marginTop: -8,
    fontSize: 14,
    color: 'rgba(13,78,76,0.6)',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.mutedForeground,
  },
  metaStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(229,229,229,0.6)',
    paddingVertical: 12,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6, marginRight: 10 },
  metaText: { fontSize: 12, color: Colors.mutedForeground },
  fieldsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  fieldTile: {
    flexGrow: 1,
    minWidth: '47%',
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.6)',
    backgroundColor: 'rgba(240,240,240,0.3)',
    borderRadius: 8,
    padding: 14,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: 'rgba(107,107,107,0.8)',
  },
  fieldValue: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.foreground,
  },
  listFieldsWrap: { gap: 20 },
  listTitle: {
    marginBottom: 10,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  listItems: { gap: 8 },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  listItemText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.mutedForeground,
  },
  ctaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  primaryCtaText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primaryForeground,
  },
  secondaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  secondaryCtaText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
});
