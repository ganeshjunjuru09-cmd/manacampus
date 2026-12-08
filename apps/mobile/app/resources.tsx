// Mirrors app/resources/page.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

const RESOURCES = [
  { icon: 'business' as const, label: 'Government guides', desc: 'Step-by-step help for official services', href: '/government', color: '#2563EB', bg: 'rgba(59,130,246,0.1)' },
  { icon: 'school' as const, label: 'Student resources', desc: 'Exam prep, scholarships and college info', href: '/students', color: '#0D9488', bg: 'rgba(16,185,129,0.1)' },
  { icon: 'briefcase' as const, label: 'Jobs & internships', desc: 'Openings and application guidance', href: '/student/jobs', color: '#D97706', bg: 'rgba(245,158,11,0.1)' },
  { icon: 'heart' as const, label: 'Health information', desc: 'Trusted health articles and camp schedules', href: '/health', color: '#0D9488', bg: 'rgba(20,184,166,0.1)' },
  { icon: 'scale' as const, label: 'Legal information', desc: 'Your rights explained in plain language', href: '/legal', color: '#0284C7', bg: 'rgba(14,165,233,0.1)' },
  { icon: 'newspaper' as const, label: 'Trusted updates', desc: 'Verified announcements and alerts', href: '/updates', color: '#7C3AED', bg: 'rgba(139,92,246,0.1)' },
];

export default function ResourcesScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Ionicons name="book" size={20} color={Colors.primary} />
            <Text style={styles.title}>Resources</Text>
          </View>
          <Text style={styles.subtitle}>Guides, documents, and learning material for every topic.</Text>
        </View>

        <View style={styles.card}>
          {RESOURCES.map((r, i) => (
            <Link key={r.label} href={r.href as never} asChild>
              <Pressable
                style={({ pressed }) => [styles.row, i < RESOURCES.length - 1 && styles.rowBorder, pressed && { backgroundColor: Colors.muted }]}
              >
                <View style={[styles.rowIcon, { backgroundColor: r.bg }]}>
                  <Ionicons name={r.icon} size={16} color={r.color} />
                </View>
                <View style={styles.rowBody}>
                  <Text style={styles.rowTitle}>{r.label}</Text>
                  <Text style={styles.rowDesc}>{r.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.mutedForeground} />
              </Pressable>
            </Link>
          ))}
        </View>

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
  rowDesc: { fontSize: 11, color: Colors.mutedForeground, marginTop: 1 },
  footer: { marginTop: 16, paddingBottom: 8, textAlign: 'center', fontSize: 12, color: Colors.mutedForeground },
});
