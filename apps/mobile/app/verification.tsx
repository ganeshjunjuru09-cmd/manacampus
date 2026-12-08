// Mirrors app/verification/page.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';

const STEPS = [
  { icon: 'document-text' as const, title: 'Source check', desc: 'Every government update, scheme, and result is traced back to an official portal or notice before it is published.' },
  { icon: 'business' as const, title: 'Organization review', desc: 'Volunteer organizations and NGOs are reviewed for registration details and community track record.' },
  { icon: 'ribbon' as const, title: 'Verified badge', desc: 'Authors and organizations that pass review get a verified tick, so you know who is behind a post.' },
  { icon: 'refresh' as const, title: 'Ongoing re-checks', desc: 'Listings are re-verified periodically. Outdated deadlines and closed opportunities are flagged or removed.' },
  { icon: 'eye' as const, title: 'Community reports', desc: 'Anyone can report a post. Reports are reviewed by moderators, and confirmed issues are corrected quickly.' },
];

export default function VerificationScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Emerald gradient hero, like the web version */}
        <View style={styles.hero}>
          <View style={styles.heroCircle} />
          <View style={styles.heroIconWrap}>
            <Ionicons name="shield-checkmark" size={24} color="#FFFFFF" />
          </View>
          <Text style={styles.heroTitle}>Verification</Text>
          <Text style={styles.heroSubtitle}>
            Trust is the core of ManaCampus. Here is how information, organizations, and authors are verified before reaching you.
          </Text>
        </View>

        <View style={styles.body}>
          <View style={styles.card}>
            {STEPS.map((s, i) => (
              <View key={s.title} style={[styles.stepRow, i < STEPS.length - 1 && styles.rowBorder]}>
                <View style={styles.stepIcon}>
                  <Ionicons name={s.icon} size={16} color={Colors.primary} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.stepTitle}>
                    <Text style={{ color: Colors.primary }}>{i + 1}. </Text>
                    {s.title}
                  </Text>
                  <Text style={styles.stepDesc}>{s.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          <Link href="/community-guidelines" asChild>
            <Pressable style={({ pressed }) => [styles.guidelinesCard, pressed && { transform: [{ scale: 0.98 }] }]}>
              <View style={[styles.stepIcon, { backgroundColor: 'rgba(245,158,11,0.1)' }]}>
                <Ionicons name="shield-checkmark" size={16} color="#D97706" />
              </View>
              <Text style={styles.guidelinesText}>Community guidelines</Text>
            </Pressable>
          </Link>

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
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 56,
    overflow: 'hidden',
  },
  heroCircle: {
    position: 'absolute',
    right: -48,
    top: -48,
    width: 176,
    height: 176,
    borderRadius: 88,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heroTitle: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.3 },
  heroSubtitle: { fontSize: 13, lineHeight: 19.5, color: 'rgba(255,255,255,0.9)', marginTop: 8, maxWidth: 380 },
  body: { marginTop: -24, paddingHorizontal: 16, gap: 16 },
  card: {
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
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(229,229,229,0.4)' },
  stepIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(13,78,76,0.1)' },
  stepTitle: { fontSize: 14, fontWeight: '700', color: Colors.foreground },
  stepDesc: { fontSize: 12, lineHeight: 18, color: Colors.mutedForeground, marginTop: 2 },
  guidelinesCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  guidelinesText: { flex: 1, fontSize: 14, fontWeight: '600', color: Colors.foreground },
  footer: { textAlign: 'center', fontSize: 12, color: Colors.mutedForeground, paddingBottom: 8 },
});
