'use client';

import { useRouter } from 'next/navigation';
import { CreateView } from '@/components/home/create-view';

export default function CreatePage() {
  const router = useRouter();
  return <CreateView onBack={() => router.back()} />;
}
