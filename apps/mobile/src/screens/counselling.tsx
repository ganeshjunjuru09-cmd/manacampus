// Mirrors app/student/counselling/page.tsx from the website — Counselling
// Predictor: exam/rank/category profile card, Add Colleges / My List tabs,
// college cards with selectable courses, and deterministic seat predictions.
// Light-only, blue accent (#2563eb) on white cards, like the web page.
import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';
import {
  institutionProfiles,
  institutionTypeLabels,
  type InstitutionProfile,
  type CourseDetail,
} from '@/data/education-data';

// ===== Deterministic logic copied verbatim from the web page =====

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

// Web tailwind classes from getCollegeColor translated to hex pairs
// (bg-*-500/10 + text-*-600), same hash order.
const COLLEGE_COLORS: { bg: string; text: string }[] = [
  { bg: 'rgba(59,130,246,0.1)', text: '#2563eb' },   // blue
  { bg: 'rgba(16,185,129,0.1)', text: '#059669' },   // emerald
  { bg: 'rgba(139,92,246,0.1)', text: '#7c3aed' },   // violet
  { bg: 'rgba(245,158,11,0.1)', text: '#d97706' },   // amber
  { bg: 'rgba(244,63,94,0.1)', text: '#e11d48' },    // rose
  { bg: 'rgba(6,182,212,0.1)', text: '#0891b2' },    // cyan
];

function getCollegeColor(id: string): { bg: string; text: string } {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash + id.charCodeAt(i)) % COLLEGE_COLORS.length;
  return COLLEGE_COLORS[hash];
}

