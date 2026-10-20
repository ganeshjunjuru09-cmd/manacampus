'use client';

import { useState, useRef, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Radio, CheckCircle2, Clock } from 'lucide-react';
import { allFeedPosts, type FeedPost } from '@/lib/feeds-data';
import { FeedInteractionProvider } from '@/components/feeds/feed-interaction-context';
import { FullScreenFeedPost } from '@/components/feeds/full-screen-feed-post';

export function LivePageContent() {
  const [posts] = useState(() => allFeedPosts);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const livePosts = useMemo(() => posts.filter((p) => p.isLive), [posts]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { root: scrollEl, threshold: 0.5 }
    );

    const panels = scrollEl.querySelectorAll('[data-index]');
    panels.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, [livePosts]);

  return (
    <FeedInteractionProvider>
      <div className="ls-feed-fullscreen-container">
        <header className="ls-live-topbar">
          <Link
            href="/feeds"
            className="ls-live-topbar-back"
            aria-label="Back to feeds"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="ls-live-topbar-title">
            <span className="ls-live-dot" />
            <Radio className="h-4 w-4" />
            <span>Live</span>
          </div>
          <div className="ls-live-topbar-count">
            {livePosts.length} posts
          </div>
        </header>

        <div className="ls-feed-fullscreen-scroll" ref={scrollRef}>
          {livePosts.length === 0 && (
            <div className="ls-feed-empty" style={{ marginTop: '40vh' }}>
              No live posts right now. Check back soon!
            </div>
          )}

          {livePosts.map((post, idx) => (
            <article
              key={post.feedId}
              data-index={idx}
              className="ls-feed-fullscreen-slide"
            >
              <div className="ls-live-badge-row">
                <span className="ls-live-badge-live">
                  <span className="ls-live-dot" />
                  Live
                </span>
                <span className="ls-live-badge-time">
                  <Clock className="h-3 w-3" />
                  {post.publishedDate} · {post.publishedTime}
                </span>
              </div>
              <FullScreenFeedPost post={post} active={idx === activeIndex} />
              <div className="ls-live-done-row">
                <button
                  type="button"
                  className="ls-live-done-btn"
                  aria-label="Mark as done"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Already Done
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </FeedInteractionProvider>
  );
}
