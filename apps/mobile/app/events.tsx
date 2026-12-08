// Mirrors app/events/page.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

const EVENTS = [
  { icon: 'heart' as const, label: 'Free Medical Camp', when: 'September 28 · Gajuwaka, Visakhapatnam', href: '/services/medical-camps', color: '#0891B2', bg: 'rgba(20,184,166,0.1)' },
  { icon: 'water' as const, label: 'Blood Donation Camp', when: 'October 10 · ARM Hospital, Visakhapatnam', href: '/services/blood-donation', color: '#DC2626', bg: 'rgba(244,63,94,0.1)' },
  { icon: 'waves' as const, label: 'Beach Cleanup Drive', when: 'October 5 · Rushikonda Beach', href: '/community/events', color: '#0284C7', bg: 'rgba(14,165,233,0.1)' },
  { icon: 'restaurant' as const, label: 'Annadanam Food Drive', when: 'Every Sunday · Old Town Community Hall', href: '/services/annadanam', color: '#D97706', bg: 'rgba(245,158,11,0.1)' },
  { icon: 'paw' as const, label: 'Animal Feeding & Adoption Day', when: 'October 12 · City Shelter Center', href: '/services/animal-welfare', color: '#7C3AED', bg: 'rgba(139,92,246,0.1)' },
];

export default function EventsScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Ionicons name="calendar" size={20} color={Colors.primary} />
            <Text style={styles.title}>Community events</Text>
          </View>
          <Text style={styles.subtitle}>Upcoming camps, drives, and volunteer activities near you.</Text>
        </View>

        <View style={styles.card}>
          {EVENTS.map((e, i) => (
            <Link key={e.label} href={e.href as never} asChild>
              <Pressable
                style={({ pressed }) => [styles.row, i < EVENTS.length - 1 && styles.rowBorder, pressed && { backgroundColor: Colors.muted }]}
              >
                <View style={[styles.rowIcon, { backgroundColor: e.bg }]}>
                  <Ionicons name={e.icon} size={16} color={e.color} />
                </View>
                <View style={styles.rowBody}>
                  <Text style={styles.rowTitle}>{e.label}</Text>
                  <Text style={styles.rowWhen}>{e.when}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.mutedForeground} />
              </Pressable>
            </Link>
          ))}
        </View>

        <Link href="/community/events" asChild>
          <Pressable style={({ pressed }) => [styles.cta, pressed && { transform: [{ scale: 0.98 }] }]}>
            <Ionicons name="people" size={16} color={Colors.primaryForeground} />
            <Text style={styles.ctaText}>See all community events</Text>
          </Pressable>
        </Link>

        <Text style={styles.footer}>ManaCampus v1.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F5' },
  scroll: { paddingBottom: 40 },
  header: { backgroundColor: Colors.background, paddingHorizontal: 16, paddingBottom: 12, paddingTop: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.foreground },
  subtitle: { fontSize: 13, lineHeight: 19.5, color: Colors.mutedForeground, marginTop: 4 },
  card: {
    marginHorizontal: 16,
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(229,229,229,0.4)' },
  rowIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowBody: { flex: 1, minWidth: 0 },
  rowTitle: { fontSize: 14, fontWeight: '700', color: Colors.foreground },
  rowWhen: { fontSize: 11, color: Colors.mutedForeground, marginTop: 1 },
  cta: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: { fontSize: 14, fontWeight: '700', color: Colors.primaryForeground },
  footer: { marginTop: 16, paddingBottom: 8, textAlign: 'center', fontSize: 12, color: Colors.mutedForeground },
});
