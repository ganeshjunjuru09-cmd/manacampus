'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import { Command } from 'cmdk';
import {
  Search,
  X,
  ArrowRight,
  Clock,
  TrendingUp,
  Trash2,
  MapPin,
} from 'lucide-react';
import { getFeedItems, exampleSearches, getCategoryConfig, type FeedItem } from '@/lib/home-data';
import { navSections } from '@/lib/navigation';
import { cn } from '@/lib/utils';

const RECENT_KEY = 'lokasathi-recent-searches';
const MAX_RECENT = 8;

interface PageEntry {
  id: string;
  title: string;
  category: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  description?: string;
}

function loadRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
}

function saveRecent(term: string) {
  try {
    const existing = loadRecent();
    const filtered = existing.filter((s) => s.toLowerCase() !== term.toLowerCase());
    const updated = [term, ...filtered].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

function clearRecent() {
  try {
    localStorage.removeItem(RECENT_KEY);
  } catch {
    // ignore
  }
}

function buildPageEntries(): PageEntry[] {
  const pages: PageEntry[] = [];
  for (const section of navSections) {
    pages.push({
      id: `page-${section.href}`,
      title: section.label,
      category: 'Page',
      href: section.href,
      icon: section.icon,
    });
    for (const item of section.items) {
      pages.push({
        id: `page-${item.href}`,
        title: item.label,
        category: section.label,
        href: item.href,
        icon: section.icon,
        description: item.description,
      });
    }
  }
  return pages;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    setRecent(loadRecent());
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (open) {
      setRecent(loadRecent());
      setQuery('');
      setActiveFilter(null);
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  const feedItems = useMemo(() => getFeedItems(), []);
  const pageEntries = useMemo(() => buildPageEntries(), []);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    feedItems.forEach((i) => cats.add(i.categoryLabel));
    pageEntries.forEach((p) => cats.add(p.category));
    return Array.from(cats).sort();
  }, [feedItems, pageEntries]);

  const handleSelect = useCallback(
    (href: string, searchTerm?: string) => {
      if (searchTerm) saveRecent(searchTerm);
      setRecent(loadRecent());
      close();
      router.push(href);
    },
    [router, close]
  );

  const handleSearchSubmit = useCallback(() => {
    const term = query.trim();
    if (term) {
      saveRecent(term);
      setRecent(loadRecent());
      close();
      router.push(`/search?q=${encodeURIComponent(term)}`);
    }
  }, [query, router, close]);

  const handleClearRecent = useCallback(() => {
    clearRecent();
    setRecent([]);
  }, []);

  const filteredFeedItems = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    let base = feedItems.filter((item) =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      (item.location?.toLowerCase().includes(q) ?? false)
    );
    if (activeFilter) {
      base = base.filter(
        (item) =>
          item.categoryLabel === activeFilter ||
          item.category === activeFilter
      );
    }
    return base.slice(0, 12);
  }, [query, feedItems, activeFilter]);

  const filteredPages = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    let base = pageEntries.filter((p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.description?.toLowerCase().includes(q) ?? false)
    );
    if (activeFilter) {
      base = base.filter((p) => p.category === activeFilter);
    }
    return base.slice(0, 8);
  }, [query, pageEntries, activeFilter]);

  const showSuggestions = !query.trim();

  if (!mounted || !open) return null;

  return createPortal(
    <div className="ls-cmdk-overlay" onClick={close}>
      <div
        className="ls-cmdk-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Search"
        aria-modal="true"
      >
        <div className="ls-cmdk-header">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearchSubmit();
              if (e.key === 'Escape') close();
            }}
            placeholder="Search pages, jobs, scholarships, blood, events..."
            className="ls-cmdk-input"
            aria-label="Search ManaCampus"
          />
          <button
            type="button"
            onClick={close}
            className="ls-cmdk-close"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {categories.length > 0 && query.trim() && (
          <div className="ls-cmdk-filters">
            <button
              type="button"
              onClick={() => setActiveFilter(null)}
              className={cn(
                'ls-cmdk-filter-chip',
                !activeFilter && 'ls-cmdk-filter-chip--active'
              )}
            >
              All
            </button>
            {categories.slice(0, 10).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat === activeFilter ? null : cat)}
                className={cn(
                  'ls-cmdk-filter-chip',
                  activeFilter === cat && 'ls-cmdk-filter-chip--active'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <Command className="ls-cmdk-list" label="Search results">
          <Command.Empty>
            <div className="ls-cmdk-empty">
              <Search className="h-10 w-10 text-muted-foreground/30" />
              <p className="text-sm font-medium text-muted-foreground mt-3">
                No results for &quot;{query}&quot;
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">
                Try a different term or browse categories below.
              </p>
            </div>
          </Command.Empty>

          {showSuggestions && (
            <>
              {recent.length > 0 && (
                <Command.Group heading="Recent Searches" className="ls-cmdk-group">
                  <div className="ls-cmdk-recent-bar">
                    {recent.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="ls-cmdk-recent-chip"
                      >
                        <Clock className="h-3 w-3" />
                        {term}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={handleClearRecent}
                      className="ls-cmdk-recent-clear"
                      aria-label="Clear recent searches"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear
                    </button>
                  </div>
                </Command.Group>
              )}

              <Command.Group heading="Trending Keywords" className="ls-cmdk-group">
                <div className="ls-cmdk-recent-bar">
                  {exampleSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="ls-cmdk-recent-chip"
                    >
                      <TrendingUp className="h-3 w-3" />
                      {term}
                    </button>
                  ))}
                </div>
              </Command.Group>

              <Command.Group heading="Browse Pages" className="ls-cmdk-group">
                {pageEntries.filter(p => p.category === 'Page').slice(0, 8).map((page) => {
                  const Icon = page.icon;
                  return (
                    <Command.Item
                      key={page.id}
                      value={page.title}
                      onSelect={() => handleSelect(page.href)}
                      className="ls-cmdk-item"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="ls-cmdk-item-text">{page.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50" />
                    </Command.Item>
                  );
                })}
              </Command.Group>
            </>
          )}

          {query.trim() && filteredPages.length > 0 && (
            <Command.Group heading="Pages" className="ls-cmdk-group">
              {filteredPages.map((page) => {
                const Icon = page.icon;
                return (
                  <Command.Item
                    key={page.id}
                    value={`${page.title} ${page.category}`}
                    onSelect={() => handleSelect(page.href, query.trim())}
                    className="ls-cmdk-item"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="ls-cmdk-item-text">
                      <span className="font-medium">{page.title}</span>
                      {page.description && (
                        <span className="ls-cmdk-item-desc">{page.description}</span>
                      )}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50" />
                  </Command.Item>
                );
              })}
            </Command.Group>
          )}

          {query.trim() && filteredFeedItems.length > 0 && (
            <Command.Group heading="Results" className="ls-cmdk-group">
              {filteredFeedItems.map((item) => {
                const config = getCategoryConfig(item.category);
                const Icon = config.icon;
                return (
                  <Command.Item
                    key={item.id}
                    value={`${item.title} ${item.description} ${item.categoryLabel} ${item.location ?? ''}`}
                    onSelect={() => handleSelect(item.actionHref, query.trim())}
                    className="ls-cmdk-item"
                  >
                    <span className="ls-cmdk-item-icon">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="ls-cmdk-item-text">
                      <span className="font-medium">{item.title}</span>
                      <span className="ls-cmdk-item-desc">
                        {item.categoryLabel} · {item.description}
                      </span>
                    </span>
                    {item.location && (
                      <span className="ls-cmdk-item-meta">
                        <MapPin className="h-3 w-3" />
                        {item.location.split(',')[0]}
                      </span>
                    )}
                  </Command.Item>
                );
              })}
            </Command.Group>
          )}

          {query.trim() && (
            <Command.Group className="ls-cmdk-group">
              <Command.Item
                value={`search-full:${query}`}
                onSelect={handleSearchSubmit}
                className="ls-cmdk-item ls-cmdk-item--full"
              >
                <Search className="h-4 w-4 shrink-0 text-primary" />
                <span className="ls-cmdk-item-text">
                  <span className="font-medium">Search for &quot;{query}&quot;</span>
                  <span className="ls-cmdk-item-desc">View all results on the search page</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" />
              </Command.Item>
            </Command.Group>
          )}
        </Command>
      </div>
    </div>,
    document.body
  );
}
