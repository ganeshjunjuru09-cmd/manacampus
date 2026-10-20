'use client';

import Link from 'next/link';
import { CheckCircle2, Clock, ArrowRight, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type ResultData } from '@/lib/feeds-data';

interface ResultPostProps {
  result: ResultData;
}

export function ResultPost({ result }: ResultPostProps) {
  const statusConfig = {
    declared: { icon: CheckCircle2, className: 'text-success', label: 'Declared' },
    available: { icon: CheckCircle2, className: 'text-success', label: 'Available' },
    expected: { icon: Clock, className: 'text-warning', label: 'Expected Soon' },
    pending: { icon: AlertCircle, className: 'text-muted-foreground', label: 'Pending' },
  };

  const config = statusConfig[result.status];
  const StatusIcon = config.icon;

  return (
    <div className="ls-result-container" data-interactive="true">
      <div className="ls-result-status-bar">
        <div className="flex items-center gap-2">
          <StatusIcon className={cn('h-4 w-4', config.className)} />
          <span className={cn('text-xs font-semibold', config.className)}>{config.label}</span>
        </div>
        <span className="text-2xs text-muted-foreground">{result.label}</span>
      </div>

      <div className="ls-result-value">
        <p className="text-lg font-bold text-foreground">{result.value}</p>
      </div>

      {result.details && result.details.length > 0 && (
        <ul className="ls-result-details">
          {result.details.map((detail, i) => (
            <li key={i} className="ls-result-detail-item">
              <span className="ls-result-detail-dot" />
              <span className="text-xs text-foreground/90">{detail}</span>
            </li>
          ))}
        </ul>
      )}

      {result.actionHref && result.actionLabel && (
        <Link
          href={result.actionHref}
          className="ls-result-action-btn"
        >
          {result.actionLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
