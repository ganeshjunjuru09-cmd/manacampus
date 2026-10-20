'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Search, X, TrendingUp, Clock, ArrowRight, MapPin, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { exampleSearches, getFeedItems, type FeedItem, getCategoryConfig } from '@/lib/home-data';

const recentSearches = ['Scholarship', 'Blood donation', 'Government scheme'];

export function SearchPageContent() {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results: FeedItem[] = query.trim()
    ? getFeedItems().filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          (item.location?.toLowerCase().includes(q) ?? false)
        );
      }).slice(0, 8)
    : [];

  return (
    <div className="flex h-full flex-col bg-background">
      <div
        className="flex items-center gap-3 px-4 border-b border-border sticky top-0 bg-background z-10"
        style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top, 0px))', paddingBottom: '0.75rem' }}
      >
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex flex-1 items-center gap-2">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, schemes, blood, scholarships, jobs..."
            className="h-9 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            aria-label="Search ManaCampus"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-4">
        {query.trim() ? (
          results.length > 0 ? (
            <div className="space-y-1">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {results.length} result{results.length > 1 ? 's' : ''}
              </p>
              {results.map((item) => {
                const config = getCategoryConfig(item.category);
                const Icon = config.icon;
                return (
                  <Link
                    key={item.id}
                    href={item.actionHref}
                    className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-muted/50"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground group-hover:text-primary">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {item.categoryLabel} · {item.description}
                      </p>
                      {item.location && (
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </p>
                      )}
                    </div>
                    <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Search className="h-12 w-12 text-muted-foreground/40" />
              <p className="mt-4 text-sm font-medium text-muted-foreground">No results for &quot;{query}&quot;</p>
              <p className="mt-1 text-xs text-muted-foreground">Try a different term or browse the categories below.</p>
            </div>
          )
        ) : (
          <div className="space-y-6">
            <div>
              <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                Recent Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-border bg-muted/40 px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5" />
                Trending Keywords
              </p>
              <div className="flex flex-wrap gap-2">
                {exampleSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-border bg-muted/40 px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Browse Categories
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: 'Scholarships', href: '/student/scholarships', icon: '🎓' },
                  { label: 'Jobs & Internships', href: '/student/jobs', icon: '💼' },
                  { label: 'Blood Donation', href: '/services/blood-donation', icon: '🩸' },
                  { label: 'Medical Camps', href: '/services/medical-camps', icon: '🏥' },
                  { label: 'Government Schemes', href: '/student/government-schemes', icon: '🏛️' },
                  { label: 'Community Events', href: '/community/events', icon: '📅' },
                ].map((cat) => (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-3 transition hover:border-primary/30 hover:shadow-sm"
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-sm font-medium text-foreground">{cat.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
