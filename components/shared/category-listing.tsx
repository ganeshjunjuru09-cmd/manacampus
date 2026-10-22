'use client';

import { useState, useMemo } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { ResourceCard } from '@/components/shared/resource-card';
import { EmptyState } from '@/components/layout/empty-state';
import { Search, Inbox } from 'lucide-react';

export interface ListingItem {
  id: string;
  title: string;
  teluguTitle?: string;
  description?: string;
  href: string;
  badge?: string;
  trustBadgeType?: import('@/components/trust/trust-badge').TrustBadgeType;
  meta?: { icon: 'location' | 'date' | 'phone' | 'website'; text: string }[];
  actionLabel?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

interface CategoryListingProps {
  title: string;
  teluguTitle?: string;
  description?: string;
  items: ListingItem[];
  filters?: FilterOption[];
  searchPlaceholder?: string;
  emptyMessage?: string;
}

export function CategoryListing({
  title,
  teluguTitle,
  description,
  items,
  filters,
  searchPlaceholder = 'Search...',
  emptyMessage = 'No items found.',
}: CategoryListingProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    let result = items;
    if (activeFilter !== 'all') {
      result = result.filter((item) => item.badge === activeFilter || item.meta?.[0]?.text === activeFilter);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q) ||
          item.badge?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [items, query, activeFilter]);

  return (
    <>
      <PageHeader title={title} teluguTitle={teluguTitle} description={description} />

      <div className="mx-auto max-w-screen-xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/60 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/10"
            />
          </div>
          {filters && filters.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeFilter === 'all'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                }`}
              >
                All
              </button>
              {filters.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setActiveFilter(f.value)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeFilter === f.value
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <ResourceCard
                key={item.id}
                title={item.title}
                teluguTitle={item.teluguTitle}
                description={item.description || ''}
                href={item.href}
                badge={item.badge}
                trustBadgeType={item.trustBadgeType}
                meta={item.meta}
                actionLabel={item.actionLabel}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Inbox className="h-5 w-5" />}
            title={emptyMessage}
            description="Try adjusting your search or filters to find what you're looking for."
          />
        )}
      </div>
    </>
  );
}
