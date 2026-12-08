// Replicates app/student/cets-admissions/page.tsx from the website:
// three tabs (CETs / Counselling / Admissions) over cetExams, admissions
// and the APSCHE counselling-body card.
import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/swipe-pager';
import { PageHeader } from '@/components/page-header';
import { ResourceCard } from '@/components/resource-card';
import { ScrollView, StyleSheet, View } from 'react-native';
import { cetExams, admissions, institutions } from '@/data/student-data';
import { router } from 'expo-router';
import { Linking } from 'react-native';

const tabs: SwipeTab[] = [
  { id: 'cets', label: 'CETs' },
  { id: 'counselling', label: 'Counselling' },
  { id: 'admissions', label: 'Admissions' },
];

export default function CetsAdmissionsScreen() {
  const [activeTab, setActiveTab] = useState('cets');

  const counsellingBody = institutions.find((i) => i.id === 'inst-1');

  return (
    <View style={styles.container}>
      <PageHeader
        title="CETs, Counselling & Admissions"
        teluguTitle="సిఇటిలు, కౌన్సెలింగ్ & ప్రవేశాలు"
        description="Common entrance tests, counselling schedules, and admission notifications for Andhra Pradesh."
      />
      <View style={styles.body}>
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.grid}>
              {cetExams.map((exam) => (
                <ResourceCard
                  key={exam.id}
                  title={exam.name}
                  teluguTitle={exam.teluguName}
                  description={exam.description}
                  badge={exam.category}
                  trustBadgeType={exam.trustBadge}
                  meta={[
                    { icon: 'date', text: `Exam: ${exam.examDate}` },
                    { icon: 'date', text: `Results: ${exam.resultsDate}` },
                  ]}
                  actionLabel="View Details"
                  onPress={() => router.push(`/student/exams-cets/${exam.id}` as never)}
                />
              ))}
            </View>
          </ScrollView>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.grid}>
              {cetExams.map((exam) => (
                <ResourceCard
                  key={`coun-${exam.id}`}
                  title={`${exam.name} Counselling`}
                  description={`Conducted by ${exam.conductingBody}. Counselling begins after results on ${exam.resultsDate}.`}
                  badge={exam.category}
                  trustBadgeType={exam.trustBadge}
                  meta={[{ icon: 'date', text: `After ${exam.resultsDate}` }]}
                  actionLabel="Official Website"
                  onPress={() => Linking.openURL(exam.officialUrl)}
                />
              ))}
              {counsellingBody && (
                <ResourceCard
                  key="coun-apsche"
                  title={counsellingBody.name}
                  teluguTitle={counsellingBody.teluguName}
                  description={counsellingBody.description}
                  badge="Counselling Body"
                  trustBadgeType={counsellingBody.trustBadge}
                  meta={[{ icon: 'phone', text: counsellingBody.contact }]}
                  actionLabel="Visit Website"
                  onPress={() =>
                    counsellingBody.website
                      ? Linking.openURL(counsellingBody.website)
                      : undefined
                  }
                />
              )}
            </View>
          </ScrollView>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.grid}>
              {admissions.map((adm) => (
                <ResourceCard
                  key={adm.id}
                  title={adm.title}
                  teluguTitle={adm.teluguTitle}
                  description={adm.description}
                  badge={adm.category}
                  trustBadgeType={adm.trustBadge}
                  meta={[
                    { icon: 'location', text: adm.location },
                    { icon: 'date', text: `Deadline: ${adm.deadline}` },
                  ]}
                  actionLabel="View Details"
                  onPress={() => router.push(`/student/admissions/${adm.id}` as never)}
                />
              ))}
            </View>
          </ScrollView>
        </SwipePager>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  body: { flex: 1, padding: 16 },
  scroll: { paddingBottom: 32 },
  grid: { gap: 12 },
});
