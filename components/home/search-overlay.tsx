'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, TrendingUp, Clock, ArrowRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import { exampleSearches, getFeedItems, type FeedItem, getCategoryConfig } from '@/lib/home-data';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const recentSearches = ['Scholarship', 'Blood donation', 'Government scheme'];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && inputRef.current) {
      const t = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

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

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-white flex flex-col">
      {/* Search header */}
      <div
        className="flex items-center gap-3 px-4 border-b border-slate-100"
        style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top, 0px))', paddingBottom: '0.75rem' }}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close search"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="flex flex-1 items-center gap-2">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, schemes, blood, scholarships, jobs..."
            className="h-9 flex-1 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            aria-label="Search ManaCampus"
          />
        </div>
      </div>

      {/* Full-screen content area */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {query.trim() ? (
          results.length > 0 ? (
            <div className="space-y-1">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {results.length} result{results.length > 1 ? 's' : ''}
              </p>
              {results.map((item) => {
                const config = getCategoryConfig(item.category);
                const Icon = config.icon;
                return (
                  <Link
                    key={item.id}
                    href={item.actionHref}
                    onClick={handleClose}
                    className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800 group-hover:text-teal-600">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {item.categoryLabel} · {item.description}
                      </p>
                      {item.location && (
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </p>
                      )}
                    </div>
                    <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-teal-600" />
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Search className="h-12 w-12 text-slate-200" />
              <p className="mt-4 text-sm font-medium text-slate-500">No results for &quot;{query}&quot;</p>
              <p className="mt-1 text-xs text-slate-400">Try a different term or browse the categories below.</p>
            </div>
          )
        ) : (
          <div className="space-y-6">
            {/* Recent Searches */}
            <div>
              <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                Recent Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 transition hover:border-teal-300 hover:text-teal-600"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Keywords */}
            <div>
              <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <TrendingUp className="h-3.5 w-3.5" />
                Trending Keywords
              </p>
              <div className="flex flex-wrap gap-2">
                {exampleSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 transition hover:border-teal-300 hover:text-teal-600"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Suggested categories */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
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
                    onClick={handleClose}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-3 transition hover:border-slate-200 hover:shadow-sm"
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-sm font-medium text-slate-700">{cat.label}</span>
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
