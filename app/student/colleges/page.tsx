'use client';

import { useState, useMemo, useCallback } from 'react';
import {
  Search,
  MapPin,
  ArrowRight,
  GraduationCap,
  Building2,
  Filter,
  X,
  Hash,
  Users,
  Calendar,
  Globe,
  Clock,
  BookOpen,
  Info,
  SlidersHorizontal,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/layout/page-header';
import { TrustBadge } from '@/components/trust/trust-badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import {
  institutionProfiles,
  institutionTypeLabels,
  apDistricts,
  type InstitutionProfile,
} from '@/lib/education-data';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 8;

const COURSE_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Engineering', value: 'engineering' },
  { label: 'Degree', value: 'degree' },
  { label: 'University', value: 'university' },
  { label: 'Medical', value: 'medical' },
  { label: 'Law', value: 'law' },
  { label: 'Pharmacy', value: 'pharmacy' },
  { label: 'Polytechnic', value: 'polytechnic' },
];

export default function CollegesPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('All Districts');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [sheetCollege, setSheetCollege] = useState<InstitutionProfile | null>(null);

  const filteredColleges = useMemo(() => {
    let result = institutionProfiles;
    if (courseFilter !== 'all') result = result.filter((c) => c.type === courseFilter);
    if (districtFilter !== 'All Districts') result = result.filter((c) => c.district === districtFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.institutionCode ?? '').toLowerCase().includes(q) ||
          (c.oamdcCode ?? '').toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          c.district.toLowerCase().includes(q) ||
          (c.affiliation.affiliatedUniversity ?? '').toLowerCase().includes(q)
      );
    }
    return result.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
  }, [query, courseFilter, districtFilter]);

  const visibleColleges = filteredColleges.slice(0, visibleCount);
  const hasMore = visibleCount < filteredColleges.length;
  const activeFilterCount = (courseFilter !== 'all' ? 1 : 0) + (districtFilter !== 'All Districts' ? 1 : 0);

  const loadMore = useCallback(() => setVisibleCount((p) => p + PAGE_SIZE), []);
  const resetFilters = () => { setQuery(''); setCourseFilter('all'); setDistrictFilter('All Districts'); };
  const openSheet = useCallback((c: InstitutionProfile) => setSheetCollege(c), []);
  const closeSheet = useCallback(() => setSheetCollege(null), []);
  const goToDetail = useCallback(() => {
    if (sheetCollege) router.push(`/student/colleges/${sheetCollege.id}`);
  }, [router, sheetCollege]);

  return (
    <>
      <PageHeader title="Colleges & Universities" teluguTitle="కళాశాలలు" />

      <div className="mx-auto max-w-screen-xl px-3 py-3 sm:px-6 lg:px-8">
        {/* Search + Filter toggle */}
        <div className="sticky top-0 z-20 -mx-3 mb-3 bg-background/95 px-3 py-2 backdrop-blur-sm sm:mx-0 sm:px-0">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setVisibleCount(PAGE_SIZE); }}
                placeholder="Search by name or code..."
                className="w-full rounded-lg border border-border bg-card py-2.5 pl-9 pr-3 text-[13px] text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/10"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-medium transition',
                showFilters || activeFilterCount > 0
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/30'
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {activeFilterCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Inline filter chips */}
          {showFilters && (
            <div className="mt-2 space-y-2.5 rounded-lg border border-border bg-card p-3">
              <div className="flex flex-wrap gap-1.5">
                {COURSE_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => { setCourseFilter(f.value); setVisibleCount(PAGE_SIZE); }}
                    className={cn(
                      'rounded-full border px-2.5 py-1 text-[11px] font-medium transition',
                      courseFilter === f.value
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-muted-foreground hover:border-primary/30'
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <select
                  value={districtFilter}
                  onChange={(e) => { setDistrictFilter(e.target.value); setVisibleCount(PAGE_SIZE); }}
                  className="flex-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground focus:border-primary/40 focus:outline-none"
                >
                  {apDistricts.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              {activeFilterCount > 0 && (
                <button type="button" onClick={resetFilters} className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground">
                  <X className="h-3 w-3" /> Clear filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Results count */}
        <p className="mb-2.5 text-[11px] text-muted-foreground">
          <span className="font-semibold text-foreground">{filteredColleges.length}</span> result{filteredColleges.length !== 1 ? 's' : ''}
        </p>

        {/* Cards */}
        {visibleColleges.length > 0 ? (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleColleges.map((c) => <CollegeCard key={c.id} college={c} onClick={() => openSheet(c)} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/40">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-[13px] font-medium text-foreground">No colleges found</p>
            <button type="button" onClick={resetFilters} className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary/30">
              Reset filters
            </button>
          </div>
        )}

        {hasMore && (
          <div className="mt-4 flex justify-center">
            <button type="button" onClick={loadMore} className="rounded-lg border border-border bg-card px-5 py-2 text-[13px] font-medium text-foreground transition hover:border-primary/30 hover:bg-primary/5">
              Load more ({filteredColleges.length - visibleCount})
            </button>
          </div>
        )}
      </div>

      {/* Courses bottom sheet */}
      <Sheet open={!!sheetCollege} onOpenChange={(open) => { if (!open) closeSheet(); }}>
        <SheetContent side="bottom" showDefaultClose={false} showDragHandle onDismissDrag={closeSheet} className="max-h-[85vh] p-0">
          {sheetCollege && <CoursesSheetContent college={sheetCollege} onClose={closeSheet} onMoreInfo={goToDetail} />}
        </SheetContent>
      </Sheet>
    </>
  );
}

// ===== Compact College Card =====
function CollegeCard({ college, onClick }: { college: InstitutionProfile; onClick: () => void }) {
  const totalSeats = college.seatsAvailable
    ? college.seatsAvailable
    : college.courses.reduce((sum, c) => {
        const n = parseInt(c.intake ?? '0', 10);
        return sum + (isNaN(n) ? 0 : n);
      }, 0);

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
      className="group flex cursor-pointer gap-3 rounded-xl border border-border bg-card p-3 transition-all duration-200 hover:border-primary/30 hover:shadow-md active:scale-[0.99]"
    >
      {/* Thumbnail */}
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
        {college.imageUrl ? (
          <img src={college.imageUrl} alt={college.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Building2 className="h-6 w-6 text-primary/30" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-[13px] font-bold leading-tight text-foreground transition-colors group-hover:text-primary">
            {college.name}
          </h3>
          <TrustBadge type={college.trustBadge} size="sm" />
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-0.5">
            <MapPin className="h-2.5 w-2.5" />
            {college.location}
          </span>
          {college.institutionCode && (
            <span className="inline-flex items-center gap-0.5">
              <Hash className="h-2.5 w-2.5" />
              {college.institutionCode}
            </span>
          )}
          <span className="rounded bg-muted/60 px-1 py-px font-medium text-muted-foreground">
            {institutionTypeLabels[college.type]}
          </span>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-0.5 pt-0.5 text-[10px]">
          {college.affiliation.affiliatedUniversity && (
            <span className="text-muted-foreground">
              <span className="text-foreground/50">Affiliated:</span>{' '}
              <span className="font-medium text-foreground/70">{college.affiliation.affiliatedUniversity}</span>
            </span>
          )}
          {totalSeats > 0 && (
            <span className="inline-flex items-center gap-0.5 text-muted-foreground">
              <Users className="h-2.5 w-2.5 text-success/60" />
              <span className="font-medium text-foreground/70">{totalSeats.toLocaleString()}</span>
            </span>
          )}
          {college.established && (
            <span className="inline-flex items-center gap-0.5 text-muted-foreground">
              <Calendar className="h-2.5 w-2.5" />
              <span className="font-medium text-foreground/70">{college.established}</span>
            </span>
          )}
        </div>
      </div>

      <ArrowRight className="h-4 w-4 shrink-0 self-center text-muted-foreground/50 transition-all group-hover:text-primary group-hover:translate-x-0.5" />
    </div>
  );
}

// ===== Courses Sheet =====
function CoursesSheetContent({ college, onClose, onMoreInfo }: {
  college: InstitutionProfile;
  onClose: () => void;
  onMoreInfo: () => void;
}) {
  const totalSeats = college.seatsAvailable
    ? college.seatsAvailable
    : college.courses.reduce((sum, c) => {
        const n = parseInt(c.intake ?? '0', 10);
        return sum + (isNaN(n) ? 0 : n);
      }, 0);

  return (
    <div className="flex flex-col" style={{ maxHeight: '85vh' }}>
      <SheetHeader className="px-4 pt-2 pb-2.5 text-left">
        <div className="flex items-start gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Building2 className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0 flex-1">
            <SheetTitle className="text-[15px] font-bold leading-snug text-foreground">{college.name}</SheetTitle>
            <SheetDescription className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px]">
              <span className="inline-flex items-center gap-0.5"><MapPin className="h-2.5 w-2.5" />{college.location}, {college.district}</span>
              {college.institutionCode && <span className="inline-flex items-center gap-0.5"><Hash className="h-2.5 w-2.5" />{college.institutionCode}</span>}
            </SheetDescription>
          </div>
          <button type="button" onClick={onClose} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground" aria-label="Close">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
            <BookOpen className="h-2.5 w-2.5" />{college.courses.length} courses
          </span>
          {totalSeats > 0 && (
            <span className="inline-flex items-center gap-1 rounded-md bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
              <Users className="h-2.5 w-2.5" />{totalSeats.toLocaleString()} seats
            </span>
          )}
          {college.affiliation.affiliatedUniversity && (
            <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{college.affiliation.affiliatedUniversity}</span>
          )}
        </div>
      </SheetHeader>

      <div className="flex-1 overflow-y-auto px-4 pb-2.5" data-scroll-container>
        <div className="space-y-2">
          {college.courses.map((course, i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-2.5">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-[13px] font-semibold leading-tight text-foreground">{course.name}</h4>
                <span className="shrink-0 rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">{course.degreeType}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-muted-foreground">
                <span className="inline-flex items-center gap-0.5"><Clock className="h-2.5 w-2.5" />{course.duration}</span>
                {course.intake && <span className="inline-flex items-center gap-0.5"><Users className="h-2.5 w-2.5" />{course.intake}</span>}
                <span className="inline-flex items-center gap-0.5"><GraduationCap className="h-2.5 w-2.5" />{course.admissionMethod}</span>
              </div>
              <p className="mt-1 text-[10px] text-muted-foreground">
                <span className="font-medium text-foreground/50">Eligibility: </span>{course.eligibility}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
        <button type="button" onClick={onMoreInfo} className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary py-2.5 text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90 active:scale-[0.99]">
          <Info className="h-3.5 w-3.5" />
          Click for more information
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
