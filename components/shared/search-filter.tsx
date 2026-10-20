'use client';

import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchFilterProps {
  placeholder: string;
  onSearch: (query: string) => void;
  className?: string;
}

export function SearchFilter({ placeholder, onSearch, className }: SearchFilterProps) {
  const [query, setQuery] = useState('');

  return (
    <div className={cn('relative', className)}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onSearch(e.target.value);
        }}
        placeholder={placeholder}
        className="h-10 w-full rounded-md border border-border bg-background pl-10 pr-9 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        aria-label="Search"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery('');
            onSearch('');
          }}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

interface FilterChipsProps {
  options: { label: string; value: string }[];
  activeValue: string;
  onChange: (value: string) => void;
  className?: string;
}

export function FilterChips({
  options,
  activeValue,
  onChange,
  className,
}: FilterChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            'rounded-full border px-3 py-1 text-xs transition',
            activeValue === opt.value
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function useFilteredSearch<T>(
  items: T[],
  query: string,
  searchFields: (item: T) => string[]
): T[] {
  return useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter((item) =>
      searchFields(item).some((f) => f.toLowerCase().includes(q))
    );
  }, [items, query, searchFields]);
}
