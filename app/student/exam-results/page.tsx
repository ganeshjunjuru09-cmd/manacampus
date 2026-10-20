import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { examResults } from '@/lib/student-data';

export const metadata = { title: 'Exam Results' };

export default function ExamResultsPage() {
  const items: ListingItem[] = examResults.map((r) => ({
    id: r.id,
    title: r.examName,
    teluguTitle: r.teluguName,
    description: `${r.board} · ${r.category}`,
    href: `/student/exam-results/${r.id}`,
    badge: r.category,
    trustBadgeType: r.trustBadge,
    meta: [{ icon: 'date', text: `Result: ${r.resultDate}` }],
    actionLabel: r.status === 'announced' ? 'Check Result' : 'Coming Soon',
  }));

  return (
    <CategoryListing
      title="Exam Results"
      teluguTitle="పరీక్షా ఫలితాలు"
      description="Check exam results from AP boards, universities, and entrance tests."
      items={items}
      searchPlaceholder="Search exam results..."
      filters={[
        { label: 'Secondary', value: 'Secondary' },
        { label: 'Intermediate', value: 'Intermediate' },
        { label: 'Entrance', value: 'Entrance' },
        { label: 'University', value: 'University' },
      ]}
    />
  );
}
