import { institutionProfiles } from '@/lib/education-data';
import { CollegeDetailPageClient } from './college-detail-page';

export function generateStaticParams() {
  return institutionProfiles.map((c) => ({ id: c.id }));
}

export default function CollegeDetailPage({ params }: { params: { id: string } }) {
  return <CollegeDetailPageClient params={params} />;
}
