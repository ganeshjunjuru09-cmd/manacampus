'use client';

import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import {
  Search,
  ChevronRight,
  Sparkles,
  Flame,
  X,
  Check,
  Volume2,
  Square,
  Settings,
  Plus,
  Languages,
} from 'lucide-react';
import { allFeedPosts, type FeedPost } from '@/lib/feeds-data';
import { SearchOverlay } from '@/components/home/search-overlay';
import { useLanguage, type LanguageCode } from '@/lib/language-context';
import { useRouter } from 'next/navigation';

const languages = [
  { code: 'en' as const, label: 'English', native: 'English' },
  { code: 'te' as const, label: 'తెలుగు', native: 'Telugu' },
  { code: 'hi' as const, label: 'हिन्दी', native: 'Hindi' },
];

interface DiscoveryHeaderProps {
  onJumpToPost: (feedId: string) => void;
  onFilterKeyword: (keyword: string | null) => void;
  activeFilter: string | null;
  onOpenNotifications: () => void;
}

const carouselFeedIds = [
  'LSF-20260920-000001',
  'LSF-20260920-000022',
  'LSF-20260920-000002',
  'LSF-20260921-000021',
  'LSF-20260920-000003',
];

const trendingRow = [
  'LAWCET',
  'Scholarships',
  'Jobs',
  'Blood',
  'Admissions',
  'EAPCET',
  'Internships',
  'Counselling',
  'Results',
  'Volunteer',
];

const sheetTrending = [
  'LAWCET',
  'Scholarships',
  'Jobs',
  'Blood Donation',
  'Admissions',
  'EAPCET',
  'Internships',
  'Government Schemes',
  'Volunteer',
  'Results',
  'Counselling',
  'Events',
  'Medical Camps',
  'Annadanam',
];

const sheetSuggested = [
  'RTI Rights',
  'Mental Health Helpline',
  'Ration Card',
  'Traffic Rules',
  'Beach Cleanup',
  'Eye Check-up Camp',
  'Animal Welfare',
  'Pension Kanuka',
];

const sheetMostSearched = [
  'Scholarship',
  'Blood Donation',
  'Government Scheme',
  'Jobs',
  'Internship',
  'Counselling',
  'Results',
  'Events',
];

const tickerFeedIds = [
  'LSF-20260920-000016',
  'LSF-20260921-000021',
  'LSF-20260920-000022',
  'LSF-20260920-000003',
  'LSF-20260919-000004',
  'LSF-20260918-000006',
];

function getCarouselSlides(): FeedPost[] {
  return carouselFeedIds
    .map((id) => allFeedPosts.find((p) => p.feedId === id))
    .filter((p): p is FeedPost => Boolean(p));
}

function getTickerItems(): FeedPost[] {
  return tickerFeedIds
    .map((id) => allFeedPosts.find((p) => p.feedId === id))
    .filter((p): p is FeedPost => Boolean(p));
}

