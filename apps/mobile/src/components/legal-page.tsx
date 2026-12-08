// Shared section renderer for the Terms and Privacy screens — mirrors the
// website's PageHeader + icon/heading/body legal layout.
import { Colors } from '@/colors';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons, type IoniconName } from './legal-icons';
import { Link } from 'expo-router';
import type { ReactNode } from 'react';

export interface LegalSection {
  icon: IoniconName;
  title: string;
  /** Paragraphs; strings render as <p>, arrays render as bullet lists. */
  body: ReactNode;
}

function renderBody(body: ReactNode, key: number) {
  if (typeof body === 'string') {
    return (
      <Text key={key} style={styles.bodyText}>
        {body}
      </Text>
    );
  }
  if (Array.isArray(body)) {
    return (
      <View key={key} style={styles.listWrap}>
        {body.map((item, i) => (
          <View key={i} style={styles.listItem}>
            <View style={styles.bullet} />
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}
      </View>
    );
  }
  return body;
}

export function LegalPage({
  title,
  teluguTitle,
  description,
  lastUpdated,
  sections,
}: {
  title: string;
  teluguTitle: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <PageHead title={title} teluguTitle={teluguTitle} description={description} />
        <Text style={styles.updated}>
          <Text style={{ color: Colors.foreground, fontWeight: '700' }}>Last Updated: </Text>
          {lastUpdated}
        </Text>
        <View style={styles.sections}>
          {sections.map((s, i) => (
            <View key={s.title} style={[styles.section, i < sections.length - 1 && styles.sectionGap]}>
              <View style={styles.sectionHead}>
                <View style={styles.sectionIcon}>
                  <Ionicons name={s.icon} size={16} color={Colors.primary} />
                </View>
                <Text style={styles.sectionTitle}>{s.title}</Text>
              </View>
              <View style={styles.sectionBody}>{renderBody(s.body, i)}</View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function PageHead({ title, teluguTitle, description }: { title: string; teluguTitle: string; description: string }) {
  return (
    <View style={styles.head}>
      <Text style={styles.headTitle}>{title}</Text>
      <Text style={styles.headTelugu}>{teluguTitle}</Text>
      <Text style={styles.headDesc}>{description}</Text>
    </View>
  );
}

// Link text used inside legal bodies (Contact & Support links).
export function ContactLink() {
  return (
    <Link href="/contact" asChild>
      <Pressable>
        <Text style={{ color: Colors.primary, fontWeight: '600' }}>Contact &amp; Support page</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16, paddingBottom: 40 },
  head: { gap: 4, marginBottom: 24 },
  headTitle: { fontSize: 22, fontWeight: '700', color: Colors.foreground, letterSpacing: -0.3 },
  headTelugu: { fontSize: 16, color: Colors.primary },
  headDesc: { fontSize: 13, lineHeight: 19.5, color: Colors.mutedForeground, marginTop: 4 },
  updated: { fontSize: 13, color: Colors.mutedForeground, marginBottom: 24 },
  sections: { gap: 32 },
  sectionGap: { marginBottom: 32 },
  section: { gap: 12 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  sectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(13,78,76,0.1)',
  },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: Colors.foreground, flex: 1, letterSpacing: -0.2 },
  sectionBody: { paddingLeft: 44, gap: 12 },
  bodyText: { fontSize: 14, lineHeight: 22, color: Colors.mutedForeground },
  listWrap: { gap: 6 },
  listItem: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  bullet: { width: 5, height: 5, borderRadius: 3, backgroundColor: Colors.mutedForeground, marginTop: 9 },
  listText: { flex: 1, fontSize: 14, lineHeight: 22, color: Colors.mutedForeground },
});
