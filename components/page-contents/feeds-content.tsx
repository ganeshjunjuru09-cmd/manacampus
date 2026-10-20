'use client';

import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { ThumbsUp, ThumbsDown, MessageCircle, Bookmark, Share2 } from 'lucide-react';
import { allFeedPosts, type FeedPost } from '@/lib/feeds-data';
import { FeedInteractionProvider, useFeedInteraction } from '@/components/feeds/feed-interaction-context';
import { FullScreenFeedPost } from '@/components/feeds/full-screen-feed-post';
import { FeedsDiscoveryHeader, FeedsTopBarOnly, type FeedSortMode, type CategoryFilterState, type DateFilter } from '@/components/feeds/feeds-discovery-header';
import { FeedPosterSlide } from '@/components/feeds/feed-poster-slide';
import { InlineQuizSlide } from '@/components/feeds/inline-quiz-slide';
import { OfflineBanner } from '@/components/layout/offline-banner';
import { useSmartUpdates, type NotificationItem } from '@/hooks/use-smart-updates';
import { NotificationCenter } from '@/components/smart-updates/notification-center';
import { hapticLight } from '@/lib/haptics';
import { useHapticsSettings } from '@/lib/haptics-settings';
import { useTextbookFeed } from '@/hooks/use-textbook-feed';

type FeedItem =
  | { kind: 'post'; post: FeedPost; feedIndex: number }
  | { kind: 'poster'; posterIndex: number }
  | { kind: 'quiz'; quizIndex: number }
  | { kind: 'register'; registerIndex: number };

const POSTER_INTERVAL = 5;

const posterData = [
  {
    image:
      'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Free Medical Camp',
    subtitle: 'Eye Check-up & Cataract Screening',
    location: 'Gajuwaka, Visakhapatnam',
    date: 'September 28, 2026',
    buttonLabel: 'Register Now',
    href: '/services/medical-camps',
  },
  {
    image:
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Job Opportunity',
    subtitle: 'Community Health Worker — 15 Openings',
    location: 'Visakhapatnam District',
    date: 'Apply by October 5, 2026',
    buttonLabel: 'Apply Now',
    href: '/opportunities',
  },
  {
    image:
      'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Scholarship Alert',
    subtitle: 'AP Social Welfare Scholarship — Up to ₹20,000/year',
    location: 'Andhra Pradesh',
    date: 'Deadline: October 31, 2026',
    buttonLabel: 'Apply Now',
    href: '/students/scholarships',
  },
  {
    image:
      'https://images.pexels.com/photos/36713500/pexels-photo-36713500.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Beach Cleanup Drive',
    subtitle: 'Join 280+ Volunteers at Rushikonda Beach',
    location: 'Rushikonda, Visakhapatnam',
    date: 'October 5, 2026',
    buttonLabel: 'Register Now',
    href: '/community/events',
  },
];

const quizData = [
  {
    image:
      'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Test Your Knowledge',
    subtitle: 'AP General Knowledge Quiz',
    quiz: {
      question: 'What is the capital of Andhra Pradesh?',
      options: [
        { id: 'a', label: 'Hyderabad', isCorrect: false },
        { id: 'b', label: 'Amaravati', isCorrect: true },
        { id: 'c', label: 'Visakhapatnam', isCorrect: false },
        { id: 'd', label: 'Vijayawada', isCorrect: false },
      ],
      explanation: 'Amaravati is the legislative capital of Andhra Pradesh, proposed as a greenfield city on the banks of the Krishna River.',
    },
  },
  {
    image:
      'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Scholarship Quiz',
    subtitle: 'Are You Eligible? Find Out Now',
    quiz: {
      question: 'Which scheme provides scholarships to SC/ST students with family income below ₹2 lakh/year in AP?',
      options: [
        { id: 'a', label: 'YSR Pension Kanuka', isCorrect: false },
        { id: 'b', label: 'AP Social Welfare Scholarship', isCorrect: true },
        { id: 'c', label: 'NTR Housing Scheme', isCorrect: false },
        { id: 'd', label: 'Chandranna Pelli Kanuka', isCorrect: false },
      ],
      explanation: 'The AP Social Welfare Scholarship supports SC/ST students with family income below ₹2 lakh/year, covering up to ₹20,000/year for tuition and maintenance.',
    },
  },
];

