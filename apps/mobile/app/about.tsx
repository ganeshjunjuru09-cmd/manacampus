// Mirrors app/about/page.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';

const PILLARS = [
  { icon: 'business' as const, label: 'Government', desc: 'Services, schemes and official updates', href: '/government', color: '#0284C7', bg: 'rgba(14,165,233,0.1)' },
  { icon: 'school' as const, label: 'Students', desc: 'Scholarships, exams, colleges and jobs', href: '/students', color: Colors.primary, bg: 'rgba(13,78,76,0.1)' },
  { icon: 'hand-left' as const, label: 'Volunteers', desc: 'Blood, food and community drives', href: '/volunteer/opportunities', color: '#059669', bg: 'rgba(16,185,129,0.1)' },
  { icon: 'heart' as const, label: 'Health', desc: 'Medical camps and health information', href: '/health', color: '#DC2626', bg: 'rgba(244,63,94,0.1)' },
  { icon: 'scale' as const, label: 'Legal', desc: 'Know your rights in plain language', href: '/legal', color: '#D97706', bg: 'rgba(245,158,11,0.1)' },
  { icon: 'people' as const, label: 'Community', desc: 'Events, discussions and organizations', href: '/community/events', color: '#4F46E5', bg: 'rgba(99,102,241,0.1)' },
];

const STATS = [
  { value: '25+', label: 'Features' },
  { value: '3', label: 'Languages' },
  { value: '100%', label: 'Free to use' },
];

const SIGNATURES = [
  { icon: 'water' as const, label: 'Blood donation', color: '#DC2626' },
  { icon: 'restaurant' as const, label: 'Annadanam', color: '#D97706' },
  { icon: 'heart' as const, label: 'Medical camps', color: '#059669' },
  { icon: 'sparkles' as const, label: 'LokaCore AI', color: Colors.primary },
];

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={[styles.heroCircleLg, styles.heroCircle]} />
          <View style={[styles.heroCircleSm, styles.heroCircle]} />
          <View style={styles.heroIconWrap}>
            <Ionicons name="shield-checkmark" size={24} color="#FFFFFF" />
          </View>
          <Text style={styles.heroTitle}>About ManaCampus</Text>
          <Text style={styles.heroSubtitle}>
            A free civic platform connecting people with government services, student resources,
            volunteer opportunities, and trusted community information — all in one place.
          </Text>
        </View>

        <View style={styles.body}>
          {/* Stats strip */}
          <View style={styles.statsCard}>
            {STATS.map((s, i) => (
              <View key={s.label} style={[styles.statCell, i < STATS.length - 1 && styles.statDivider]}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Mission */}
          <View style={styles.card}>
            <View style={styles.cardHead}>
              <View style={styles.headIcon}>
                <Ionicons name="radio-button-on" size={16} color={Colors.primary} />
              </View>
              <Text style={styles.cardTitle}>Our mission</Text>
            </View>
            <Text style={styles.cardBody}>
              Important information is often scattered across portals, notice boards, and word of mouth.
              ManaCampus brings it together — verified, translated, and easy to find — so every student,
              volunteer, and family can get help without searching in the dark.
            </Text>
          </View>

          {/* What's inside */}
          <View style={styles.card}>
            <View style={[styles.cardHead, styles.cardHeadBorder]}>
              <View style={styles.headIcon}>
                <Ionicons name="compass" size={16} color={Colors.primary} />
              </View>
              <Text style={styles.cardTitle}>What&apos;s inside</Text>
            </View>
            <View style={styles.pillarsWrap}>
              {PILLARS.map((p, i) => (
                <Link key={p.label} href={p.href as never} asChild>
                  <Pressable
                    style={({ pressed }) => [
                      styles.pillar,
                      i % 2 === 0 && styles.pillarLeft,
                      pressed && { backgroundColor: Colors.muted },
                    ]}
                  >
                    <View style={[styles.pillarIcon, { backgroundColor: p.bg }]}>
                      <Ionicons name={p.icon} size={16} color={p.color} />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.pillarLabel}>{p.label}</Text>
                      <Text style={styles.pillarDesc}>{p.desc}</Text>
                    </View>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>

          {/* Signature services */}
          <View style={styles.card}>
            <View style={styles.cardHead}>
              <View style={[styles.headIcon, { backgroundColor: 'rgba(244,63,94,0.1)' }]}>
                <Ionicons name="water" size={16} color="#DC2626" />
              </View>
              <Text style={styles.cardTitle}>Signature services</Text>
            </View>
            <View style={styles.signatureRow}>
              {SIGNATURES.map((s) => (
                <View key={s.label} style={styles.signaturePill}>
                  <Ionicons name={s.icon} size={14} color={s.color} />
                  <Text style={styles.signatureText}>{s.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <Text style={styles.footer}>ManaCampus v1.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingBottom: 40 },
  hero: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 64,
    overflow: 'hidden',
  },
  heroCircle: { position: 'absolute', borderRadius: 999 },
  heroCircleLg: { right: -64, top: -64, width: 224, height: 224, backgroundColor: 'rgba(255,255,255,0.07)' },
  heroCircleSm: { bottom: -96, left: -48, width: 256, height: 256, backgroundColor: 'rgba(255,255,255,0.04)' },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heroTitle: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.3 },
  heroSubtitle: { fontSize: 13, lineHeight: 19.5, color: 'rgba(255,255,255,0.85)', marginTop: 8, maxWidth: 380 },
  body: { marginTop: -32, paddingHorizontal: 16, gap: 16 },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 4,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  statCell: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 16 },
  statDivider: { borderRightWidth: 1, borderRightColor: Colors.border },
  statValue: { fontSize: 20, fontWeight: '800', color: Colors.primary },
  statLabel: { fontSize: 11, fontWeight: '500', color: Colors.mutedForeground },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  cardHeadBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(229,229,229,0.6)',
    paddingBottom: 14,
    marginBottom: 0,
  },
  headIcon: { width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(13,78,76,0.1)' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: Colors.foreground },
  cardBody: { fontSize: 14, lineHeight: 22, color: Colors.mutedForeground },
  pillarsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  pillar: { width: '50%', flexDirection: 'row', gap: 12, padding: 16, alignItems: 'flex-start' },
  pillarLeft: { borderRightWidth: 1, borderRightColor: 'rgba(229,229,229,0.3)', borderBottomWidth: 1, borderBottomColor: 'rgba(229,229,229,0.3)' },
  pillarIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  pillarLabel: { fontSize: 12, fontWeight: '700', color: Colors.foreground },
  pillarDesc: { fontSize: 11, lineHeight: 15, color: Colors.mutedForeground, marginTop: 2 },
  signatureRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  signaturePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  signatureText: { fontSize: 12, fontWeight: '600', color: Colors.foreground },
  footer: { textAlign: 'center', fontSize: 12, color: 'rgba(107,107,107,0.6)', paddingBottom: 8 },
});