export const FeedsDiscoveryHeader = memo(function FeedsDiscoveryHeader({
  onJumpToPost,
  onFilterKeyword,
  activeFilter,
  onOpenNotifications,
}: DiscoveryHeaderProps) {
  const router = useRouter();
  const slides = getCarouselSlides();
  const tickerItems = getTickerItems();
  const [searchOpen, setSearchOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const handleCarouselClick = useCallback((feedId: string) => {
    router.push(`/feeds/${feedId}`);
  }, [router]);

  return (
    <div className="ls-discovery-header">
      <div className="ls-discovery-scroll-content">
        <ImportantUpdatesCarousel slides={slides} onOpenDetail={handleCarouselClick} />
        <NotificationTicker items={tickerItems} onJumpToPost={onJumpToPost} />
        <TrendingRow
          keywords={trendingRow}
          onFilterKeyword={onFilterKeyword}
          activeFilter={activeFilter}
          onSeeMore={() => setSheetOpen(true)}
        />
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <TrendingSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onFilterKeyword={(kw) => {
          setSheetOpen(false);
          onFilterKeyword(kw);
        }}
        activeFilter={activeFilter}
      />

      <FilterSidebar
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        onFilterKeyword={(kw) => {
          setFilterOpen(false);
          onFilterKeyword(kw);
        }}
        activeFilter={activeFilter}
      />
    </div>
  );
});

export type FeedSortMode = 'latest' | 'trending' | 'unread';
export type DateFilter = 'all' | 'today' | 'yesterday' | 'this-month' | 'custom';

export interface CategoryFilterState {
  categories: string[];
  dateFilter: DateFilter;
  customDate: string;
}

export const FeedsTopBarOnly = memo(function FeedsTopBarOnly({
  onOpenNotifications,
  onFilterKeyword,
  activeFilter,
  sortMode = 'latest',
  onSortChange,
  visible = true,
  onCategoryFilterChange,
  categoryFilterState,
}: {
  onOpenNotifications: () => void;
  onFilterKeyword: (kw: string | null) => void;
  activeFilter: string | null;
  sortMode?: FeedSortMode;
  onSortChange?: (mode: FeedSortMode) => void;
  visible?: boolean;
  onCategoryFilterChange?: (state: CategoryFilterState) => void;
  categoryFilterState?: CategoryFilterState;
}) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [internalSort, setInternalSort] = useState<FeedSortMode>('latest');
  const currentSort = sortMode;
  const handleSortChange = onSortChange ?? setInternalSort;
  const pathname = usePathname();
  const isOnFeeds = pathname === '/feeds' || pathname.startsWith('/feeds/');

  return (
    <>
      {createPortal(
        <FeedsTopBar
          onOpenNotifications={onOpenNotifications}
          onOpenFilters={() => setFilterOpen(true)}
          onOpenLanguage={() => setLangOpen(true)}
          onOpenCategories={() => setCatOpen(true)}
          activeFilter={activeFilter}
          sortMode={currentSort}
          onSortChange={handleSortChange}
          visible={visible && isOnFeeds}
        />,
        document.body
      )}
      {createPortal(
        <FilterSidebar
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          onFilterKeyword={onFilterKeyword}
          activeFilter={activeFilter}
        />,
        document.body
      )}
      {createPortal(
        <CategorySidebar
          open={catOpen}
          onClose={() => setCatOpen(false)}
          onApply={(state) => {
            setCatOpen(false);
            onCategoryFilterChange?.(state);
          }}
          initialState={categoryFilterState}
        />,
        document.body
      )}
      <LanguageBottomSheet open={langOpen} onClose={() => setLangOpen(false)} />
    </>
  );
});

/* ===== Feeds Top Bar ===== */

