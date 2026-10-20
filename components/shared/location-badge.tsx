import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LocationBadgeProps {
  location: string;
  className?: string;
}

export function LocationBadge({ location, className }: LocationBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-2xs text-muted-foreground',
        className
      )}
    >
      <MapPin className="h-3 w-3" />
      {location}
    </span>
  );
}