function getCollegeInitials(name: string): string {
  const words = name.replace(/[,().]/g, '').split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'CO';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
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

// ===== Web palette (light-only page) =====
const WEB = {
  blue500: '#3b82f6',
  blue600: '#2563eb',
  blue700: '#1d4ed8',
  foreground: '#1F1F1F',
  mutedForeground: '#6B6B6B',
  border: '#E5E5E5',
  muted: '#F0F0F0',
  emerald: '#059669',
  amber: '#d97706',
  rose: '#e11d48',
};

interface SelectedOption {
  collegeId: string;
  courseIndex: number;
}

// Compact <select> equivalent: a bordered Pressable that opens a Modal list.
function Select({
  value,
  options,
  onChange,
}: {
  value: string;
  options: { label: string; value: string }[];
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value);
  return (
    <>
      <Pressable style={styles.selectBtn} onPress={() => setOpen(true)}>
        <Text style={styles.selectValue} numberOfLines={1}>{current?.label ?? value}</Text>
        <Ionicons name="chevron-down" size={12} color={WEB.mutedForeground} />
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.sheetOverlay} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation?.()}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Select an option</Text>
              <Pressable hitSlop={8} onPress={() => setOpen(false)}>
                <Ionicons name="close" size={18} color={WEB.mutedForeground} />
              </Pressable>
            </View>
            <FlatList
              data={options}
              keyExtractor={(o) => o.value}
              style={styles.sheetList}
              renderItem={({ item }) => (
                <Pressable
                  style={[styles.sheetOption, item.value === value && styles.sheetOptionActive]}
                  onPress={() => {
                    onChange(item.value);
                    setOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.sheetOptionText,
                      item.value === value && { color: WEB.blue600, fontWeight: '700' },
                    ]}
                    numberOfLines={1}
                  >
                    {item.label}
                  </Text>
                  {item.value === value && (
                    <Ionicons name="checkmark" size={14} color={WEB.blue600} />
                  )}
                </Pressable>
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function FieldLabel({ children }: { children: string }) {
  return <Text style={styles.fieldLabel}>{children}</Text>;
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
    high: { label: 'High Chance', icon: 'trending-up' as const, bg: 'rgba(16,185,129,0.1)', text: WEB.emerald, border: 'rgba(16,185,129,0.2)' },
    moderate: { label: 'Moderate', icon: 'remove' as const, bg: 'rgba(245,158,11,0.1)', text: WEB.amber, border: 'rgba(245,158,11,0.2)' },
    low: { label: 'Low Chance', icon: 'trending-down' as const, bg: 'rgba(244,63,94,0.1)', text: WEB.rose, border: 'rgba(244,63,94,0.2)' },
  };
  const cfg = chanceConfig[chance];

  return (
    <View style={[styles.predCard, { borderColor: cfg.border, backgroundColor: cfg.bg }]}>
      <View style={styles.predTop}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.predCollege} numberOfLines={1}>{college.name}</Text>
          <Text style={styles.predCourse} numberOfLines={1}>{course.name}</Text>
        </View>
        <View style={styles.chanceBadge}>
          <Ionicons name={cfg.icon} size={12} color={cfg.text} />
          <Text style={[styles.chanceBadgeText, { color: cfg.text }]}>{cfg.label}</Text>
        </View>
      </View>

      <View style={styles.predStatsRow}>
        <View style={styles.predStat}>
          <Text style={styles.predStatLabel}>Total Seats</Text>
          <Text style={styles.predStatValue}>{intake}</Text>
        </View>
        <View style={styles.predStat}>
          <Text style={styles.predStatLabel}>Category Seats</Text>
          <Text style={styles.predStatValue}>{categorySeats}</Text>
        </View>
        <View style={styles.predStat}>
          <Text style={styles.predStatLabel}>Est. Cutoff</Text>
          <Text style={styles.predStatValue}>{estimatedCutoffRank.toLocaleString()}</Text>
        </View>
      </View>

      <Pressable style={styles.predDetailsBtn} onPress={onViewDetails}>
        <Text style={styles.predDetailsText}>View Full Details</Text>
        <Ionicons name="arrow-forward" size={12} color={WEB.blue600} />
      </Pressable>
    </View>
  );
}

export function CounsellingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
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
  // Web's More Filters selects are display-only (they never filter); keep
  // local state so the pickers behave, mirroring the web page.
  const [districtFilter, setDistrictFilter] = useState('All Districts');
  const [institutionTypeFilter, setInstitutionTypeFilter] = useState('All Types');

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

  const canPredict = !!(rank && selectedOptions.length > 0);

  const viewDetails = (college: InstitutionProfile) => {
    // Web pushes /student/colleges/[id]; that route doesn't exist in the
    // mobile app, so open the college website, else the institutions list.
    if (college.website) {
      Linking.openURL(college.website).catch(() => {});
    } else {
      router.push('/student/institutions');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header (fixed) */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.headerBar}>
          <Pressable style={styles.backBtn} onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="chevron-back" size={20} color={WEB.foreground} />
          </Pressable>
          <View style={styles.headerCenter}>
            <View style={styles.headerIcon}>
              <Ionicons name="school" size={16} color={WEB.blue600} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.headerTitle} numberOfLines={1}>Counselling Predictor</Text>
              <Text style={styles.headerSubtitle} numberOfLines={1}>Estimate admission chances by rank</Text>
            </View>
          </View>
          <Pressable
            style={styles.infoBtn}
            onPress={() => setShowInfoSheet(true)}
            hitSlop={8}
          >
            <Ionicons name="information-circle-outline" size={18} color={WEB.mutedForeground} />
          </Pressable>
        </View>
      </View>

      {/* Sticky two-tab row */}
      <View style={styles.tabsRow}>
        <Pressable style={styles.tab} onPress={() => setActiveTab('colleges')}>
          <Text style={[styles.tabText, activeTab === 'colleges' && styles.tabTextActive]}>
            Add Colleges
          </Text>
          {selectedOptions.length > 0 && activeTab !== 'colleges' && (
            <View style={styles.tabBadge}>
              <Text style={styles.tabBadgeText}>{selectedOptions.length}</Text>
            </View>
          )}
          {activeTab === 'colleges' && <View style={styles.tabUnderline} />}
        </Pressable>
        <Pressable style={styles.tab} onPress={() => setActiveTab('mylist')}>
          <Text style={[styles.tabText, activeTab === 'mylist' && styles.tabTextActive]}>
            My List
          </Text>
          {selectedOptions.length > 0 && (
            <View style={styles.tabBadge}>
              <Text style={styles.tabBadgeText}>{selectedOptions.length}</Text>
            </View>
          )}
          {activeTab === 'mylist' && <View style={styles.tabUnderline} />}
        </Pressable>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 128 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Profile Card */}
        <View style={styles.profileCardWrap}>
          <View style={styles.profileCard}>
            <View style={styles.grid2}>
              <View>
                <FieldLabel>Exam</FieldLabel>
                <Select
                  value={examType}
                  options={EXAM_TYPES.map((ex) => ({ label: ex.label, value: ex.value }))}
                  onChange={(v) => { setExamType(v); setHasPredicted(false); }}
                />
              </View>
              <View>
                <FieldLabel>Rank</FieldLabel>
                <TextInput
                  style={styles.input}
                  value={rank}
                  onChangeText={(t) => { setRank(t); setHasPredicted(false); }}
                  placeholder="e.g. 12500"
                  placeholderTextColor="rgba(107,107,107,0.6)"
                  keyboardType="number-pad"
                />
              </View>
            </View>

            <View style={{ marginTop: 8 }}>
              <FieldLabel>Category</FieldLabel>
              <Select
                value={category}
                options={CATEGORIES.map((c) => ({ label: c, value: c }))}
                onChange={(v) => { setCategory(v); setHasPredicted(false); }}
              />
            </View>

            <View style={styles.filterActionsRow}>
              <Pressable style={styles.ghostBtn} onPress={() => setShowFilters((v) => !v)}>
                <Ionicons name="options" size={12} color={WEB.mutedForeground} />
                <Text style={styles.ghostBtnText}>{showFilters ? 'Hide' : 'More'} Filters</Text>
                <Ionicons
                  name={showFilters ? 'chevron-up' : 'chevron-down'}
                  size={12}
                  color={WEB.mutedForeground}
                />
              </Pressable>
              {(!!rank || selectedOptions.length > 0 || hasPredicted) && (
                <Pressable style={styles.ghostBtn} onPress={reset}>
                  <Ionicons name="refresh" size={12} color={WEB.mutedForeground} />
                  <Text style={styles.ghostBtnText}>Reset</Text>
                </Pressable>
              )}
            </View>

            {showFilters && (
              <View style={styles.moreFilters}>
                <View style={styles.grid2}>
                  <View>
                    <FieldLabel>District</FieldLabel>
                    <Select
                      value={districtFilter}
                      options={['All Districts', 'Visakhapatnam', 'East Godavari', 'Chittoor', 'Guntur', 'Krishna'].map((d) => ({ label: d, value: d }))}
                      onChange={setDistrictFilter}
                    />
                  </View>
                  <View>
                    <FieldLabel>Institution Type</FieldLabel>
                    <Select
                      value={institutionTypeFilter}
                      options={['All Types', 'Engineering', 'Medical', 'Law', 'Degree', 'Pharmacy'].map((t) => ({ label: t, value: t }))}
                      onChange={setInstitutionTypeFilter}
                    />
                  </View>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Tab Content */}
        {activeTab === 'colleges' ? (
          <View style={styles.tabContent}>
            {/* Search + Filter Row */}
            <View style={styles.searchRow}>
              <View style={styles.searchWrap}>
                <Ionicons
                  name="search"
                  size={14}
                  color={WEB.mutedForeground}
                  style={{ marginRight: 6 }}
                />
                <TextInput
                  style={styles.searchInput}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Search colleges..."
                  placeholderTextColor="rgba(107,107,107,0.6)"
                />
              </View>
              <Pressable
                style={styles.filterIconBtn}
                onPress={() => setShowFilters((v) => !v)}
                hitSlop={4}
              >
                <Ionicons name="options" size={16} color={WEB.mutedForeground} />
              </Pressable>
            </View>

            {/* Course Category Chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.chipsScroll}
              contentContainerStyle={styles.chipsRow}
            >
              {COURSE_CATEGORIES.map((cat) => (
                <Pressable
                  key={cat}
                  style={[
                    styles.chip,
                    activeCourseFilter === cat ? styles.chipActive : styles.chipInactive,
                  ]}
                  onPress={() => setActiveCourseFilter(cat)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      activeCourseFilter === cat && styles.chipTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* College List */}
            <View style={styles.collegeList}>
              {filteredColleges.map((college) => {
                const isExpanded = expandedCollegeId === college.id;
                const selectableCourses = college.courses.filter((c) => c.intake);
                const hasSelectableCourses = selectableCourses.length > 0;
                if (!hasSelectableCourses) return null;
                const selectedCount = selectedOptions.filter((o) => o.collegeId === college.id).length;
                const initials = getCollegeInitials(college.name);
                const color = getCollegeColor(college.id);

                return (
                  <View key={college.id} style={styles.collegeCard}>
                    <View style={{ flexDirection: 'row', alignItems: 'stretch' }}>
                      {/* Thumbnail */}
                      <View style={[styles.thumb, { backgroundColor: color.bg }]}>
                        <Text style={[styles.thumbText, { color: color.text }]}>{initials}</Text>
                      </View>

                      {/* Content */}
                      <View style={styles.collegeContent}>
                        <Pressable
                          onPress={() => setExpandedCollegeId(isExpanded ? null : college.id)}
                        >
                          <View style={styles.collegeHeaderRow}>
                            <View style={{ flex: 1, minWidth: 0 }}>
                              <Text style={styles.collegeName} numberOfLines={1}>{college.name}</Text>
                              <Text style={styles.collegeSub} numberOfLines={1}>
                                {institutionTypeLabels[college.type]} · {college.location}
                              </Text>
                            </View>
                            <Ionicons
                              name={isExpanded ? 'chevron-up' : 'chevron-down'}
                              size={16}
                              color={WEB.mutedForeground}
                            />
                          </View>

                          {/* Badges */}
                          <View style={styles.badgeRow}>
                            {college.courses.slice(0, 3).filter((c) => c.intake).map((c, i) => (
                              <View key={i} style={styles.badge}>
                                <Text style={styles.badgeText}>{c.degreeType}</Text>
                              </View>
                            ))}
                            {college.courses.filter((c) => c.intake).length > 3 && (
                              <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                  +{college.courses.filter((c) => c.intake).length - 3}
                                </Text>
                              </View>
                            )}
                            {selectedCount > 0 && (
                              <View style={styles.badgeAdded}>
                                <Text style={styles.badgeAddedText}>{selectedCount} added</Text>
                              </View>
                            )}
                          </View>
                        </Pressable>

                        {/* Expanded Course List */}
                        {isExpanded && (
                          <View style={styles.courseList}>
                            {college.courses.map((course, idx) => {
                              if (!course.intake) return null;
                              const selected = isSelected(college.id, idx);
                              return (
                                <View
                                  key={idx}
                                  style={[
                                    styles.courseRow,
                                    selected ? styles.courseRowSelected : styles.courseRowIdle,
                                  ]}
                                >
                                  <View style={{ flex: 1, minWidth: 0 }}>
                                    <Text style={styles.courseName} numberOfLines={1}>{course.name}</Text>
                                    <View style={styles.courseMetaRow}>
                                      <Ionicons name="people" size={10} color={WEB.mutedForeground} />
                                      <Text style={styles.courseMeta}>
                                        {' '}{course.intake} seats · {course.degreeType}
                                      </Text>
                                    </View>
                                  </View>
                                  <Pressable
                                    style={[styles.addBtn, selected && styles.addBtnSelected]}
                                    onPress={() => {
                                      if (!selected) addOption(college.id, idx);
                                    }}
                                    disabled={selected}
                                    hitSlop={4}
                                  >
                                    <Ionicons
                                      name={selected ? 'checkmark' : 'add'}
                                      size={14}
                                      color="#ffffff"
                                    />
                                  </Pressable>
                                </View>
                              );
                            })}
                          </View>
                        )}
                      </View>
                    </View>
                  </View>
                );
              })}
              {filteredColleges.length === 0 && (
                <View style={styles.emptyWrap}>
                  <Text style={styles.emptyTitle}>No colleges found</Text>
                  <Text style={styles.emptySub}>Try a different search or filter</Text>
                </View>
              )}
            </View>
          </View>
        ) : (
          <View style={styles.tabContent}>
            {selectedOptions.length === 0 ? (
              <View style={styles.myListEmpty}>
                <View style={styles.myListEmptyIcon}>
                  <Ionicons name="school" size={20} color="rgba(107,107,107,0.5)" />
                </View>
                <Text style={styles.myListEmptyTitle}>No colleges selected yet</Text>
                <Text style={styles.myListEmptyText}>
                  Add colleges from the "Add Colleges" tab to build your prediction list
                </Text>
                <Pressable
                  style={styles.browseBtn}
                  onPress={() => setActiveTab('colleges')}
                >
                  <Text style={styles.browseBtnText}>Browse Colleges</Text>
                </Pressable>
              </View>
            ) : (
              <View style={{ gap: 8 }}>
                {selectedOptions.map((opt) => {
                  const college = institutionProfiles.find((c) => c.id === opt.collegeId);
                  const course = college?.courses[opt.courseIndex];
                  if (!college || !course) return null;
                  const initials = getCollegeInitials(college.name);
                  const color = getCollegeColor(college.id);
                  return (
                    <View key={`${opt.collegeId}-${opt.courseIndex}`} style={styles.collegeCard}>
                      <View style={{ flexDirection: 'row', alignItems: 'stretch' }}>
                        <View style={[styles.thumb, { backgroundColor: color.bg }]}>
                          <Text style={[styles.thumbText, { color: color.text }]}>{initials}</Text>
                        </View>
                        <View style={styles.collegeContent}>
                          <View style={styles.collegeHeaderRow}>
                            <View style={{ flex: 1, minWidth: 0 }}>
                              <Text style={styles.collegeName} numberOfLines={1}>{college.name}</Text>
                              <Text style={styles.collegeSub} numberOfLines={1}>{course.name}</Text>
                              <View style={styles.locationRow}>
                                <View style={styles.locationItem}>
                                  <Ionicons name="location-outline" size={10} color={WEB.mutedForeground} />
                                  <Text style={styles.locationText}> {college.location}</Text>
                                </View>
                                <View style={styles.locationItem}>
                                  <Ionicons name="people" size={10} color={WEB.mutedForeground} />
                                  <Text style={styles.locationText}> {course.intake} seats</Text>
                                </View>
                              </View>
                            </View>
                            <Pressable
                              style={styles.removeBtn}
                              onPress={() => removeOption(opt.collegeId, opt.courseIndex)}
                              hitSlop={4}
                            >
                              <Ionicons name="close" size={14} color={WEB.mutedForeground} />
                            </Pressable>
                          </View>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {/* Prediction Results */}
            {hasPredicted && predictions.length > 0 && (
              <View style={{ marginTop: 16, gap: 8 }}>
                <Text style={styles.resultsTitle}>Prediction Results</Text>
                {predictions.map((p) => (
                  <PredictionCard
                    key={`${p.college.id}-${p.course.name}`}
                    prediction={p}
                    onViewDetails={() => viewDetails(p.college)}
                  />
                ))}
                <View style={styles.disclaimerRow}>
                  <Ionicons name="information-circle-outline" size={10} color="rgba(107,107,107,0.8)" />
                  <Text style={styles.disclaimerText}>
                    {' '}Predictions are estimates based on seat availability and category distribution. Actual counselling results may vary.
                  </Text>
                </View>
              </View>
            )}

            {hasPredicted && predictions.length === 0 && (
              <View style={styles.noPredictions}>
                <Text style={styles.noPredictionsText}>
                  No valid predictions. Please check your inputs.
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <View
        style={[styles.bottomBar, { paddingBottom: 10 + insets.bottom }]}
      >
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.bottomBarLabel} numberOfLines={1}>
            {selectedOptions.length > 0
              ? `${selectedOptions.length} college${selectedOptions.length > 1 ? 's' : ''} selected`
              : 'Select colleges to predict'}
          </Text>
          <Pressable
            disabled={selectedOptions.length === 0}
            onPress={() => setShowMyListSheet(true)}
            hitSlop={4}
          >
            <Text
              style={[
                styles.viewListText,
                selectedOptions.length === 0 && styles.viewListTextDisabled,
              ]}
            >
              View List →
            </Text>
          </Pressable>
        </View>
        <Pressable
          style={[styles.predictBtn, !canPredict && styles.predictBtnDisabled]}
          onPress={handlePredict}
          disabled={!canPredict}
        >
          <Ionicons name="school" size={16} color={canPredict ? '#ffffff' : WEB.mutedForeground} />
          <Text
            style={[
              styles.predictBtnText,
              !canPredict && styles.predictBtnTextDisabled,
            ]}
          >
            Predict My Colleges
          </Text>
        </Pressable>
      </View>

      {/* My List Bottom Sheet */}
      <Modal
        visible={showMyListSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMyListSheet(false)}
      >
        <Pressable style={styles.sheetOverlay} onPress={() => setShowMyListSheet(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation?.()}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>My List ({selectedOptions.length})</Text>
              <Pressable hitSlop={8} onPress={() => setShowMyListSheet(false)}>
                <Ionicons name="close" size={18} color={WEB.mutedForeground} />
              </Pressable>
            </View>
            <ScrollView style={styles.sheetList} contentContainerStyle={{ gap: 8, padding: 12 }}>
              {selectedOptions.length === 0 ? (
                <Text style={styles.sheetEmpty}>No colleges selected yet</Text>
              ) : (
                selectedOptions.map((opt) => {
                  const college = institutionProfiles.find((c) => c.id === opt.collegeId);
                  const course = college?.courses[opt.courseIndex];
                  if (!college || !course) return null;
                  const initials = getCollegeInitials(college.name);
                  const color = getCollegeColor(college.id);
                  return (
                    <View key={`${opt.collegeId}-${opt.courseIndex}`} style={styles.sheetCard}>
                      <View style={{ flexDirection: 'row', alignItems: 'stretch' }}>
                        <View style={[styles.thumbSmall, { backgroundColor: color.bg }]}>
                          <Text style={[styles.thumbSmallText, { color: color.text }]}>{initials}</Text>
                        </View>
                        <View style={{ flex: 1, minWidth: 0, paddingVertical: 8, paddingHorizontal: 10 }}>
                          <View style={styles.collegeHeaderRow}>
                            <View style={{ flex: 1, minWidth: 0 }}>
                              <Text style={styles.collegeName} numberOfLines={1}>{college.name}</Text>
                              <Text style={styles.collegeSub} numberOfLines={1}>{course.name}</Text>
                              <Text style={styles.sheetCardMeta}>
                                {course.intake} seats · {course.degreeType}
                              </Text>
                            </View>
                            <Pressable
                              style={styles.removeBtn}
                              onPress={() => removeOption(opt.collegeId, opt.courseIndex)}
                              hitSlop={4}
                            >
                              <Ionicons name="close" size={12} color={WEB.mutedForeground} />
                            </Pressable>
                          </View>
                        </View>
                      </View>
                    </View>
                  );
                })
              )}
              {selectedOptions.length > 0 && (
                <Pressable
                  style={styles.openFullListBtn}
                  onPress={() => { setShowMyListSheet(false); setActiveTab('mylist'); }}
                >
                  <Text style={styles.openFullListText}>Open Full List</Text>
                </Pressable>
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Info Bottom Sheet */}
      <Modal
        visible={showInfoSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setShowInfoSheet(false)}
      >
        <Pressable style={styles.sheetOverlay} onPress={() => setShowInfoSheet(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation?.()}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>How It Works</Text>
              <Pressable hitSlop={8} onPress={() => setShowInfoSheet(false)}>
                <Ionicons name="close" size={18} color={WEB.mutedForeground} />
              </Pressable>
            </View>
            <View style={styles.infoBody}>
              <View>
                <Text style={styles.infoStepTitle}>1. Enter Your Details</Text>
                <Text style={styles.infoStepText}>
                  Select your exam type, enter your rank, and pick your category to get started.
                </Text>
              </View>
              <View>
                <Text style={styles.infoStepTitle}>2. Add Colleges</Text>
                <Text style={styles.infoStepText}>
                  Browse eligible colleges and add the courses you're interested in to your list.
                </Text>
              </View>
              <View>
                <Text style={styles.infoStepTitle}>3. Predict</Text>
                <Text style={styles.infoStepText}>
                  Tap "Predict My Colleges" to see your admission chances based on seat availability and category distribution.
                </Text>
              </View>
              <View style={styles.infoWarning}>
                <Ionicons name="information-circle-outline" size={12} color="#b45309" />
                <Text style={styles.infoWarningText}>
                  {' '}Predictions are estimates only. Actual counselling results may vary based on cutoffs, preferences, and seat matrix changes.
                </Text>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },

  // Header
  header: { backgroundColor: 'rgba(255,255,255,0.97)' },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    height: 56,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(59,130,246,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: WEB.foreground,
    lineHeight: 18,
  },
  headerSubtitle: {
    fontSize: 10,
    color: WEB.mutedForeground,
    lineHeight: 12,
  },
  infoBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Tabs
  tabsRow: {
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: WEB.border,
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabText: { fontSize: 13, fontWeight: '600', color: WEB.mutedForeground },
  tabTextActive: { color: WEB.blue600 },
  tabBadge: {
    marginLeft: 6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: WEB.blue500,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBadgeText: { fontSize: 9, fontWeight: '700', color: '#ffffff' },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    borderRadius: 1,
    backgroundColor: WEB.blue600,
  },

  // Profile card
  profileCardWrap: { paddingHorizontal: 12, paddingTop: 8 },
  profileCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    padding: 12,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  grid2: { flexDirection: 'row', gap: 8 },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: WEB.mutedForeground,
    marginBottom: 4,
  },
  selectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    height: 34,
  },
  selectValue: { fontSize: 12, fontWeight: '500', color: WEB.foreground, flexShrink: 1 },
  input: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    height: 34,
    fontSize: 12,
    fontWeight: '500',
    color: WEB.foreground,
  },
  filterActionsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  ghostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WEB.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  ghostBtnText: { fontSize: 11, fontWeight: '500', color: WEB.mutedForeground },
  moreFilters: { marginTop: 10, borderTopWidth: 1, borderTopColor: WEB.border, paddingTop: 10 },

  // Search + chips
  tabContent: { paddingHorizontal: 12, paddingTop: 8 },
  searchRow: { flexDirection: 'row', gap: 8 },
  searchWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    height: 34,
  },
  searchInput: { flex: 1, fontSize: 12, color: WEB.foreground, padding: 0 },
  filterIconBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
  },
  chipsScroll: { marginTop: 8, flexGrow: 0 },
  chipsRow: { flexDirection: 'row', gap: 6, paddingVertical: 4 },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  chipActive: { borderColor: WEB.blue500, backgroundColor: WEB.blue500 },
  chipInactive: { borderColor: WEB.border, backgroundColor: '#ffffff' },
  chipText: { fontSize: 11, fontWeight: '600', color: WEB.mutedForeground },
  chipTextActive: { color: '#ffffff' },

  // College cards
  collegeList: { marginTop: 8, gap: 8 },
  collegeCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  thumb: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbText: { fontSize: 14, fontWeight: '700' },
  thumbSmall: { width: 40, alignItems: 'center', justifyContent: 'center' },
  thumbSmallText: { fontSize: 12, fontWeight: '700' },
  collegeContent: { flex: 1, minWidth: 0, paddingVertical: 8, paddingHorizontal: 10 },
  collegeHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  collegeName: { fontSize: 12, fontWeight: '700', color: WEB.foreground },
  collegeSub: { fontSize: 10, color: WEB.mutedForeground },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4, marginTop: 4 },
  badge: {
    borderRadius: 4,
    backgroundColor: 'rgba(240,240,240,0.6)',
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: { fontSize: 8, fontWeight: '600', color: WEB.mutedForeground },
  badgeAdded: {
    borderRadius: 4,
    backgroundColor: 'rgba(59,130,246,0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeAddedText: { fontSize: 8, fontWeight: '700', color: WEB.blue600 },
  courseList: { marginTop: 8, gap: 4, borderTopWidth: 1, borderTopColor: 'rgba(229,229,229,0.4)', paddingTop: 8 },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  courseRowSelected: { backgroundColor: 'rgba(59,130,246,0.08)' },
  courseRowIdle: { backgroundColor: 'rgba(240,240,240,0.35)' },
  courseName: { fontSize: 11, fontWeight: '500', color: WEB.foreground },
  courseMetaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 1 },
  courseMeta: { fontSize: 9, color: WEB.mutedForeground },
  addBtn: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: WEB.blue500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnSelected: { backgroundColor: WEB.blue500 },

  // My List
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  locationItem: { flexDirection: 'row', alignItems: 'center' },
  locationText: { fontSize: 9, color: WEB.mutedForeground },
  removeBtn: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: WEB.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  myListEmpty: { alignItems: 'center', gap: 8, paddingVertical: 48 },
  myListEmptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(240,240,240,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  myListEmptyTitle: { fontSize: 13, fontWeight: '600', color: WEB.foreground },
  myListEmptyText: {
    fontSize: 11,
    color: WEB.mutedForeground,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  browseBtn: {
    marginTop: 8,
    borderRadius: 8,
    backgroundColor: WEB.blue500,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  browseBtnText: { fontSize: 12, fontWeight: '600', color: '#ffffff' },

  // Predictions
  resultsTitle: { fontSize: 14, fontWeight: '700', color: WEB.foreground },
  predCard: { borderRadius: 12, borderWidth: 1, padding: 12 },
  predTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  predCollege: { fontSize: 13, fontWeight: '700', color: WEB.foreground },
  predCourse: { fontSize: 11, color: WEB.mutedForeground },
  chanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  chanceBadgeText: { fontSize: 10, fontWeight: '700' },
  predStatsRow: { flexDirection: 'row', gap: 6, marginTop: 10 },
  predStat: {
    flex: 1,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  predStatLabel: { fontSize: 10, color: WEB.mutedForeground },
  predStatValue: { fontSize: 10, fontWeight: '700', color: WEB.foreground },
  predDetailsBtn: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    paddingVertical: 8,
  },
  predDetailsText: { fontSize: 11, fontWeight: '600', color: WEB.blue600 },
  disclaimerRow: { flexDirection: 'row', alignItems: 'flex-start', paddingTop: 4 },
  disclaimerText: { fontSize: 9, color: 'rgba(107,107,107,0.8)', flex: 1, lineHeight: 12 },
  noPredictions: {
    marginTop: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(240,240,240,0.2)',
    padding: 16,
  },
  noPredictionsText: { fontSize: 12, color: WEB.mutedForeground, textAlign: 'center' },

  // Empty colleges
  emptyWrap: { paddingVertical: 32, alignItems: 'center' },
  emptyTitle: { fontSize: 12, color: WEB.mutedForeground },
  emptySub: { fontSize: 10, color: 'rgba(107,107,107,0.7)', marginTop: 2 },

  // Bottom bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: WEB.border,
    backgroundColor: 'rgba(255,255,255,0.97)',
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  bottomBarLabel: { fontSize: 11, fontWeight: '600', color: WEB.foreground },
  viewListText: { fontSize: 10, fontWeight: '500', color: WEB.blue600 },
  viewListTextDisabled: { color: 'rgba(107,107,107,0.5)' },
  predictBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 12,
    backgroundColor: WEB.blue600,
    paddingHorizontal: 20,
    paddingVertical: 10,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  predictBtnDisabled: { backgroundColor: WEB.muted },
  predictBtnText: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  predictBtnTextDisabled: { color: WEB.mutedForeground },

  // Bottom sheets
  sheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '75%',
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 8,
    elevation: 8,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: WEB.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sheetTitle: { fontSize: 15, fontWeight: '700', color: WEB.foreground },
  sheetList: { flexGrow: 0 },
  sheetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sheetOptionActive: { backgroundColor: 'rgba(59,130,246,0.08)' },
  sheetOptionText: { fontSize: 13, color: WEB.foreground, flexShrink: 1 },
  sheetEmpty: { paddingVertical: 32, textAlign: 'center', fontSize: 12, color: WEB.mutedForeground },
  sheetCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WEB.border,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  sheetCardMeta: { fontSize: 9, color: WEB.mutedForeground, marginTop: 2 },
  openFullListBtn: {
    marginTop: 8,
    borderRadius: 8,
    backgroundColor: '#eff6ff',
    paddingVertical: 8,
    alignItems: 'center',
  },
  openFullListText: { fontSize: 12, fontWeight: '600', color: WEB.blue600 },

  // Info sheet
  infoBody: { paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  infoStepTitle: { fontSize: 12, fontWeight: '600', color: WEB.foreground },
  infoStepText: { fontSize: 12, lineHeight: 18, color: WEB.mutedForeground },
  infoWarning: {
    borderRadius: 8,
    backgroundColor: '#fffbeb',
    padding: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoWarningText: { fontSize: 11, color: '#b45309', flex: 1, lineHeight: 15 },
});
