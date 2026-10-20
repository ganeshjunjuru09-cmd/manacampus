import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { bookResources } from '@/lib/student-data';

export const metadata = { title: 'Book / Resource Details' };

export function generateStaticParams() {
  return bookResources.map((b) => ({ id: b.id }));
}

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const book = bookResources.find((b) => b.id === params.id);
  if (!book) notFound();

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
