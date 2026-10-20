'use client';

import { useState } from 'react';
import { FeedCard } from '@/components/home/feed-card';
import { getFeedItemsByTab } from '@/lib/home-data';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'for-you', label: 'For You' },
  { id: 'nearby', label: 'Nearby' },
  { id: 'latest', label: 'Latest' },
  { id: 'students', label: 'Students' },
  { id: 'community', label: 'Community' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export function MainFeed() {
  const [activeTab, setActiveTab] = useState<TabId>('for-you');
  const items = getFeedItemsByTab(activeTab);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              Your Feed
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Updates, opportunities, and resources relevant to you
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-4 flex gap-1 overflow-x-auto border-b border-border pb-px">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors',
                activeTab === tab.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Feed grid */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <FeedCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border bg-card/50 py-12 text-center">
            <p className="text-sm text-muted-foreground">
              No items in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