const registerData = [
  {
    image:
      'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Blood Donation Camp',
    subtitle: 'Register as a Donor — Save Lives',
    location: 'ARM Hospital, Visakhapatnam',
    date: 'October 10, 2026',
    buttonLabel: 'Register Now',
    href: '/services/blood-donation',
  },
  {
    image:
      'https://images.pexels.com/photos/6646919/pexels-photo-6646919.jpeg?auto=compress&cs=tinysrgb&h=1200&w=800',
    title: 'Volunteer Registration',
    subtitle: 'Join 500+ Active Community Volunteers',
    location: 'Visakhapatnam District',
    date: 'Rolling Registration',
    buttonLabel: 'Sign Up',
    href: '/volunteer',
  },
];

function parsePublishedDate(dateStr: string): Date | null {
  const months: Record<string, number> = {
    jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
    jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  };
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length < 3) return null;
  const day = parseInt(parts[0], 10);
  const month = months[parts[1].toLowerCase().slice(0, 3)];
  const year = parseInt(parts[2], 10);
  if (isNaN(day) || month === undefined || isNaN(year)) return null;
  return new Date(year, month, day);
}

function buildFeedItems(posts: FeedPost[]): FeedItem[] {
  const items: FeedItem[] = [];
  let posterIdx = 0;
  let quizIdx = 0;
  let registerIdx = 0;
  let insertCount = 0;
  for (let i = 0; i < posts.length; i++) {
    items.push({ kind: 'post', post: posts[i], feedIndex: i });
    if ((i + 1) % POSTER_INTERVAL === 0 && i + 1 < posts.length) {
      const variant = insertCount % 3;
      if (variant === 0) {
        items.push({ kind: 'poster', posterIndex: posterIdx % posterData.length });
        posterIdx++;
      } else if (variant === 1) {
        items.push({ kind: 'quiz', quizIndex: quizIdx % quizData.length });
        quizIdx++;
      } else {
        items.push({ kind: 'register', registerIndex: registerIdx % registerData.length });
        registerIdx++;
      }
      insertCount++;
    }
  }
  return items;
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

function PosterFloatingActions({ id }: { id: string }) {
  const {
    isSaved,
    isLiked,
    isDisliked,
    toggleSave,
    toggleLike,
    toggleDislike,
    openShare,
    getEngagementCounts,
  } = useFeedInteraction();

  const saved = isSaved(id);
  const liked = isLiked(id);
  const disliked = isDisliked(id);
  const counts = getEngagementCounts(id);

  return (
    <div className="ls-floating-action-rail">
      <button
        type="button"
        onClick={() => toggleLike({ feedId: id } as FeedPost)}
        className={`ls-floating-action-btn ${liked ? 'ls-floating-action-btn--active' : ''}`}
        aria-label="Like"
        data-interactive="true"
      >
        <ThumbsUp className="h-5 w-5" fill={liked ? 'currentColor' : 'none'} />
        <span className="ls-floating-action-count">{formatCount(counts.likeCount)}</span>
      </button>
      <button
        type="button"
        onClick={() => toggleDislike({ feedId: id } as FeedPost)}
        className={`ls-floating-action-btn ${disliked ? 'ls-floating-action-btn--dislike' : ''}`}
        aria-label="Dislike"
        data-interactive="true"
      >
        <ThumbsDown className="h-5 w-5" fill={disliked ? 'currentColor' : 'none'} />
        <span className="ls-floating-action-count">{formatCount(counts.dislikeCount)}</span>
      </button>
      <button
        type="button"
        className="ls-floating-action-btn"
        aria-label="Comments"
        data-interactive="true"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="ls-floating-action-count">{formatCount(counts.viewCount)}</span>
      </button>
      <button
        type="button"
        onClick={() => toggleSave({ feedId: id } as FeedPost)}
        className={`ls-floating-action-btn ${saved ? 'ls-floating-action-btn--active' : ''}`}
        aria-label="Save"
        data-interactive="true"
      >
        <Bookmark className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} />
        <span className="ls-floating-action-count">{formatCount(counts.saveCount)}</span>
      </button>
      <button
        type="button"
        onClick={() => openShare({ feedId: id } as FeedPost)}
        className="ls-floating-action-btn"
        aria-label="Share"
        data-interactive="true"
      >
        <Share2 className="h-5 w-5" />
        <span className="ls-floating-action-count">{formatCount(counts.shareCount)}</span>
      </button>
    </div>
  );
}

