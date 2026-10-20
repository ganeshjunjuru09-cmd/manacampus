'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronUp,
  Check,
  Plus,
  X,
  TrendingUp,
  TrendingDown,
  Minus,
  Info,
  Users,
  ArrowRight,
  GraduationCap,
  Search,
  SlidersHorizontal,
  RotateCcw,
  ChevronLeft,
  MapPin,
} from 'lucide-react';
import {
  institutionProfiles,
  institutionTypeLabels,
  type InstitutionProfile,
  type CourseDetail,
} from '@/lib/education-data';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  'OC (Open Category)',
  'BC-A',
  'BC-B',
  'BC-C',
  'BC-D',
  'BC-E',
  'SC',
  'ST',
  'EWS',
];

const CATEGORY_SEAT_SHARE: Record<string, number> = {
  'OC (Open Category)': 0.305,
  'BC-A': 0.07,
  'BC-B': 0.11,
  'BC-C': 0.04,
  'BC-D': 0.07,
  'BC-E': 0.04,
  'SC': 0.15,
  'ST': 0.06,
  'EWS': 0.10,
};

const EXAM_TYPES = [
  { label: 'AP EAPCET (EAMCET)', value: 'eapcet', typicalRange: [1, 150000] },
  { label: 'NEET-UG', value: 'neet', typicalRange: [1, 200000] },
  { label: 'AP ICET (MBA/MCA)', value: 'icet', typicalRange: [1, 50000] },
  { label: 'AP LAWCET', value: 'lawcet', typicalRange: [1, 10000] },
  { label: 'CLAT', value: 'clat', typicalRange: [1, 5000] },
];

const COURSE_CATEGORIES = [
  'All',
  'B.Tech',
  'MBBS',
  'B.Pharm',
  'Law',
  'BSc',
  'BBA',
  'Diploma',
  'M.Tech',
  'PhD',
];

interface SelectedOption {
  collegeId: string;
  courseIndex: number;
}

function getCourseIntake(course: CourseDetail): number {
  const n = parseInt(course.intake ?? '0', 10);
  return isNaN(n) ? 0 : n;
}

function predictSeat(
  rank: number,
  category: string,
  totalIntake: number,
  examType: string,
): { chance: 'high' | 'moderate' | 'low'; categorySeats: number; estimatedCutoffRank: number } {
  const share = CATEGORY_SEAT_SHARE[category] ?? 0.3;
  const categorySeats = Math.max(1, Math.round(totalIntake * share));
  const examInfo = EXAM_TYPES.find((e) => e.value === examType);
  const maxRank = examInfo?.typicalRange[1] ?? 150000;
  const estimatedCutoffRank = Math.round(categorySeats * (maxRank / (totalIntake > 0 ? totalIntake : 1)) * 0.85);

  let chance: 'high' | 'moderate' | 'low';
  if (rank <= estimatedCutoffRank * 0.6) chance = 'high';
  else if (rank <= estimatedCutoffRank) chance = 'moderate';
  else chance = 'low';

  return { chance, categorySeats, estimatedCutoffRank };
}

function getCollegeInitials(name: string): string {
  const words = name.replace(/[,().]/g, '').split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'CO';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function getCollegeColor(id: string): string {
  const colors = [
    'bg-blue-500/10 text-blue-600',
    'bg-emerald-500/10 text-emerald-600',
    'bg-violet-500/10 text-violet-600',
    'bg-amber-500/10 text-amber-600',
    'bg-rose-500/10 text-rose-600',
    'bg-cyan-500/10 text-cyan-600',
  ];
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash + id.charCodeAt(i)) % colors.length;
  return colors[hash];
}

