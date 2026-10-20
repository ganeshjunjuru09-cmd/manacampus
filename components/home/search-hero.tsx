'use client';

import { useState } from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { exampleSearches } from '@/lib/home-data';
import { cn } from '@/lib/utils';

export function SearchHero() {
  const [query, setQuery] = useState('');
  const [locationOpen, setLocationOpen] = useState(false);

  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        {/* Location indicator */}
        <div className="relative mb-3 inline-block">
          <button
            type="button"
            onClick={() => setLocationOpen((v) => !v)}
            className="flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground transition hover:border-primary/30"
          >
            <MapPin className="h-4 w-4 text-primary" />
            <span className="font-medium">Visakhapatnam, Andhra Pradesh</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          {locationOpen && (
            <div className="absolute left-0 top-full z-30 mt-1 w-56 rounded-md border border-border bg-popover p-1 shadow-md">
              {[
                'Visakhapatnam, Andhra Pradesh',
                'Vijayawada, Andhra Pradesh',
                'Guntur, Andhra Pradesh',
                'Tirupati, Andhra Pradesh',
                'Kakinada, Andhra Pradesh',
              ].map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setLocationOpen(false)}
                  className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent/50"
                >
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Heading */}
        <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
          What are you looking for?
        </h1>
        <p className="mt-1 font-telugu text-xs text-primary/80 sm:text-sm">
          మీకు కావలసింది ఏమిటి? — సేవలు, సహాయం, సమాచారం మరియు మరెన్నో
        </p>

        {/* Search bar */}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, schemes, blood, scholarships, jobs..."
              className="h-12 w-full rounded-md border border-border bg-background pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-base"
              aria-label="Search ManaCampus"
            />
          </div>
          <button
            type="button"
            className="h-12 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            onClick={() => {}}
          >
            Search
          </button>
        </div>

        {/* Example searches */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Try:</span>
          {exampleSearches.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition',
                query === term
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground'
              )}
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
