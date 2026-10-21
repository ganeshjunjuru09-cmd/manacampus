'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { bookResources } from '@/lib/student-data';

export default function BookDetailPage() {
  const params = useParams<{ id: string }>();
  const book = bookResources.find((b) => b.id === params.id);
  if (!book) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/student/books"
      backLabel="Books & PDFs"
      title={book.title}
      badge={book.category}
      trustBadgeType={book.trustBadge}
      description={book.description}
      fields={[
        { label: 'Author', value: book.author },
        { label: 'Category', value: book.category },
        { label: 'Format', value: book.format },
      ]}
      officialUrl={book.downloadUrl}
      actionLabel="Download"
      actionHref={book.downloadUrl}
    />
  );
}
