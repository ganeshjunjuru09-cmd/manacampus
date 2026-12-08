// Mirrors app/community-guidelines/page.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DOS = [
  { icon: 'hand-left' as const, text: 'Share verified opportunities, camps, and drives that help others' },
  { icon: 'chatbubble-ellipses' as const, text: 'Be respectful in discussions — disagree with ideas, not people' },
  { icon: 'camera' as const, text: 'Post your own photos, and credit sources when sharing news' },
  { icon: 'flag' as const, text: 'Report misinformation, spam, or anything unsafe' },
];

const DONTS = [
  'No fake deadlines, fake schemes, or misleading claims',
  'No harassment, hate speech, or personal attacks',
  'No sharing of private information (yours or anyone else\u2019s)',
  'No political campaigning, ads, or paid promotions',
];

export default function CommunityGuidelinesScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Ionicons name="shield-checkmark" size={20} color={Colors.primary} />
            <Text style={styles.title}>Community guidelines</Text>
          </View>
          <Text style={styles.subtitle}>Simple rules that keep ManaCampus helpful and safe for everyone.</Text>
        </View>

        {/* Do */}
        <View style={[styles.section, { borderColor: 'rgba(16,185,129,0.3)' }]}>
          <View style={styles.doHeader}>
            <Ionicons name="checkmark" size={16} color="#047857" />
            <Text style={styles.doTitle}>Do</Text>
          </View>
          {DOS.map((d, i) => (
            <View key={d.text} style={[styles.doRow, i < DOS.length - 1 && styles.rowBorder]}>
              <View style={styles.doIcon}>
                <Ionicons name={d.icon} size={14} color="#059669" />
              </View>
              <Text style={styles.doText}>{d.text}</Text>
            </View>
          ))}
        </View>

        {/* Don't */}
        <View style={[styles.section, { borderColor: 'rgba(244,63,94,0.3)' }]}>
          <View style={styles.dontHeader}>
            <Ionicons name="close" size={16} color="#BE123C" />
            <Text style={styles.dontTitle}>Don&apos;t</Text>
          </View>
          {DONTS.map((t, i) => (
            <View key={t} style={[styles.doRow, i < DONTS.length - 1 && styles.rowBorder]}>
              <View style={styles.dontIcon}>
                <Ionicons name="close" size={14} color="#E11D48" />
              </View>
              <Text style={styles.doText}>{t}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.footerNote}>
          Breaking these rules can lead to removed posts or account suspension. Repeated serious violations are permanent.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16, paddingBottom: 40 },
  header: { paddingBottom: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.foreground },
  subtitle: { fontSize: 13, lineHeight: 19.5, color: Colors.mutedForeground, marginTop: 4 },
  section: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  doHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(16,185,129,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(229,229,229,0.6)',
  },
  dontHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(244,63,94,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(229,229,229,0.6)',
  },
  doTitle: { fontSize: 14, fontWeight: '700', color: '#047857' },
  dontTitle: { fontSize: 14, fontWeight: '700', color: '#BE123C' },
  doRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(229,229,229,0.4)' },
  doIcon: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(16,185,129,0.1)' },
  dontIcon: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(244,63,94,0.1)' },
  doText: { flex: 1, paddingTop: 4, fontSize: 14, lineHeight: 22, color: Colors.foreground },
  footerNote: { textAlign: 'center', fontSize: 12, lineHeight: 18, color: Colors.mutedForeground, paddingBottom: 8 },
});
