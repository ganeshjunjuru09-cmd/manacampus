'use client';

import { useLocation } from '@/hooks/use-location';
import { MapPin } from 'lucide-react';

export function LocationLine() {
  const { state } = useLocation();

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-3 sm:px-6 lg:px-8">
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <MapPin className="h-4 w-4 text-primary" />
        <span className="font-medium text-foreground">Serving {state}</span>
      </div>
    </div>
  );
}