function FeedsTopBar({
  onOpenNotifications,
  onOpenFilters,
  onOpenLanguage,
  onOpenCategories,
  activeFilter,
  sortMode,
  onSortChange,
  visible = true,
}: {
  onOpenNotifications: () => void;
  onOpenFilters: () => void;
  onOpenLanguage: () => void;
  onOpenCategories: () => void;
  activeFilter: string | null;
  sortMode: FeedSortMode;
  onSortChange: (mode: FeedSortMode) => void;
  visible?: boolean;
}) {
  const pills: { mode: FeedSortMode; label: string }[] = [
    { mode: 'latest', label: 'Latest' },
    { mode: 'trending', label: 'Trending' },
    { mode: 'unread', label: 'Unread' },
  ];
  const router = useRouter();
  return (
    <header className={`ls-feeds-topbar ${visible ? '' : 'ls-feeds-topbar--hidden'}`}>
      <button
        type="button"
        onClick={() => router.push('/create')}
        className="ls-feeds-topbar-btn ls-feeds-topbar-btn--create"
        aria-label="Create Post"
      >
        <Plus className="h-5 w-5" />
      </button>
      <div className="ls-feeds-topbar-pills">
        {pills.map((pill) => (
          <button
            key={pill.mode}
            type="button"
            className={`ls-feeds-topbar-pill ${sortMode === pill.mode ? 'ls-feeds-topbar-pill--active' : ''}`}
            onClick={() => onSortChange(pill.mode)}
          >
            {pill.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onOpenLanguage}
        className="ls-feeds-topbar-btn ls-feeds-topbar-btn--lang"
        aria-label="Change Language"
      >
        <Languages className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={onOpenCategories}
        className="ls-feeds-topbar-btn ls-feeds-topbar-btn--settings"
        aria-label="Categories"
      >
        <Settings className="h-5 w-5" />
      </button>
    </header>
  );
}

/* ===== Category Sidebar (right-to-left, 40% width, checkboxes + date picker) ===== */

const categoryList = [
  'Entertainment',
  'Education',
  'Health',
  'Community',
  'Government',
  'Announcements',
  'Jobs',
  'Opportunities',
  'Blood Donation',
  'Medical Camps',
  'Scholarships',
  'Volunteer',
];

function CategorySidebar({
  open,
  onClose,
  onApply,
  initialState,
}: {
  open: boolean;
  onClose: () => void;
  onApply: (state: CategoryFilterState) => void;
  initialState?: CategoryFilterState;
}) {
  const [selectedCats, setSelectedCats] = useState<string[]>(initialState?.categories ?? []);
  const [dateFilter, setDateFilter] = useState<DateFilter>(initialState?.dateFilter ?? 'all');
  const [customDate, setCustomDate] = useState<string>(initialState?.customDate ?? '');

  useEffect(() => {
    if (open) {
      setSelectedCats(initialState?.categories ?? []);
      setDateFilter(initialState?.dateFilter ?? 'all');
      setCustomDate(initialState?.customDate ?? '');
    }
  }, [open, initialState]);

  const allChecked = selectedCats.length === 0;

  const toggleAll = () => {
    if (allChecked) return;
    setSelectedCats([]);
  };

  const toggleCat = (cat: string) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const dateChips: { value: DateFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'this-month', label: 'This Month' },
  ];

  return (
    <>
      <div
        className={`ls-filter-overlay ${open ? 'ls-filter-overlay--open' : ''}`}
        onClick={onClose}
      />
      <aside className={`ls-cat-sidebar ${open ? 'ls-cat-sidebar--open' : ''}`}>
        <div className="ls-filter-sidebar-header">
          <h3 className="ls-filter-sidebar-title">Categories</h3>
          <button
            type="button"
            className="ls-filter-sidebar-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="ls-filter-sidebar-body scrollbar-hide">
          {/* Date Picker Section */}
          <div className="ls-cat-date-section">
            <div className="ls-cat-date-title">Pick a Date</div>
            <div className="ls-cat-date-options">
              {dateChips.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  className={`ls-cat-date-chip ${dateFilter === chip.value ? 'ls-cat-date-chip--active' : ''}`}
                  onClick={() => setDateFilter(chip.value)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <div className="ls-cat-date-input-row">
              <input
                type="date"
                className="ls-cat-date-input"
                value={customDate}
                onChange={(e) => {
                  setCustomDate(e.target.value);
                  setDateFilter('custom');
                }}
              />
              {dateFilter !== 'all' && (
                <button
                  type="button"
                  className="ls-cat-date-clear"
                  onClick={() => {
                    setDateFilter('all');
                    setCustomDate('');
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Checkboxes */}
          <button
            type="button"
            className="ls-cat-checkbox-row"
            onClick={toggleAll}
          >
            <span className={`ls-cat-checkbox ${allChecked ? 'ls-cat-checkbox--checked' : ''}`} />
            <span>All</span>
          </button>
          {categoryList.map((cat) => {
            const isChecked = selectedCats.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                className="ls-cat-checkbox-row"
                onClick={() => toggleCat(cat)}
              >
                <span className={`ls-cat-checkbox ${isChecked ? 'ls-cat-checkbox--checked' : ''}`} />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
        <div style={{ padding: '0.75rem', borderTop: '1px solid hsl(var(--border) / 0.3)', flexShrink: 0 }}>
          <button
            type="button"
            className="ls-lang-confirm-btn"
            style={{ width: '100%' }}
            onClick={() => onApply({ categories: selectedCats, dateFilter, customDate })}
          >
            Apply Filters
          </button>
        </div>
      </aside>
    </>
  );
}

/* ===== Filter Sidebar (right-to-left) ===== */

const filterCategories = [
  { label: 'All', value: null as string | null },
  { label: 'Announcements', value: 'Announcement' },
  { label: 'Blood Requests', value: 'Blood' },
  { label: 'Medical Camps', value: 'Medical Camp' },
  { label: 'Community Events', value: 'Community Event' },
  { label: 'Jobs', value: 'Jobs' },
  { label: 'Scholarships', value: 'Scholarships' },
  { label: 'Government Schemes', value: 'Government' },
  { label: 'Volunteer', value: 'Volunteer' },
  { label: 'Education', value: 'Education' },
  { label: 'Health', value: 'Health' },
];

function FilterSidebar({
  open,
  onClose,
  onFilterKeyword,
  activeFilter,
}: {
  open: boolean;
  onClose: () => void;
  onFilterKeyword: (kw: string | null) => void;
  activeFilter: string | null;
}) {
  return (
    <>
      <div
        className={`ls-filter-overlay ${open ? 'ls-filter-overlay--open' : ''}`}
        onClick={onClose}
      />
      <aside className={`ls-filter-sidebar ${open ? 'ls-filter-sidebar--open' : ''}`}>
        <div className="ls-filter-sidebar-header">
          <h3 className="ls-filter-sidebar-title">Filters</h3>
          <button
            type="button"
            className="ls-filter-sidebar-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="ls-filter-sidebar-body scrollbar-hide">
          {filterCategories.map((cat) => {
            const isActive = cat.value === null ? !activeFilter : activeFilter === cat.value;
            return (
              <button
                key={cat.label}
                type="button"
                className={`ls-filter-sidebar-item ${isActive ? 'ls-filter-sidebar-item--active' : ''}`}
                onClick={() => onFilterKeyword(cat.value)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}

/* ===== Important Updates Carousel ===== */

function ImportantUpdatesCarousel({
  slides,
  onOpenDetail,
}: {
  slides: FeedPost[];
  onOpenDetail: (feedId: string) => void;
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    timerRef.current = setInterval(next, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, next, slides.length]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    setPaused(false);
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -40) next();
    else if (dx > 40) prev();
  }, [next, prev]);

  if (slides.length === 0) return null;

  return (
    <div
      className="ls-feed-carousel"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="ls-feed-carousel-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <button
            key={slide.feedId}
            type="button"
            className="ls-feed-carousel-slide"
            onClick={() => onOpenDetail(slide.feedId)}
            aria-label={slide.title}
          >
            {slide.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={slide.image}
                alt={slide.title}
                className="ls-feed-carousel-img"
                loading="lazy"
              />
            )}
            <div className="ls-feed-carousel-overlay" />
            <div className="ls-feed-carousel-content">
              <span className="ls-feed-carousel-badge">{slide.categoryLabel}</span>
              <h3 className="ls-feed-carousel-title">{slide.title}</h3>
              <span className="ls-feed-carousel-cta">
                View Post
                <ChevronRight className="h-3 w-3" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {slides.length > 1 && (
        <div className="ls-feed-carousel-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`ls-feed-carousel-dot ${i === current ? 'ls-feed-carousel-dot--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== Notification Ticker ===== */

function NotificationTicker({
  items,
  onJumpToPost,
}: {
  items: FeedPost[];
  onJumpToPost: (feedId: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'enter' | 'pause' | 'exit'>('enter');

  useEffect(() => {
    if (items.length === 0) return;
    let enterTimer: ReturnType<typeof setTimeout>;
    let pauseTimer: ReturnType<typeof setTimeout>;
    let exitTimer: ReturnType<typeof setTimeout>;

    const cycle = () => {
      setPhase('enter');
      enterTimer = setTimeout(() => {
        setPhase('pause');
        pauseTimer = setTimeout(() => {
          setPhase('exit');
          exitTimer = setTimeout(() => {
            setIndex((prev) => (prev + 1) % items.length);
            cycle();
          }, 600);
        }, 2500);
      }, 600);
    };

    cycle();

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(pauseTimer);
      clearTimeout(exitTimer);
    };
  }, [items.length]);

  if (items.length === 0) return null;

  const item = items[index];

  return (
    <div className="ls-feed-ticker-bar">
      <span className="ls-feed-ticker-label">Updates</span>
      <div className="ls-feed-ticker-viewport">
        <button
          key={`${item.feedId}-${index}`}
          type="button"
          className={`ls-feed-ticker-item ls-feed-ticker-item--${phase}`}
          onClick={() => onJumpToPost(item.feedId)}
        >
          <span className="ls-feed-ticker-dot" />
          <span className="ls-feed-ticker-text">{item.title}</span>
        </button>
      </div>
    </div>
  );
}

/* ===== Trending Row (single horizontal row + See more) ===== */

function TrendingRow({
  keywords,
  onFilterKeyword,
  activeFilter,
  onSeeMore,
}: {
  keywords: string[];
  onFilterKeyword: (kw: string) => void;
  activeFilter: string | null;
  onSeeMore: () => void;
}) {
  return (
    <div className="ls-feed-trending-row">
      <div className="ls-feed-trending-header">
        <div className="ls-feed-trending-label">
          <Flame className="h-3.5 w-3.5 text-primary" />
          <span>Trending</span>
        </div>
        <button
          type="button"
          className="ls-feed-trending-seemore"
          onClick={onSeeMore}
        >
          See more
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>
      <div className="ls-feed-trending-scroll scrollbar-hide">
        {keywords.map((kw) => (
          <button
            key={kw}
            type="button"
            className={`ls-feed-trending-chip ${activeFilter === kw ? 'ls-feed-trending-chip--active' : ''}`}
            onClick={() => onFilterKeyword(kw)}
          >
            {kw}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ===== Trending Bottom Sheet (draggable) ===== */

function TrendingSheet({
  open,
  onClose,
  onFilterKeyword,
  activeFilter,
}: {
  open: boolean;
  onClose: () => void;
  onFilterKeyword: (kw: string) => void;
  activeFilter: string | null;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragStartY = useRef(0);
  const dragOffset = useRef(0);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    dragStartY.current = e.touches[0].clientY;
    dragOffset.current = 0;
    setIsDragging(true);
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return;
      const delta = e.touches[0].clientY - dragStartY.current;
      if (delta > 0) {
        dragOffset.current = delta;
        setDragY(delta);
      }
    },
    [isDragging]
  );

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    if (dragOffset.current > 100) {
      onClose();
    }
    setDragY(0);
    dragOffset.current = 0;
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="ls-trending-sheet-overlay" onClick={onClose}>
      <div
        ref={sheetRef}
        className="ls-trending-sheet"
        style={{
          transform: `translateY(${dragY}px)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="ls-trending-sheet-handle" />
        <div className="ls-trending-sheet-header">
          <h3 className="ls-trending-sheet-title">Discover Topics</h3>
          <button
            type="button"
            className="ls-trending-sheet-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="ls-trending-sheet-body scrollbar-hide">
          <SheetSection
            icon={<Flame className="h-3.5 w-3.5 text-primary" />}
            title="Trending Now"
            topics={sheetTrending}
            activeFilter={activeFilter}
            onSelect={onFilterKeyword}
          />
          <SheetSection
            icon={<Sparkles className="h-3.5 w-3.5 text-primary" />}
            title="Suggested For You"
            topics={sheetSuggested}
            activeFilter={activeFilter}
            onSelect={onFilterKeyword}
          />
          <SheetSection
            icon={<Search className="h-3.5 w-3.5 text-primary" />}
            title="Most Searched"
            topics={sheetMostSearched}
            activeFilter={activeFilter}
            onSelect={onFilterKeyword}
          />
        </div>
      </div>
    </div>
  );
}

function SheetSection({
  icon,
  title,
  topics,
  activeFilter,
  onSelect,
}: {
  icon: React.ReactNode;
  title: string;
  topics: string[];
  activeFilter: string | null;
  onSelect: (kw: string) => void;
}) {
  return (
    <div className="ls-trending-sheet-section">
      <div className="ls-trending-sheet-section-heading">
        {icon}
        <span>{title}</span>
      </div>
      <div className="ls-trending-sheet-chips">
        {topics.map((topic) => (
          <button
            key={topic}
            type="button"
            className={`ls-trending-sheet-chip ${activeFilter === topic ? 'ls-trending-sheet-chip--active' : ''}`}
            onClick={() => onSelect(topic)}
          >
            {topic}
          </button>
        ))}
      </div>
    </div>
  );
}

function LanguageBottomSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang, setLang } = useLanguage();
  const [pending, setPending] = useState<LanguageCode>(lang);

  useEffect(() => {
    if (open) setPending(lang);
  }, [open, lang]);

  if (!open) return null;

  const confirm = () => {
    setLang(pending);
    onClose();
  };

  return createPortal(
    <div className="ls-lang-overlay" onClick={onClose}>
      <div className="ls-lang-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="ls-lang-drag-handle" />
        <div className="ls-lang-header">
          <h2 className="ls-lang-title">Change Language</h2>
          <button
            type="button"
            onClick={onClose}
            className="ls-lang-close-btn"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="ls-lang-subtitle">Select your preferred language. This will update the entire app.</p>
        <div className="ls-lang-options">
          {languages.map((l) => {
            const isSelected = pending === l.code;
            const isCurrent = lang === l.code;
            return (
              <button
                key={l.code}
                type="button"
                onClick={() => setPending(l.code)}
                className={`ls-lang-option ${isSelected ? 'ls-lang-option--selected' : ''}`}
              >
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-foreground">{l.label}</p>
                  <p className="text-xs text-muted-foreground">{l.native}</p>
                </div>
                {isSelected && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
                {isCurrent && !isSelected && (
                  <span className="text-xs text-muted-foreground">Current</span>
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={confirm}
          className="ls-lang-confirm-btn"
        >
          Confirm
        </button>
      </div>
    </div>,
    document.body
  );
}
