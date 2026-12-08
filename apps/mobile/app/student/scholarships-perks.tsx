// Replicates app/student/scholarships-perks/page.tsx from the website:
// governmentSchemes split into Scholarships / Perks by title.
import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/swipe-pager';
import { PageHeader } from '@/components/page-header';
import { ResourceCard } from '@/components/resource-card';
import { ScrollView, StyleSheet, View } from 'react-native';
import { governmentSchemes } from '@/data/student-data';
import { router } from 'expo-router';

const tabs: SwipeTab[] = [
  { id: 'scholarships', label: 'Scholarships' },
  { id: 'perks', label: 'Perks' },
];

export default function ScholarshipsPerksScreen() {
  const [activeTab, setActiveTab] = useState('scholarships');

  const scholarships = governmentSchemes.filter((s) =>
    s.title.toLowerCase().includes('scholarship')
  );
  const perks = governmentSchemes.filter(
    (s) => !s.title.toLowerCase().includes('scholarship')
  );

  return (
    <View style={styles.container}>
      <PageHeader
        title="Scholarships & Perks"
        teluguTitle="వృత్తులు & ప్రయోజనాలు"
        description="Government scholarships, financial aid, and student benefit schemes in Andhra Pradesh."
      />
      <View style={styles.body}>
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <SchemeList
            schemes={scholarships}
            actionLabel="Check Eligibility"
          />
          <SchemeList schemes={perks} actionLabel="View Benefits" />
        </SwipePager>
      </View>
    </View>
  );
}

function SchemeList({
  schemes,
  actionLabel,
}: {
  schemes: typeof governmentSchemes;
  actionLabel: string;
}) {
  return (
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <View style={styles.grid}>
        {schemes.map((scheme) => (
          <ResourceCard
            key={scheme.id}
            title={scheme.title}
            teluguTitle={scheme.teluguTitle}
            description={scheme.description}
            badge={scheme.category}
            trustBadgeType={scheme.trustBadge}
            meta={[{ icon: 'website', text: scheme.department }]}
            actionLabel={actionLabel}
            onPress={() => router.push(`/student/government-schemes/${scheme.id}` as never)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  body: { flex: 1, padding: 16 },
  scroll: { paddingBottom: 32 },
  grid: { gap: 12 },
});
