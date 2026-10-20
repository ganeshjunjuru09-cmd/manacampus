import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { cetExams } from '@/lib/student-data';

export const metadata = { title: 'Exams & CETs' };

export default function ExamsCETsPage() {
  const items: ListingItem[] = cetExams.map((c) => ({
    id: c.id,
    title: c.name,
    teluguTitle: c.teluguName,
    description: c.fullName,
    href: `/student/exams-cets/${c.id}`,
    badge: c.category,
    trustBadgeType: c.trustBadge,
    meta: [{ icon: 'date', text: `Exam: ${c.examDate}` }],
    actionLabel: 'View Details',
  }));

  return (
    <CategoryListing
      title="Exams & CETs"
      teluguTitle="పరీక్షలు & సిఈటి"
      description="All Andhra Pradesh Common Entrance Tests — schedules, application dates, and official links."
      items={items}
      searchPlaceholder="Search CETs..."
    />
  );
}
