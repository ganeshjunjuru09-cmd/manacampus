'use client';

import { useState, useMemo } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { feedFilters, type FeedFilterCategory } from '@/lib/feeds-data';

interface CategoryFilterBarProps {
  active: FeedFilterCategory;
  onChange: (filter: FeedFilterCategory) => void;
}

export function CategoryFilterBar({ active, onChange }: CategoryFilterBarProps) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide sm:mx-0 sm:px-0">
      {feedFilters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          onClick={() => onChange(filter.id)}
          className={cn(
            'shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
            active === filter.id
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

interface FeedsSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function FeedsSearchBar({ value, onChange }: FeedsSearchBarProps) {
  return (
    <div className="relative flex-1">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search feeds..."
        className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/30"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground transition hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

interface LocationBadgeProps {
  location?: string;
}

export function LocationBadge({ location = 'Visakhapatnam' }: LocationBadgeProps) {
  return (
    <button
      type="button"
      className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition hover:border-primary/30"
    >
      <MapPin className="h-4 w-4 text-primary" />
      <span className="hidden sm:inline">{location}</span>
    </button>
  );
}

interface FeedsSearchHook {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  filterPosts: <T extends { title: string; description: string }>(posts: T[]) => T[];
}

export function useFeedsSearch(): FeedsSearchHook {
  const [searchQuery, setSearchQuery] = useState('');

  const filterPosts = useMemo(() => {
    return function <T extends { title: string; description: string }>(posts: T[]): T[] {
      if (!searchQuery.trim()) return posts;
      const q = searchQuery.toLowerCase();
      return posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    };
  }, [searchQuery]);

  return { searchQuery, setSearchQuery, filterPosts };
}
