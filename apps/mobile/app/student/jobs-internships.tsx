// Replicates app/student/jobs-internships/page.tsx from the website:
// two tabs (Jobs / Internships) over studentJobs + studentInternships.
import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/swipe-pager';
import { PageHeader } from '@/components/page-header';
import { ResourceCard } from '@/components/resource-card';
import { ScrollView, StyleSheet, View } from 'react-native';
import { studentJobs, studentInternships } from '@/data/student-data';
import { router } from 'expo-router';

const tabs: SwipeTab[] = [
  { id: 'jobs', label: 'Jobs' },
  { id: 'internships', label: 'Internships' },
];

export default function JobsInternshipsScreen() {
  const [activeTab, setActiveTab] = useState('jobs');

  return (
    <View style={styles.container}>
      <PageHeader
        title="Jobs & Internships"
        teluguTitle="ఉద్యోగాలు & ఇంటర్న్‌షిప్‌లు"
        description="Job openings and internship opportunities for students and graduates in Andhra Pradesh."
      />
      <View style={styles.body}>
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.grid}>
              {studentJobs.map((job) => (
                <ResourceCard
                  key={job.id}
                  title={job.title}
                  description={`${job.organization} · ${job.salaryRange} · ${job.type}`}
                  badge={job.category}
                  trustBadgeType={job.trustBadge}
                  meta={[{ icon: 'location', text: job.location }]}
                  actionLabel="View Details"
                  onPress={() => router.push(`/student/jobs/${job.id}` as never)}
                />
              ))}
            </View>
          </ScrollView>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.grid}>
              {studentInternships.map((intern) => (
                <ResourceCard
                  key={intern.id}
                  title={intern.title}
                  description={`${intern.company} · ${intern.stipend} · ${intern.duration}`}
                  badge={intern.category}
                  trustBadgeType={intern.trustBadge}
                  meta={[{ icon: 'location', text: intern.location }]}
                  actionLabel="View Details"
                  onPress={() => router.push(`/student/internships/${intern.id}` as never)}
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
