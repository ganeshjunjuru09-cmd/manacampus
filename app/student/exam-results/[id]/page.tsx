'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { examResults } from '@/lib/student-data';

export default function ExamResultDetailPage() {
  const params = useParams<{ id: string }>();
  const result = examResults.find((r) => r.id === params.id);
  if (!result) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/student/exam-results"
      backLabel="Exam Results"
      title={result.examName}
      teluguTitle={result.teluguName}
      badge={result.category}
      trustBadgeType={result.trustBadge}
      description={result.board}
      fields={[
        { label: 'Board', value: result.board },
        { label: 'Category', value: result.category },
        { label: 'Result Date', value: result.resultDate },
        { label: 'Status', value: result.status === 'announced' ? 'Announced' : 'Expected Soon' },
      ]}
      officialUrl={result.url}
      actionLabel="Check Result"
      actionHref={result.url}
    />
  );
}
