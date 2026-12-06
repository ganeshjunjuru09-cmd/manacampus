// Mirrors the website's PageHeader + SectionNav + PageSection + ResourceCard
// hub pattern (used by /students, /services, /community, /help, /legal…).
import { Colors } from '@/colors';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { PageHeader } from '@/components/page-header';
import { ResourceCard, type MetaIcon } from '@/components/resource-card';
import { InfoBanner } from '@/components/info-banner';
import { useRouter } from 'expo-router';
import type { TrustBadgeType } from '@/trust';

export interface HubItem {
  title: string;
  teluguTitle?: string;
  description: string;
  href: string;
  badge?: string;
  trustBadgeType?: TrustBadgeType;
  meta?: { icon: MetaIcon; text: string }[];
  actionLabel?: string;
}

export interface HubSection {
  title: string;
  subtitle?: string;
  items: HubItem[];
  banner?: { variant: 'info' | 'warning' | 'disclaimer'; title: string; text: string };
}

interface HubScreenProps {
  title: string;
  teluguTitle?: string;
  description?: string;
  sections: HubSection[];
}

export function HubScreen({ title, teluguTitle, description, sections }: HubScreenProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <PageHeader title={title} teluguTitle={teluguTitle} description={description} />
      <ScrollView contentContainerStyle={styles.scroll}>
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.subtitle ? <Text style={styles.sectionSubtitle}>{section.subtitle}</Text> : null}
            {section.banner ? (
              <InfoBanner variant={section.banner.variant} title={section.banner.title}>
                {section.banner.text}
              </InfoBanner>
            ) : null}
            <View style={styles.grid}>
              {section.items.map((item, i) => (
                <ResourceCard
                  key={item.title + i}
                  title={item.title}
                  teluguTitle={item.teluguTitle}
                  description={item.description}
                  badge={item.badge}
                  trustBadgeType={item.trustBadgeType}
                  meta={item.meta}
                  actionLabel={item.actionLabel}
                  onPress={() => router.push(item.href as never)}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16, paddingBottom: 32, gap: 28 },
  section: { gap: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.foreground },
  sectionSubtitle: { fontSize: 13, lineHeight: 19.5, color: Colors.mutedForeground, marginTop: -8 },
  grid: { gap: 12 },
});
