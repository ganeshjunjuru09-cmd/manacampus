// Replicates app/student/online-courses/page.tsx from the website:
// two tabs (Online Courses / Certificates) over certificateCourses.
import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/swipe-pager';
import { PageHeader } from '@/components/page-header';
import { ResourceCard } from '@/components/resource-card';
import { ScrollView, StyleSheet, View } from 'react-native';
import { certificateCourses } from '@/data/student-data';
import { router } from 'expo-router';

const tabs: SwipeTab[] = [
  { id: 'online', label: 'Online Courses' },
  { id: 'certificates', label: 'Certificates' },
];

export default function OnlineCoursesScreen() {
  const [activeTab, setActiveTab] = useState('online');

  const onlineCourses = certificateCourses.filter(
    (c) => c.mode === 'online' || c.mode === 'hybrid'
  );

  return (
    <View style={styles.container}>
      <PageHeader
        title="Online Courses & Certificates"
        teluguTitle="ఆన్‌లైన్ కోర్సులు & ధృవీపత్రాలు"
        description="Free and affordable online courses with certification from APSSDC, NIELIT, PMKVY, and more."
      />
      <View style={styles.body}>
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <CourseGrid courses={onlineCourses} />
          <CourseGrid courses={certificateCourses} />
        </SwipePager>
      </View>
    </View>
  );
}

function CourseGrid({
  courses,
}: {
  courses: typeof certificateCourses;
}) {
  return (
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <View style={styles.grid}>
        {courses.map((course) => (
          <ResourceCard
            key={course.id}
            title={course.title}
            description={`${course.provider} · ${course.duration} · ${course.mode}`}
            badge={course.category}
            trustBadgeType={course.trustBadge}
            meta={[{ icon: 'date', text: course.certification }]}
            actionLabel="Enroll Now"
            onPress={() => router.push(`/student/certificate-courses/${course.id}` as never)}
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
