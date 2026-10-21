'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { certificateCourses } from '@/lib/student-data';

export default function CourseDetailPage() {
  const params = useParams<{ id: string }>();
  const course = certificateCourses.find((c) => c.id === params.id);
  if (!course) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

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
