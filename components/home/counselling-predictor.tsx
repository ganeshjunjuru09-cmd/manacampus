'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Target,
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

export function CounsellingPredictor() {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [examType, setExamType] = useState(EXAM_TYPES[0].value);
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);
  const [showSelector, setShowSelector] = useState(false);
  const [hasPredicted, setHasPredicted] = useState(false);

  const eligibleColleges = useMemo(() => {
    return institutionProfiles.filter((c) =>
      c.courses.some((course) => course.admissionMethod.toLowerCase().includes('counselling') || course.admissionMethod.toLowerCase().includes('eapcet') || course.admissionMethod.toLowerCase().includes('neet') || course.admissionMethod.toLowerCase().includes('clat') || course.admissionMethod.toLowerCase().includes('icet') || course.admissionMethod.toLowerCase().includes('lawcet') || course.admissionMethod.toLowerCase().includes('oamdc'))
    );
  }, []);

  const predictions = useMemo(() => {
    if (!hasPredicted || !rank || selectedOptions.length === 0) return [];
    const rankNum = parseInt(rank, 10);
    if (isNaN(rankNum)) return [];

    return selectedOptions.map((opt) => {
      const college = institutionProfiles.find((c) => c.id === opt.collegeId);
      if (!college) return null;
      const course = college.courses[opt.courseIndex];
      if (!course) return null;
      const intake = getCourseIntake(course);
      const result = predictSeat(rankNum, category, intake, examType);
      return { college, course, ...result, intake };
    }).filter((p): p is NonNullable<typeof p> => p !== null);
  }, [hasPredicted, rank, selectedOptions, category, examType]);

  const addOption = useCallback((collegeId: string, courseIndex: number) => {
    setSelectedOptions((prev) => {
      if (prev.some((o) => o.collegeId === collegeId && o.courseIndex === courseIndex)) return prev;
      return [...prev, { collegeId, courseIndex }];
    });
  }, []);

  const removeOption = useCallback((collegeId: string, courseIndex: number) => {
    setSelectedOptions((prev) => prev.filter((o) => !(o.collegeId === collegeId && o.courseIndex === courseIndex)));
  }, []);

  const handlePredict = useCallback(() => {
    if (rank && selectedOptions.length > 0) {
      setHasPredicted(true);
      setExpanded(true);
    }
  }, [rank, selectedOptions]);

  const reset = useCallback(() => {
    setRank('');
    setCategory(CATEGORIES[0]);
    setExamType(EXAM_TYPES[0].value);
    setSelectedOptions([]);
    setHasPredicted(false);
    setShowSelector(false);
  }, []);

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Header — always visible */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center gap-2.5 p-3 text-left transition hover:bg-muted/20"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Target className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[13px] font-bold text-foreground">Counselling Predictor</h3>
          <p className="truncate text-[10px] text-muted-foreground">Predict college admission chances by rank & category</p>
        </div>
        {expanded ? <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="border-t border-border p-3 space-y-3">
          {/* Input row */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">Exam Type</label>
              <select
                value={examType}
                onChange={(e) => setExamType(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-[12px] font-medium text-foreground focus:border-primary/40 focus:outline-none"
              >
                {EXAM_TYPES.map((ex) => <option key={ex.value} value={ex.value}>{ex.label}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">Your Rank</label>
              <input
                type="number"
                value={rank}
                onChange={(e) => { setRank(e.target.value); setHasPredicted(false); }}
                placeholder="e.g. 12500"
                className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-[12px] font-medium text-foreground placeholder:text-muted-foreground/60 focus:border-primary/40 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[10px] font-semibold text-muted-foreground">Category</label>
            <select
              value={category}
              onChange={(e) => { setCategory(e.target.value); setHasPredicted(false); }}
              className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-[12px] font-medium text-foreground focus:border-primary/40 focus:outline-none"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Selected options list */}
          {selectedOptions.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[10px] font-semibold text-muted-foreground">Selected Colleges & Courses ({selectedOptions.length})</p>
              {selectedOptions.map((opt) => {
                const college = institutionProfiles.find((c) => c.id === opt.collegeId);
                const course = college?.courses[opt.courseIndex];
                if (!college || !course) return null;
                return (
                  <div key={`${opt.collegeId}-${opt.courseIndex}`} className="flex items-center gap-2 rounded-lg border border-border bg-muted/20 px-2.5 py-1.5">
                    <GraduationCap className="h-3 w-3 shrink-0 text-primary/60" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-foreground">{college.name}</p>
                      <p className="truncate text-[10px] text-muted-foreground">{course.name} · {course.intake || 'N/A'} seats</p>
                    </div>
                    <button type="button" onClick={() => removeOption(opt.collegeId, opt.courseIndex)} className="shrink-0 rounded p-0.5 text-muted-foreground hover:text-foreground" aria-label="Remove">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Add college/course selector */}
          {showSelector ? (
            <CollegeCourseSelector
              colleges={eligibleColleges}
              onAdd={addOption}
              onClose={() => setShowSelector(false)}
              selectedOptions={selectedOptions}
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowSelector(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border py-2 text-[11px] font-medium text-muted-foreground transition hover:border-primary/30 hover:text-primary"
            >
              <Plus className="h-3 w-3" />
              Add College & Course
            </button>
          )}

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePredict}
              disabled={!rank || selectedOptions.length === 0}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90 active:scale-[0.99] disabled:opacity-40 disabled:pointer-events-none"
            >
              <Target className="h-3.5 w-3.5" />
              Predict
            </button>
            {(hasPredicted || selectedOptions.length > 0 || rank) && (
              <button type="button" onClick={reset} className="rounded-lg border border-border px-3 py-2 text-[12px] font-medium text-muted-foreground transition hover:text-foreground">
                Reset
              </button>
            )}
          </div>

          {/* Results */}
          {hasPredicted && predictions.length > 0 && (
            <div className="space-y-2 border-t border-border pt-2.5">
              <p className="text-[10px] font-semibold text-muted-foreground">Prediction Results</p>
              {predictions.map((p) => (
                <PredictionCard key={`${p.college.id}-${p.course.name}`} prediction={p} />
              ))}
              <p className="pt-1 text-[9px] leading-tight text-muted-foreground/80">
                <Info className="mb-px inline h-2.5 w-2.5" /> Predictions are estimates based on seat availability and category distribution. Actual counselling results may vary.
              </p>
            </div>
          )}

          {hasPredicted && predictions.length === 0 && (
            <div className="rounded-lg bg-muted/20 p-3 text-center text-[11px] text-muted-foreground">
              No valid predictions. Please check your inputs.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PredictionCard({ prediction }: {
  prediction: {
    college: InstitutionProfile;
    course: CourseDetail;
    chance: 'high' | 'moderate' | 'low';
    categorySeats: number;
    estimatedCutoffRank: number;
    intake: number;
  };
}) {
  const router = useRouter();
  const { college, course, chance, categorySeats, estimatedCutoffRank, intake } = prediction;

  const chanceConfig = {
    high: { label: 'High Chance', icon: TrendingUp, bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' },
    moderate: { label: 'Moderate', icon: Minus, bg: 'bg-amber-500/10', text: 'text-amber-600', border: 'border-amber-500/20' },
    low: { label: 'Low Chance', icon: TrendingDown, bg: 'bg-rose-500/10', text: 'text-rose-600', border: 'border-rose-500/20' },
  };
  const cfg = chanceConfig[chance];
  const ChanceIcon = cfg.icon;

  return (
    <div className={cn('rounded-lg border p-2.5', cfg.border, cfg.bg)}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold text-foreground">{college.name}</p>
          <p className="truncate text-[10px] text-muted-foreground">{course.name}</p>
        </div>
        <span className={cn('inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold', cfg.text)}>
          <ChanceIcon className="h-3 w-3" />
          {cfg.label}
        </span>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5 text-[10px]">
        <div className="rounded-md bg-background/60 px-2 py-1">
          <p className="text-muted-foreground">Total Seats</p>
          <p className="font-bold text-foreground">{intake}</p>
        </div>
        <div className="rounded-md bg-background/60 px-2 py-1">
          <p className="text-muted-foreground">Category Seats</p>
          <p className="font-bold text-foreground">{categorySeats}</p>
        </div>
        <div className="rounded-md bg-background/60 px-2 py-1">
          <p className="text-muted-foreground">Est. Cutoff</p>
          <p className="font-bold text-foreground">{estimatedCutoffRank.toLocaleString()}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => router.push(`/student/colleges/${college.id}`)}
        className="mt-2 flex w-full items-center justify-center gap-1 rounded-md border border-border bg-background py-1.5 text-[10px] font-semibold text-primary transition hover:bg-primary/5"
      >
        View Full Details
        <ArrowRight className="h-2.5 w-2.5" />
      </button>
    </div>
  );
}

function CollegeCourseSelector({
  colleges,
  onAdd,
  onClose,
  selectedOptions,
}: {
  colleges: InstitutionProfile[];
  onAdd: (collegeId: string, courseIndex: number) => void;
  onClose: () => void;
  selectedOptions: SelectedOption[];
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCollegeId, setExpandedCollegeId] = useState<string | null>(null);

  const filteredColleges = useMemo(() => {
    if (!searchQuery.trim()) return colleges;
    const q = searchQuery.toLowerCase();
    return colleges.filter((c) => c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q));
  }, [colleges, searchQuery]);

  const isSelected = (collegeId: string, courseIndex: number) =>
    selectedOptions.some((o) => o.collegeId === collegeId && o.courseIndex === courseIndex);

  return (
    <div className="rounded-lg border border-border bg-muted/20 p-2.5 space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-muted-foreground">Select Colleges & Courses</p>
        <button type="button" onClick={onClose} className="rounded p-0.5 text-muted-foreground hover:text-foreground">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search college..."
        className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-[11px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary/40 focus:outline-none"
      />

      <div className="max-h-48 space-y-1 overflow-y-auto" data-scroll-container>
        {filteredColleges.map((college) => {
          const isExpanded = expandedCollegeId === college.id;
          const hasSelectableCourses = college.courses.some((c) => c.intake);
          if (!hasSelectableCourses) return null;

          return (
            <div key={college.id} className="rounded-md border border-border bg-background">
              <button
                type="button"
                onClick={() => setExpandedCollegeId(isExpanded ? null : college.id)}
                className="flex w-full items-center gap-2 px-2.5 py-2 text-left"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-foreground">{college.name}</p>
                  <p className="truncate text-[9px] text-muted-foreground">{institutionTypeLabels[college.type]} · {college.location}</p>
                </div>
                {isExpanded ? <ChevronUp className="h-3 w-3 shrink-0 text-muted-foreground" /> : <ChevronDown className="h-3 w-3 shrink-0 text-muted-foreground" />}
              </button>

              {isExpanded && (
                <div className="border-t border-border p-1.5 space-y-1">
                  {college.courses.map((course, idx) => {
                    if (!course.intake) return null;
                    const selected = isSelected(college.id, idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (!selected) onAdd(college.id, idx);
                        }}
                        disabled={selected}
                        className={cn(
                          'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition',
                          selected ? 'bg-primary/10' : 'hover:bg-muted/40'
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-medium text-foreground">{course.name}</p>
                          <p className="text-[9px] text-muted-foreground">
                            <Users className="mb-px inline h-2.5 w-2.5" /> {course.intake} seats · {course.degreeType}
                          </p>
                        </div>
                        {selected ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                        ) : (
                          <Plus className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        {filteredColleges.length === 0 && (
          <p className="py-3 text-center text-[10px] text-muted-foreground">No colleges found</p>
        )}
      </div>
    </div>
  );
}
