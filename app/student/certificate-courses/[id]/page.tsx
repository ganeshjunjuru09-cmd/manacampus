import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { certificateCourses } from '@/lib/student-data';

export const metadata = { title: 'Course Details' };

export function generateStaticParams() {
  return certificateCourses.map((c) => ({ id: c.id }));
}

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = certificateCourses.find((c) => c.id === params.id);
  if (!course) notFound();

  return (
    <ItemDetail
      backHref="/student/certificate-courses"
      backLabel="Certificate Courses"
      title={course.title}
      badge={course.category}
      trustBadgeType={course.trustBadge}
      description={course.description}
      fields={[
        { label: 'Provider', value: course.provider },
        { label: 'Category', value: course.category },
        { label: 'Duration', value: course.duration },
        { label: 'Mode', value: course.mode },
        { label: 'Certification', value: course.certification },
      ]}
      officialUrl={course.officialUrl}
      actionLabel="Enroll Now"
      actionHref={course.officialUrl}
    />
  );
}
