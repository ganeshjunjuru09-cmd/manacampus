import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { bookResources } from '@/lib/student-data';

export const metadata = { title: 'Books & PDFs' };

export default function BooksPage() {
  const items: ListingItem[] = bookResources.map((b) => ({
    id: b.id,
    title: b.title,
    description: `${b.author} · ${b.format}`,
    href: `/student/books/${b.id}`,
    badge: b.category,
    trustBadgeType: b.trustBadge,
    actionLabel: 'Download',
  }));

  return (
    <CategoryListing
      title="Books & PDFs"
      teluguTitle="పుస్తకాలు & పిడిఎఫ్"
      description="Free textbooks, study material, and PDF resources for students."
      items={items}
      searchPlaceholder="Search books..."
      filters={[
        { label: 'Intermediate', value: 'Intermediate' },
        { label: 'Languages', value: 'Languages' },
        { label: 'Competitive Exams', value: 'Competitive Exams' },
        { label: 'Secondary', value: 'Secondary' },
        { label: 'IT / Programming', value: 'IT / Programming' },
      ]}
    />
  );
}
