import { Calendar, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DateTimeDisplayProps {
  date: string;
  time?: string;
  className?: string;
}

export function DateTimeDisplay({ date, time, className }: DateTimeDisplayProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-3 gap-y-0.5', className)}>
      <span className="inline-flex items-center gap-1 text-2xs text-muted-foreground">
        <Calendar className="h-3 w-3" />
        {date}
      </span>
      {time && (
        <span className="inline-flex items-center gap-1 text-2xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {time}
        </span>
      )}
    </div>
  );
}
