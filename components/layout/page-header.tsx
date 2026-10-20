'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  teluguTitle?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  showBack?: boolean;
}

export function PageHeader({
  title,
  teluguTitle,
  description,
  children,
  className,
  showBack = true,
}: PageHeaderProps) {
  const router = useRouter();

  return (
    <header className={cn('ls-app-topbar', className)}>
      {showBack && (
        <button
          type="button"
          onClick={() => router.back()}
          className="ls-app-topbar-back"
          aria-label="Go back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}
      <div className="min-w-0 flex-1">
        <h1 className="ls-app-topbar-title">{title}</h1>
        {teluguTitle && (
          <p className="font-telugu text-xs text-primary/70 leading-tight truncate">
            {teluguTitle}
          </p>
        )}
      </div>
      {children && <div className="ls-app-topbar-actions">{children}</div>}
    </header>
  );
}