export function FeedsPageContent() {
  const [posts] = useState(() => allFeedPosts);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [sortMode, setSortMode] = useState<FeedSortMode>('latest');
  const [refreshKey, setRefreshKey] = useState(0);
  const [navVisible] = useState(true);
  const [topbarVisible] = useState(true);
  const [catFilterState, setCatFilterState] = useState<CategoryFilterState>({ categories: [], dateFilter: 'all', customDate: '' });
  const scrollRef = useRef<HTMLDivElement>(null);
  const { swipeVibration } = useHapticsSettings();
  const prevActiveRef = useRef(0);

  const { activeUpdates, archivedUpdates, archive } = useSmartUpdates();

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('ls-feeds-nav-visibility', { detail: { visible: navVisible } })
    );
  }, [navVisible]);

  const latestNotifs: NotificationItem[] = activeUpdates;
  const archivedNotifs: NotificationItem[] = archivedUpdates;

  const filteredPosts = useMemo(() => {
    let base = posts;
    if (activeFilter) {
      const kw = activeFilter.toLowerCase();
      base = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(kw) ||
          p.description.toLowerCase().includes(kw) ||
          p.categoryLabel.toLowerCase().includes(kw) ||
          p.type.toLowerCase().includes(kw) ||
          p.location.toLowerCase().includes(kw)
      );
    }
    // Category checkbox filter
    if (catFilterState.categories.length > 0) {
      const cats = catFilterState.categories.map((c) => c.toLowerCase());
      base = base.filter(
        (p) =>
          cats.some(
            (c) =>
              p.title.toLowerCase().includes(c) ||
              p.description.toLowerCase().includes(c) ||
              p.categoryLabel.toLowerCase().includes(c) ||
              p.type.toLowerCase().includes(c) ||
              p.location.toLowerCase().includes(c)
          )
      );
    }
    // Date filter
    if (catFilterState.dateFilter !== 'all') {
      base = base.filter((p) => {
        const postDate = parsePublishedDate(p.publishedDate);
        if (!postDate) return false;
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const yesterdayStart = new Date(todayStart.getTime() - 86400000);
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        if (catFilterState.dateFilter === 'today') {
          return postDate >= todayStart;
        }
        if (catFilterState.dateFilter === 'yesterday') {
          return postDate >= yesterdayStart && postDate < todayStart;
        }
        if (catFilterState.dateFilter === 'this-month') {
          return postDate >= monthStart;
        }
        if (catFilterState.dateFilter === 'custom' && catFilterState.customDate) {
          const customStart = new Date(catFilterState.customDate + 'T00:00:00');
          const customEnd = new Date(catFilterState.customDate + 'T23:59:59');
          return postDate >= customStart && postDate <= customEnd;
        }
        return true;
      });
    }
    if (sortMode === 'trending') {
      return base.filter((p) => p.isTrending);
    }
    if (sortMode === 'unread') {
      return base.filter((p) => p.isUnread);
    }
    return base;
  }, [posts, activeFilter, sortMode, catFilterState]);

  const feedItems = useMemo(() => buildFeedItems(filteredPosts), [filteredPosts]);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!isNaN(idx)) {
              if (idx !== prevActiveRef.current) {
                prevActiveRef.current = idx;
                if (swipeVibration) hapticLight();
              }
              setActiveIndex(idx);
            }
          }
        }
      },
      { root: scrollEl, threshold: [0.6], rootMargin: '0px' }
    );

    const panels = scrollEl.querySelectorAll('[data-index]');
    panels.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, [feedItems, loading, swipeVibration]);

  useEffect(() => {
    setActiveIndex(0);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [activeFilter, sortMode, refreshKey]);

  const triggerRefresh = useCallback(() => {
    if (refreshing) return;
    setRefreshing(true);
    setLoading(true);
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    setRefreshKey((k) => k + 1);
    setTimeout(() => {
      setLoading(false);
      setRefreshing(false);
    }, 900);
  }, [refreshing]);

  useEffect(() => {
    const handler = () => triggerRefresh();
    window.addEventListener('ls-feeds-refresh', handler);
    return () => window.removeEventListener('ls-feeds-refresh', handler);
  }, [triggerRefresh]);

  const handleJumpToPost = useCallback(
    (feedId: string) => {
      setActiveFilter(null);
      const idx = posts.findIndex((p) => p.feedId === feedId);
      if (idx === -1) return;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const scrollEl = scrollRef.current;
          if (!scrollEl) return;
          const panel = scrollEl.querySelector(`[data-feed-index="${idx}"]`) as HTMLElement;
          if (panel) {
            panel.scrollIntoView({ behavior: 'smooth' });
            setHighlightId(feedId);
            setTimeout(() => setHighlightId(null), 1600);
          }
        });
      });
    },
    [posts]
  );

  const handleFilterKeyword = useCallback((keyword: string | null) => {
    setActiveFilter(keyword);
  }, []);

  // Pull-to-refresh is disabled across the app.

  const handleScrollClick = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select, [role="button"], [data-interactive]')) {
      return;
    }
  }, []);

  const { onTouchStart: onTextbookTouchStart, onTouchEnd: onTextbookTouchEnd } =
    useTextbookFeed({
      scrollRef,
      activeIndex,
      setActiveIndex,
      total: feedItems.length,
      enabled: !loading && feedItems.length > 0,
    });

  const handleFeedTouchStart = useCallback(
    (e: React.TouchEvent) => {
      onTextbookTouchStart(e);
    },
    [onTextbookTouchStart]
  );

  const handleFeedTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      onTextbookTouchEnd(e);
    },
    [onTextbookTouchEnd]
  );

  return (
    <FeedInteractionProvider>
      <div className="ls-feed-fullscreen-container">
        <FeedsTopBarOnly
          onOpenNotifications={() => setNotifOpen(true)}
          onFilterKeyword={handleFilterKeyword}
          activeFilter={activeFilter}
          sortMode={sortMode}
          onSortChange={setSortMode}
          visible={true}
          onCategoryFilterChange={setCatFilterState}
          categoryFilterState={catFilterState}
        />

        <OfflineBanner />

        <div
          className="ls-feed-fullscreen-scroll"
          ref={scrollRef}
          tabIndex={0}
          onTouchStart={handleFeedTouchStart}
          onTouchEnd={handleFeedTouchEnd}
          onClick={handleScrollClick}
        >
          {!loading && (
            <FeedsDiscoveryHeader
              onJumpToPost={handleJumpToPost}
              onFilterKeyword={handleFilterKeyword}
              activeFilter={activeFilter}
              onOpenNotifications={() => setNotifOpen(true)}
            />
          )}

          {loading && (
            <div className="ls-feed-fullscreen-slide">
              <div className="ls-shimmer-feed-slide">
                <div className="ls-shimmer-skeleton" style={{ height: '45vh', borderRadius: '0.75rem' }} />
                <div className="ls-shimmer-skeleton ls-shimmer-skeleton--title" />
                <div className="ls-shimmer-skeleton ls-shimmer-skeleton--text" style={{ width: '90%' }} />
                <div className="ls-shimmer-skeleton ls-shimmer-skeleton--text" style={{ width: '75%' }} />
                <div className="ls-shimmer-skeleton ls-shimmer-skeleton--text" style={{ width: '60%' }} />
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <div className="ls-shimmer-skeleton" style={{ width: '2rem', height: '2rem', borderRadius: '9999px' }} />
                  <div className="ls-shimmer-skeleton" style={{ width: '2rem', height: '2rem', borderRadius: '9999px' }} />
                  <div className="ls-shimmer-skeleton" style={{ width: '2rem', height: '2rem', borderRadius: '9999px' }} />
                </div>
              </div>
            </div>
          )}

          {!loading && activeFilter && (
            <div className="ls-feed-filter-bar">
              <span className="ls-feed-filter-text">
                Filtering: {activeFilter}
              </span>
              <button
                type="button"
                className="ls-feed-filter-clear"
                onClick={() => setActiveFilter(null)}
              >
                Clear
              </button>
            </div>
          )}

          {!loading && filteredPosts.length === 0 && !activeFilter && sortMode === 'trending' && (
            <div className="ls-feed-empty">
              No trending posts right now. Check back later!
            </div>
          )}

          {!loading && filteredPosts.length === 0 && !activeFilter && sortMode === 'unread' && (
            <div className="ls-feed-empty">
              You&rsquo;re all caught up! No unread posts.
            </div>
          )}

          {!loading && filteredPosts.length === 0 && activeFilter && (
            <div className="ls-feed-empty">
              No posts found for &ldquo;{activeFilter}&rdquo;
            </div>
          )}

          {!loading && feedItems.map((item, idx) => {
            if (item.kind === 'poster') {
              return (
                <article
                  key={`poster-${idx}`}
                  data-index={idx}
                  data-active={idx === activeIndex ? 'true' : 'false'}
                  data-direction={idx < activeIndex ? 'down' : 'up'}
                  data-preloaded={Math.abs(idx - activeIndex) <= 2 ? 'true' : 'false'}
                  className="ls-feed-fullscreen-slide ls-feed-poster-slide"
                >
                  <FeedPosterSlide
                    poster={posterData[item.posterIndex]}
                    active={idx === activeIndex}
                  />
                  <PosterFloatingActions id={`poster-${item.posterIndex}`} />
                </article>
              );
            }

            if (item.kind === 'quiz') {
              const q = quizData[item.quizIndex];
              return (
                <article
                  key={`quiz-${idx}`}
                  data-index={idx}
                  data-active={idx === activeIndex ? 'true' : 'false'}
                  data-direction={idx < activeIndex ? 'down' : 'up'}
                  data-preloaded={Math.abs(idx - activeIndex) <= 2 ? 'true' : 'false'}
                  className="ls-feed-fullscreen-slide"
                >
                  <InlineQuizSlide
                    image={q.image}
                    title={q.title}
                    subtitle={q.subtitle}
                    quiz={q.quiz}
                    active={idx === activeIndex}
                  />
                  <PosterFloatingActions id={`quiz-${item.quizIndex}`} />
                </article>
              );
            }

            if (item.kind === 'register') {
              const r = registerData[item.registerIndex];
              return (
                <article
                  key={`register-${idx}`}
                  data-index={idx}
                  data-active={idx === activeIndex ? 'true' : 'false'}
                  data-direction={idx < activeIndex ? 'down' : 'up'}
                  data-preloaded={Math.abs(idx - activeIndex) <= 2 ? 'true' : 'false'}
                  className="ls-feed-fullscreen-slide ls-feed-poster-slide"
                >
                  <FeedPosterSlide
                    poster={{
                      image: r.image,
                      title: r.title,
                      subtitle: r.subtitle,
                      location: r.location,
                      date: r.date,
                      buttonLabel: r.buttonLabel,
                      href: r.href,
                    }}
                    active={idx === activeIndex}
                  />
                  <PosterFloatingActions id={`register-${item.registerIndex}`} />
                </article>
              );
            }

            const post = item.post;
            return (
              <article
                key={post.feedId}
                data-index={idx}
                data-feed-index={item.feedIndex}
                data-active={idx === activeIndex ? 'true' : 'false'}
                data-direction={idx < activeIndex ? 'down' : 'up'}
                data-preloaded={Math.abs(idx - activeIndex) <= 2 ? 'true' : 'false'}
                className={`ls-feed-fullscreen-slide ${highlightId === post.feedId ? 'ls-feed-highlight' : ''}`}
              >
                <FullScreenFeedPost
                  post={post}
                  active={idx === activeIndex}
                  sortMode={sortMode}
                  postIndex={item.feedIndex}
                  totalPosts={filteredPosts.length}
                />
              </article>
            );
          })}
        </div>
      </div>

      {notifOpen && (
        <div className="ls-notif-overlay" onClick={() => setNotifOpen(false)}>
          <div className="ls-notif-panel" onClick={(e) => e.stopPropagation()}>
            <div className="ls-notif-panel-header">
              <h3 className="ls-notif-panel-title">Notifications</h3>
              <button
                type="button"
                className="ls-notif-panel-close"
                onClick={() => setNotifOpen(false)}
                aria-label="Close"
              >
                &#x2715;
              </button>
            </div>
            <NotificationCenter
              latest={latestNotifs}
              archived={archivedNotifs}
              onArchive={archive}
            />
          </div>
        </div>
      )}
    </FeedInteractionProvider>
  );
}
