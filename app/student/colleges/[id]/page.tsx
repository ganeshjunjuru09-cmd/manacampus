'use client';
import { useParams } from 'next/navigation';
import { institutionProfiles } from '@/lib/education-data';
import { CollegeDetailPageClient } from './college-detail-page';

export default function CollegeDetailPage() {
  const params = useParams<{ id: string }>();
  return <CollegeDetailPageClient params={params} />;
}