export default function CounsellingPage() {
  const router = useRouter();
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [examType, setExamType] = useState(EXAM_TYPES[0].value);
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);
  const [hasPredicted, setHasPredicted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCollegeId, setExpandedCollegeId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'colleges' | 'mylist'>('colleges');
  const [showFilters, setShowFilters] = useState(false);
  const [activeCourseFilter, setActiveCourseFilter] = useState('All');
  const [showInfoSheet, setShowInfoSheet] = useState(false);
  const [showMyListSheet, setShowMyListSheet] = useState(false);

  const eligibleColleges = useMemo(() => {
    return institutionProfiles.filter((c) =>
      c.courses.some(
        (course) =>
          course.admissionMethod.toLowerCase().includes('counselling') ||
          course.admissionMethod.toLowerCase().includes('eapcet') ||
          course.admissionMethod.toLowerCase().includes('neet') ||
          course.admissionMethod.toLowerCase().includes('clat') ||
          course.admissionMethod.toLowerCase().includes('icet') ||
          course.admissionMethod.toLowerCase().includes('lawcet') ||
          course.admissionMethod.toLowerCase().includes('oamdc')
      )
    );
  }, []);

  const filteredColleges = useMemo(() => {
    let result = eligibleColleges;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) => c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)
      );
    }
    if (activeCourseFilter !== 'All') {
      result = result.filter((c) =>
        c.courses.some((course) =>
          course.degreeType.toLowerCase().includes(activeCourseFilter.toLowerCase().replace('.', ''))
        )
      );
    }
    return result;
  }, [eligibleColleges, searchQuery, activeCourseFilter]);

  const predictions = useMemo(() => {
    if (!hasPredicted || !rank || selectedOptions.length === 0) return [];
    const rankNum = parseInt(rank, 10);
    if (isNaN(rankNum)) return [];

    return selectedOptions
      .map((opt) => {
        const college = institutionProfiles.find((c) => c.id === opt.collegeId);
        if (!college) return null;
        const course = college.courses[opt.courseIndex];
        if (!course) return null;
        const intake = getCourseIntake(course);
        const result = predictSeat(rankNum, category, intake, examType);
        return { college, course, ...result, intake };
      })
      .filter((p): p is NonNullable<typeof p> => p !== null);
  }, [hasPredicted, rank, selectedOptions, category, examType]);

  const addOption = useCallback((collegeId: string, courseIndex: number) => {
    setSelectedOptions((prev) => {
      if (prev.some((o) => o.collegeId === collegeId && o.courseIndex === courseIndex)) return prev;
      return [...prev, { collegeId, courseIndex }];
    });
    setHasPredicted(false);
  }, []);

  const removeOption = useCallback((collegeId: string, courseIndex: number) => {
    setSelectedOptions((prev) => prev.filter((o) => !(o.collegeId === collegeId && o.courseIndex === courseIndex)));
    setHasPredicted(false);
  }, []);

  const handlePredict = useCallback(() => {
    if (rank && selectedOptions.length > 0) {
      setHasPredicted(true);
    }
  }, [rank, selectedOptions]);

  const reset = useCallback(() => {
    setRank('');
    setCategory(CATEGORIES[0]);
    setExamType(EXAM_TYPES[0].value);
    setSelectedOptions([]);
    setHasPredicted(false);
    setSearchQuery('');
    setExpandedCollegeId(null);
    setActiveCourseFilter('All');
  }, []);

  const isSelected = (collegeId: string, courseIndex: number) =>
    selectedOptions.some((o) => o.collegeId === collegeId && o.courseIndex === courseIndex);

  const canPredict = rank && selectedOptions.length > 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="ls-app-topbar">
        <button
          type="button"
          onClick={() => router.back()}
          className="ls-app-topbar-back"
          aria-label="Go back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
            <GraduationCap className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-[15px] font-bold text-foreground leading-tight">Counselling Predictor</h1>
            <p className="truncate text-[10px] text-muted-foreground leading-tight">Estimate admission chances by rank</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowInfoSheet(true)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted/40"
          aria-label="How it works"
        >
          <Info className="h-4 w-4" />
        </button>
      </header>

      <div className="ls-app-topbar-spacer" style={{ height: '8dvh' }} />

      {/* Profile Card */}
      <div className="px-3 pt-2">
        <div className="rounded-xl border border-border bg-white p-3 shadow-sm">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">Exam</label>
              <select
                value={examType}
                onChange={(e) => { setExamType(e.target.value); setHasPredicted(false); }}
                className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-[12px] font-medium text-foreground focus:border-blue-500/40 focus:outline-none"
              >
                {EXAM_TYPES.map((ex) => (
                  <option key={ex.value} value={ex.value}>{ex.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">Rank</label>
              <input
                type="number"
                value={rank}
                onChange={(e) => { setRank(e.target.value); setHasPredicted(false); }}
                placeholder="e.g. 12500"
                className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-[12px] font-medium text-foreground placeholder:text-muted-foreground/60 focus:border-blue-500/40 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-2">
            <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">Category</label>
            <select
              value={category}
              onChange={(e) => { setCategory(e.target.value); setHasPredicted(false); }}
              className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-[12px] font-medium text-foreground focus:border-blue-500/40 focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition hover:bg-muted/30"
            >
              <SlidersHorizontal className="h-3 w-3" />
              {showFilters ? 'Hide' : 'More'} Filters
              {showFilters ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>
            {(rank || selectedOptions.length > 0 || hasPredicted) && (
              <button
                type="button"
                onClick={reset}
                className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition hover:bg-muted/30"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          {showFilters && (
            <div className="mt-2.5 space-y-2 border-t border-border pt-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">District</label>
                  <select className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-[12px] font-medium text-foreground focus:border-blue-500/40 focus:outline-none">
                    <option>All Districts</option>
                    <option>Visakhapatnam</option>
                    <option>East Godavari</option>
                    <option>Chittoor</option>
                    <option>Guntur</option>
                    <option>Krishna</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">Institution Type</label>
                  <select className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-[12px] font-medium text-foreground focus:border-blue-500/40 focus:outline-none">
                    <option>All Types</option>
                    <option>Engineering</option>
                    <option>Medical</option>
                    <option>Law</option>
                    <option>Degree</option>
                    <option>Pharmacy</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-[8dvh] z-20 mt-2 border-b border-border bg-white/95 px-3 backdrop-blur-sm">
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('colleges')}
            className={cn(
              'relative px-3 py-2 text-[13px] font-semibold transition',
              activeTab === 'colleges' ? 'text-blue-600' : 'text-muted-foreground'
            )}
          >
            Add Colleges
            {selectedOptions.length > 0 && activeTab !== 'colleges' && (
              <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-500 px-1 text-[9px] font-bold text-white">
                {selectedOptions.length}
              </span>
            )}
            {activeTab === 'colleges' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-600" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mylist')}
            className={cn(
              'relative px-3 py-2 text-[13px] font-semibold transition',
              activeTab === 'mylist' ? 'text-blue-600' : 'text-muted-foreground'
            )}
          >
            My List
            {selectedOptions.length > 0 && (
              <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-500 px-1 text-[9px] font-bold text-white">
                {selectedOptions.length}
              </span>
            )}
            {activeTab === 'mylist' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-600" />
            )}
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'colleges' && (
        <div className="px-3 pt-2">
          {/* Search + Filter Row */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges..."
                className="w-full rounded-lg border border-border bg-white py-2 pl-8 pr-3 text-[12px] text-foreground placeholder:text-muted-foreground/60 focus:border-blue-500/40 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className="flex shrink-0 items-center justify-center rounded-lg border border-border bg-white px-3 text-muted-foreground transition hover:bg-muted/30"
              aria-label="Filters"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>

          {/* Course Category Chips */}
          <div className="mt-2 -mx-3 overflow-x-auto px-3 pb-1 scrollbar-hide">
            <div className="flex gap-1.5" style={{ width: 'max-content' }}>
              {COURSE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCourseFilter(cat)}
                  className={cn(
                    'whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold transition',
                    activeCourseFilter === cat
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-border bg-white text-muted-foreground hover:border-blue-300'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* College List */}
          <div className="mt-2 space-y-2 pb-32" data-scroll-container>
            {filteredColleges.map((college) => {
              const isExpanded = expandedCollegeId === college.id;
              const hasSelectableCourses = college.courses.some((c) => c.intake);
              if (!hasSelectableCourses) return null;
              const selectedCount = selectedOptions.filter((o) => o.collegeId === college.id).length;
              const initials = getCollegeInitials(college.name);
              const colorClass = getCollegeColor(college.id);

              return (
                <div key={college.id} className="rounded-xl border border-border bg-white shadow-sm">
                  <div className="flex items-stretch gap-0">
                    {/* Thumbnail */}
                    <div className={cn('flex w-12 shrink-0 items-center justify-center rounded-l-xl', colorClass)}>
                      <span className="text-[14px] font-bold">{initials}</span>
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1 px-2.5 py-2">
                      <button
                        type="button"
                        onClick={() => setExpandedCollegeId(isExpanded ? null : college.id)}
                        className="w-full text-left"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[12px] font-bold text-foreground">{college.name}</p>
                            <p className="truncate text-[10px] text-muted-foreground">
                              {institutionTypeLabels[college.type]} · {college.location}
                            </p>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                          )}
                        </div>

                        {/* Badges */}
                        <div className="mt-1 flex flex-wrap items-center gap-1">
                          {college.courses.slice(0, 3).filter((c) => c.intake).map((c, i) => (
                            <span key={i} className="rounded bg-muted/50 px-1.5 py-0.5 text-[8px] font-semibold text-muted-foreground">
                              {c.degreeType}
                            </span>
                          ))}
                          {college.courses.filter((c) => c.intake).length > 3 && (
                            <span className="rounded bg-muted/50 px-1.5 py-0.5 text-[8px] font-semibold text-muted-foreground">
                              +{college.courses.filter((c) => c.intake).length - 3}
                            </span>
                          )}
                          {selectedCount > 0 && (
                            <span className="rounded bg-blue-500/10 px-1.5 py-0.5 text-[8px] font-bold text-blue-600">
                              {selectedCount} added
                            </span>
                          )}
                        </div>
                      </button>

                      {/* Expanded Course List */}
                      {isExpanded && (
                        <div className="mt-2 space-y-1 border-t border-border/40 pt-2">
                          {college.courses.map((course, idx) => {
                            if (!course.intake) return null;
                            const selected = isSelected(college.id, idx);
                            return (
                              <div
                                key={idx}
                                className={cn(
                                  'flex items-center gap-2 rounded-lg px-2 py-1.5 transition',
                                  selected ? 'bg-blue-500/8' : 'bg-muted/20'
                                )}
                              >
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-[11px] font-medium text-foreground">{course.name}</p>
                                  <p className="text-[9px] text-muted-foreground">
                                    <Users className="mb-px inline h-2.5 w-2.5" /> {course.intake} seats · {course.degreeType}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!selected) addOption(college.id, idx);
                                  }}
                                  disabled={selected}
                                  className={cn(
                                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition active:scale-90',
                                    selected
                                      ? 'bg-blue-500 text-white'
                                      : 'bg-blue-500 text-white hover:bg-blue-600'
                                  )}
                                  aria-label={selected ? 'Added' : 'Add course'}
                                >
                                  {selected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredColleges.length === 0 && (
              <div className="py-8 text-center">
                <p className="text-[12px] text-muted-foreground">No colleges found</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground/70">Try a different search or filter</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* My List Tab */}
      {activeTab === 'mylist' && (
        <div className="px-3 pt-2 pb-32">
          {selectedOptions.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/30">
                <GraduationCap className="h-5 w-5 text-muted-foreground/50" />
              </div>
              <p className="text-[13px] font-semibold text-foreground">No colleges selected yet</p>
              <p className="text-[11px] text-muted-foreground">Add colleges from the &ldquo;Add Colleges&rdquo; tab to build your prediction list</p>
              <button
                type="button"
                onClick={() => setActiveTab('colleges')}
                className="mt-2 rounded-lg bg-blue-500 px-4 py-2 text-[12px] font-semibold text-white transition hover:bg-blue-600"
              >
                Browse Colleges
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {selectedOptions.map((opt) => {
                const college = institutionProfiles.find((c) => c.id === opt.collegeId);
                const course = college?.courses[opt.courseIndex];
                if (!college || !course) return null;
                const initials = getCollegeInitials(college.name);
                const colorClass = getCollegeColor(college.id);
                return (
                  <div key={`${opt.collegeId}-${opt.courseIndex}`} className="rounded-xl border border-border bg-white shadow-sm">
                    <div className="flex items-stretch gap-0">
                      <div className={cn('flex w-12 shrink-0 items-center justify-center rounded-l-xl', colorClass)}>
                        <span className="text-[14px] font-bold">{initials}</span>
                      </div>
                      <div className="min-w-0 flex-1 px-2.5 py-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[12px] font-bold text-foreground">{college.name}</p>
                            <p className="truncate text-[10px] text-muted-foreground">{course.name}</p>
                            <div className="mt-1 flex items-center gap-2 text-[9px] text-muted-foreground">
                              <span className="inline-flex items-center gap-0.5">
                                <MapPin className="h-2.5 w-2.5" /> {college.location}
                              </span>
                              <span className="inline-flex items-center gap-0.5">
                                <Users className="h-2.5 w-2.5" /> {course.intake} seats
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeOption(opt.collegeId, opt.courseIndex)}
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:bg-muted/30 active:scale-90"
                            aria-label="Remove from list"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Prediction Results */}
          {hasPredicted && predictions.length > 0 && (
            <div className="mt-4 space-y-2">
              <h3 className="text-[14px] font-bold text-foreground">Prediction Results</h3>
              {predictions.map((p) => (
                <PredictionCard
                  key={`${p.college.id}-${p.course.name}`}
                  prediction={p}
                  onViewDetails={() => router.push(`/student/colleges/${p.college.id}`)}
                />
              ))}
              <p className="pt-1 text-[9px] leading-tight text-muted-foreground/80">
                <Info className="mb-px inline h-2.5 w-2.5" /> Predictions are estimates based on seat availability and category distribution. Actual counselling results may vary.
              </p>
            </div>
          )}

          {hasPredicted && predictions.length === 0 && (
            <div className="mt-4 rounded-lg bg-muted/20 p-4 text-center text-[12px] text-muted-foreground">
              No valid predictions. Please check your inputs.
            </div>
          )}
        </div>
      )}

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-white/97 px-3 py-2.5 backdrop-blur-md"
        style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="mx-auto flex max-w-screen-md items-center gap-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-foreground">
              {selectedOptions.length > 0
                ? `${selectedOptions.length} college${selectedOptions.length > 1 ? 's' : ''} selected`
                : 'Select colleges to predict'}
            </p>
            <button
              type="button"
              onClick={() => setShowMyListSheet(true)}
              disabled={selectedOptions.length === 0}
              className="text-[10px] font-medium text-blue-600 transition disabled:text-muted-foreground/50"
            >
              View List →
            </button>
          </div>
          <button
            type="button"
            onClick={handlePredict}
            disabled={!canPredict}
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-[13px] font-bold transition active:scale-95',
              canPredict
                ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            )}
          >
            <GraduationCap className="h-4 w-4" />
            Predict My Colleges
          </button>
        </div>
      </div>

      {/* My List Bottom Sheet */}
      {showMyListSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={() => setShowMyListSheet(false)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-[430px] rounded-t-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: '75vh', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h3 className="text-[15px] font-bold text-foreground">My List ({selectedOptions.length})</h3>
              <button
                type="button"
                onClick={() => setShowMyListSheet(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted/30"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-y-auto px-3 py-2 space-y-2" style={{ maxHeight: 'calc(75vh - 3.5rem)' }}>
              {selectedOptions.length === 0 ? (
                <p className="py-8 text-center text-[12px] text-muted-foreground">No colleges selected yet</p>
              ) : (
                selectedOptions.map((opt) => {
                  const college = institutionProfiles.find((c) => c.id === opt.collegeId);
                  const course = college?.courses[opt.courseIndex];
                  if (!college || !course) return null;
                  const initials = getCollegeInitials(college.name);
                  const colorClass = getCollegeColor(college.id);
                  return (
                    <div key={`${opt.collegeId}-${opt.courseIndex}`} className="rounded-xl border border-border bg-white">
                      <div className="flex items-stretch gap-0">
                        <div className={cn('flex w-10 shrink-0 items-center justify-center rounded-l-xl', colorClass)}>
                          <span className="text-[12px] font-bold">{initials}</span>
                        </div>
                        <div className="min-w-0 flex-1 px-2.5 py-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[12px] font-bold text-foreground">{college.name}</p>
                              <p className="truncate text-[10px] text-muted-foreground">{course.name}</p>
                              <p className="text-[9px] text-muted-foreground">{course.intake} seats · {course.degreeType}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeOption(opt.collegeId, opt.courseIndex)}
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:bg-muted/30"
                              aria-label="Remove"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              {selectedOptions.length > 0 && (
                <button
                  type="button"
                  onClick={() => { setShowMyListSheet(false); setActiveTab('mylist'); }}
                  className="mt-2 w-full rounded-lg bg-blue-50 py-2 text-[12px] font-semibold text-blue-600 transition hover:bg-blue-100"
                >
                  Open Full List
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Info Bottom Sheet */}
      {showInfoSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={() => setShowInfoSheet(false)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-[430px] rounded-t-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h3 className="text-[15px] font-bold text-foreground">How It Works</h3>
              <button
                type="button"
                onClick={() => setShowInfoSheet(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted/30"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="px-4 py-3 space-y-3 text-[12px] leading-relaxed text-muted-foreground">
              <div>
                <p className="font-semibold text-foreground">1. Enter Your Details</p>
                <p>Select your exam type, enter your rank, and pick your category to get started.</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">2. Add Colleges</p>
                <p>Browse eligible colleges and add the courses you&rsquo;re interested in to your list.</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">3. Predict</p>
                <p>Tap &ldquo;Predict My Colleges&rdquo; to see your admission chances based on seat availability and category distribution.</p>
              </div>
              <div className="rounded-lg bg-amber-50 p-2.5 text-[11px] text-amber-700">
                <Info className="mb-px inline h-3 w-3" /> Predictions are estimates only. Actual counselling results may vary based on cutoffs, preferences, and seat matrix changes.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PredictionCard({
  prediction,
  onViewDetails,
}: {
  prediction: {
    college: InstitutionProfile;
    course: CourseDetail;
    chance: 'high' | 'moderate' | 'low';
    categorySeats: number;
    estimatedCutoffRank: number;
    intake: number;
  };
  onViewDetails: () => void;
}) {
  const { college, course, chance, categorySeats, estimatedCutoffRank, intake } = prediction;

  const chanceConfig = {
    high: { label: 'High Chance', icon: TrendingUp, bg: 'bg-emerald-500/10', text: 'text-emerald-600', border: 'border-emerald-500/20' },
    moderate: { label: 'Moderate', icon: Minus, bg: 'bg-amber-500/10', text: 'text-amber-600', border: 'border-amber-500/20' },
    low: { label: 'Low Chance', icon: TrendingDown, bg: 'bg-rose-500/10', text: 'text-rose-600', border: 'border-rose-500/20' },
  };
  const cfg = chanceConfig[chance];
  const ChanceIcon = cfg.icon;

  return (
    <div className={cn('rounded-xl border p-3', cfg.border, cfg.bg)}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-foreground">{college.name}</p>
          <p className="truncate text-[11px] text-muted-foreground">{course.name}</p>
        </div>
        <span className={cn('inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold', cfg.text)}>
          <ChanceIcon className="h-3 w-3" />
          {cfg.label}
        </span>
      </div>

      <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[10px]">
        <div className="rounded-md bg-white/70 px-2 py-1.5">
          <p className="text-muted-foreground">Total Seats</p>
          <p className="font-bold text-foreground">{intake}</p>
        </div>
        <div className="rounded-md bg-white/70 px-2 py-1.5">
          <p className="text-muted-foreground">Category Seats</p>
          <p className="font-bold text-foreground">{categorySeats}</p>
        </div>
        <div className="rounded-md bg-white/70 px-2 py-1.5">
          <p className="text-muted-foreground">Est. Cutoff</p>
          <p className="font-bold text-foreground">{estimatedCutoffRank.toLocaleString()}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onViewDetails}
        className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-lg border border-border bg-white py-2 text-[11px] font-semibold text-blue-600 transition hover:bg-blue-50"
      >
        View Full Details
        <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}
