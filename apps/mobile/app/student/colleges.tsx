// Mirror of app/student/colleges/page.tsx — searchable, filterable college
// listing backed by institutionProfiles; cards open a courses sheet like web.
import { Colors } from '@/colors';
import {
  institutionProfiles,
  institutionTypeLabels,
  apDistricts,
  type InstitutionProfile,
} from '@/data/education-data';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  Modal,
  Image,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TrustBadge } from '@/trust';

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

export default function CollegesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const t = {
    bg: dark ? Colors.backgroundDark : Colors.background,
    card: dark ? Colors.cardDark : Colors.card,
    text: dark ? Colors.foregroundDark : Colors.foreground,
    muted: dark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    border: dark ? Colors.borderDark : Colors.border,
  };

  const [query, setQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('All Districts');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [sheetCollege, setSheetCollege] = useState<InstitutionProfile | null>(null);

  const filtered = useMemo(() => {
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
    return [...result].sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
  }, [query, courseFilter, districtFilter]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const activeFilterCount =
    (courseFilter !== 'all' ? 1 : 0) + (districtFilter !== 'All Districts' ? 1 : 0);

  const resetFilters = () => {
    setQuery('');
    setCourseFilter('all');
    setDistrictFilter('All Districts');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <View style={[styles.container, { backgroundColor: t.bg, paddingTop: insets.top }]}>
      <View style={styles.headRow}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={[styles.backBtn, { borderColor: t.border }]}>
          <Ionicons name="chevron-back" size={18} color={t.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headTitle, { color: t.text }]}>Colleges & Universities</Text>
          <Text style={[styles.headTelugu, { color: 'rgba(13,78,76,0.7)' }]}>కళాశాలలు</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Search + filter toggle */}
        <View style={[styles.stickyRow, { backgroundColor: t.bg }]}>
          <View style={[styles.searchBox, { borderColor: t.border, backgroundColor: t.card }]}>
            <Ionicons name="search" size={15} color={t.muted} />
            <TextInput
              style={[styles.searchInput, { color: t.text }]}
              placeholder="Search by name or code..."
              placeholderTextColor={t.muted}
              value={query}
              onChangeText={(v) => {
                setQuery(v);
                setVisibleCount(PAGE_SIZE);
              }}
            />
          </View>
          <Pressable
            onPress={() => setShowFilters((v) => !v)}
            style={[styles.filterBtn, { borderColor: showFilters || activeFilterCount > 0 ? Colors.primary : t.border, backgroundColor: showFilters || activeFilterCount > 0 ? 'rgba(13,78,76,0.08)' : t.card }]}
          >
            <Ionicons name="options" size={14} color={showFilters || activeFilterCount > 0 ? Colors.primary : t.muted} />
            {activeFilterCount > 0 ? (
              <View style={styles.filterCount}>
                <Text style={styles.filterCountText}>{activeFilterCount}</Text>
              </View>
            ) : null}
          </Pressable>
        </View>

        {/* Inline filter panel */}
        {showFilters ? (
          <View style={[styles.filterPanel, { backgroundColor: t.card, borderColor: t.border }]}>
            <View style={styles.chipWrap}>
              {COURSE_FILTERS.map((f) => {
                const active = courseFilter === f.value;
                return (
                  <Pressable
                    key={f.value}
                    onPress={() => {
                      setCourseFilter(f.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    style={[styles.chip, { borderColor: active ? Colors.primary : t.border, backgroundColor: active ? Colors.primary : 'transparent' }]}
                  >
                    <Text style={[styles.chipText, { color: active ? Colors.primaryForeground : t.muted }]}>{f.label}</Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={[styles.districtRow, { borderTopColor: t.border }]}>
              <Ionicons name="location" size={13} color={t.muted} />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.districtScroll}>
                {['All Districts', ...apDistricts].map((d) => {
                  const active = districtFilter === d;
                  return (
                    <Pressable
                      key={d}
                      onPress={() => {
                        setDistrictFilter(d);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      style={[styles.districtChip, { borderColor: active ? Colors.primary : t.border, backgroundColor: active ? 'rgba(13,78,76,0.08)' : 'transparent' }]}
                    >
                      <Text style={[styles.districtText, { color: active ? Colors.primary : t.muted }]}>{d}</Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
            {activeFilterCount > 0 ? (
              <Pressable onPress={resetFilters} style={styles.clearRow}>
                <Ionicons name="close" size={12} color={t.muted} />
                <Text style={{ fontSize: 11, color: t.muted, fontWeight: '500' }}>Clear filters</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}

        {/* Results count */}
        <Text style={[styles.resultCount, { color: t.muted }]}>
          <Text style={{ color: t.text, fontWeight: '700' }}>{filtered.length}</Text> result{filtered.length !== 1 ? 's' : ''}
        </Text>

        {/* Cards */}
        {visible.length > 0 ? (
          <View style={{ gap: 10 }}>
            {visible.map((c) => (
              <CollegeCard key={c.id} college={c} dark={dark} onPress={() => setSheetCollege(c)} />
            ))}
          </View>
        ) : (
          <View style={styles.emptyWrap}>
            <View style={[styles.emptyIcon, { backgroundColor: 'rgba(148,163,184,0.15)' }]}>
              <Ionicons name="search" size={18} color={t.muted} />
            </View>
            <Text style={[styles.emptyTitle, { color: t.text }]}>No colleges found</Text>
            <Pressable onPress={resetFilters} style={[styles.resetBtn, { borderColor: t.border, backgroundColor: t.card }]}>
              <Text style={{ fontSize: 12, fontWeight: '500', color: t.text }}>Reset filters</Text>
            </Pressable>
          </View>
        )}

        {hasMore ? (
          <Pressable
            onPress={() => setVisibleCount((p) => p + PAGE_SIZE)}
            style={[styles.loadMore, { borderColor: t.border, backgroundColor: t.card }]}
          >
            <Text style={{ fontSize: 13, fontWeight: '500', color: t.text }}>
              Load more ({filtered.length - visible.length})
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>

      {/* Courses bottom sheet */}
      <Modal visible={sheetCollege !== null} transparent animationType="slide" onRequestClose={() => setSheetCollege(null)}>
        <Pressable style={styles.sheetBackdrop} onPress={() => setSheetCollege(null)}>
          <Pressable style={[styles.sheet, { backgroundColor: t.card }]} onPress={(e) => e.stopPropagation()}>
            {sheetCollege ? (
              <CoursesSheetContent
                college={sheetCollege}
                dark={dark}
                onClose={() => setSheetCollege(null)}
                onMoreInfo={() => {
                  const id = sheetCollege.id;
                  setSheetCollege(null);
                  router.push(`/student/institutions/${id}`);
                }}
              />
            ) : null}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function CollegeCard({
  college,
  dark,
  onPress,
}: {
  college: InstitutionProfile;
  dark: boolean;
  onPress: () => void;
}) {
  const t = {
    card: dark ? Colors.cardDark : Colors.card,
    text: dark ? Colors.foregroundDark : Colors.foreground,
    muted: dark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    border: dark ? Colors.borderDark : Colors.border,
  };
  const totalSeats = college.seatsAvailable
    ? college.seatsAvailable
    : college.courses.reduce((sum, c) => {
        const n = parseInt(c.intake ?? '0', 10);
        return sum + (isNaN(n) ? 0 : n);
      }, 0);

  return (
    <Pressable
      style={({ pressed }) => [styles.collegeCard, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.97 : 1 }]}
      onPress={onPress}
    >
      <View style={styles.thumb}>
        {college.imageUrl ? (
          <Image source={{ uri: college.imageUrl }} style={styles.thumbImage} />
        ) : (
          <View style={[styles.thumbImage, styles.thumbGrad]}>
            <Ionicons name="business" size={24} color="rgba(13,78,76,0.3)" />
          </View>
        )}
      </View>

      <View style={styles.cardBody}>
        <View style={styles.cardTitleRow}>
          <Text style={[styles.cardTitle, { color: t.text }]} numberOfLines={1}>{college.name}</Text>
          <TrustBadge type={college.trustBadge} size="sm" />
        </View>

        <View style={styles.cardMetaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="location" size={10} color={t.muted} />
            <Text style={[styles.metaText, { color: t.muted }]}>{college.location}</Text>
          </View>
          {college.institutionCode ? (
            <View style={styles.metaItem}>
              <Ionicons name="keypad" size={10} color={t.muted} />
              <Text style={[styles.metaText, { color: t.muted }]}>{college.institutionCode}</Text>
            </View>
          ) : null}
          <View style={[styles.typeTag, { backgroundColor: 'rgba(148,163,184,0.2)' }]}>
            <Text style={[styles.typeTagText, { color: t.muted }]}>{institutionTypeLabels[college.type]}</Text>
          </View>
        </View>

        <View style={styles.cardStatRow}>
          {college.affiliation.affiliatedUniversity ? (
            <Text style={[styles.affilText, { color: t.muted }]} numberOfLines={1}>
              Affiliated: <Text style={{ fontWeight: '500' }}>{college.affiliation.affiliatedUniversity}</Text>
            </Text>
          ) : null}
          {totalSeats > 0 ? (
            <View style={styles.metaItem}>
              <Ionicons name="people" size={10} color={t.muted} />
              <Text style={[styles.metaText, { color: t.muted }]}>{totalSeats.toLocaleString('en-IN')}</Text>
            </View>
          ) : null}
          {college.established ? (
            <View style={styles.metaItem}>
              <Ionicons name="calendar" size={10} color={t.muted} />
              <Text style={[styles.metaText, { color: t.muted }]}>{college.established}</Text>
            </View>
          ) : null}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={15} color={t.muted} />
    </Pressable>
  );
}

function CoursesSheetContent({
  college,
  dark,
  onClose,
  onMoreInfo,
}: {
  college: InstitutionProfile;
  dark: boolean;
  onClose: () => void;
  onMoreInfo: () => void;
}) {
  const t = {
    text: dark ? Colors.foregroundDark : Colors.foreground,
    muted: dark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    border: dark ? Colors.borderDark : Colors.border,
  };
  const totalSeats = college.seatsAvailable
    ? college.seatsAvailable
    : college.courses.reduce((sum, c) => {
        const n = parseInt(c.intake ?? '0', 10);
        return sum + (isNaN(n) ? 0 : n);
      }, 0);

  return (
    <View style={styles.sheetInner}>
      <View style={styles.sheetHead}>
        <View style={[styles.sheetIcon, { backgroundColor: 'rgba(13,78,76,0.1)' }]}>
          <Ionicons name="business" size={17} color={Colors.primary} />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={[styles.sheetTitle, { color: t.text }]} numberOfLines={2}>{college.name}</Text>
          <View style={styles.sheetSubRow}>
            <Ionicons name="location" size={10} color={t.muted} />
            <Text style={[styles.sheetSubText, { color: t.muted }]} numberOfLines={1}>
              {college.location}, {college.district}
            </Text>
            {college.institutionCode ? (
              <>
                <Ionicons name="keypad" size={10} color={t.muted} />
                <Text style={[styles.sheetSubText, { color: t.muted }]}>{college.institutionCode}</Text>
              </>
            ) : null}
          </View>
        </View>
        <Pressable onPress={onClose} hitSlop={8}>
          <Ionicons name="close" size={17} color={t.muted} />
        </Pressable>
      </View>

      <View style={styles.sheetPillRow}>
        <View style={[styles.pill, { backgroundColor: 'rgba(13,78,76,0.08)' }]}>
          <Ionicons name="book" size={10} color={Colors.primary} />
          <Text style={[styles.pillText, { color: Colors.primary }]}>{college.courses.length} courses</Text>
        </View>
        {totalSeats > 0 ? (
          <View style={[styles.pill, { backgroundColor: 'rgba(5,150,105,0.1)' }]}>
            <Ionicons name="people" size={10} color={Colors.success} />
            <Text style={[styles.pillText, { color: Colors.success }]}>{totalSeats.toLocaleString('en-IN')} seats</Text>
          </View>
        ) : null}
        {college.affiliation.affiliatedUniversity ? (
          <View style={[styles.pill, { backgroundColor: 'rgba(148,163,184,0.2)' }]}>
            <Text style={[styles.pillText, { color: t.muted }]} numberOfLines={1}>{college.affiliation.affiliatedUniversity}</Text>
          </View>
        ) : null}
      </View>

      <ScrollView style={{ maxHeight: 380 }}>
        <View style={{ gap: 8 }}>
          {college.courses.map((course, i) => (
            <View key={i} style={[styles.courseCard, { borderColor: t.border }]}>
              <View style={styles.courseHead}>
                <Text style={[styles.courseName, { color: t.text }]}>{course.name}</Text>
                <View style={[styles.courseDegree, { backgroundColor: 'rgba(13,78,76,0.1)' }]}>
                  <Text style={[styles.courseDegreeText, { color: Colors.primary }]}>{course.degreeType}</Text>
                </View>
              </View>
              <View style={styles.courseMetaRow}>
                <Ionicons name="time" size={10} color={t.muted} />
                <Text style={[styles.courseMetaText, { color: t.muted }]}>{course.duration}</Text>
                {course.intake ? (
                  <>
                    <Ionicons name="people" size={10} color={t.muted} />
                    <Text style={[styles.courseMetaText, { color: t.muted }]}>{course.intake}</Text>
                  </>
                ) : null}
                <Ionicons name="school" size={10} color={t.muted} />
                <Text style={[styles.courseMetaText, { color: t.muted }]}>{course.admissionMethod}</Text>
              </View>
              <Text style={[styles.eligibility, { color: t.muted }]}>
                Eligibility: <Text style={{ fontWeight: '500' }}>{course.eligibility}</Text>
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.sheetFooter, { borderTopColor: t.border }]}>
        <Pressable style={styles.moreBtn} onPress={onMoreInfo}>
          <Ionicons name="information-circle" size={14} color="#FFFFFF" />
          <Text style={styles.moreBtnText}>Click for more information</Text>
          <Ionicons name="chevron-forward" size={14} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  headTitle: { fontSize: 17, fontWeight: '700' },
  headTelugu: { fontSize: 11, fontWeight: '500' },
  scroll: { padding: 16, paddingBottom: 40, gap: 10 },
  stickyRow: { flexDirection: 'row', gap: 8 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
  },
  searchInput: { flex: 1, fontSize: 13, paddingVertical: 0 },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  filterCount: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  filterCountText: { fontSize: 9, fontWeight: '700', color: '#FFFFFF' },
  filterPanel: { borderRadius: 12, borderWidth: 1, padding: 12, gap: 10 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { borderRadius: 999, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 4 },
  chipText: { fontSize: 11, fontWeight: '500' },
  districtRow: { flexDirection: 'row', alignItems: 'center', gap: 8, borderTopWidth: 1, paddingTop: 10 },
  districtScroll: { gap: 6, paddingRight: 8 },
  districtChip: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 4 },
  districtText: { fontSize: 11 },
  clearRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  resultCount: { fontSize: 11 },
  emptyWrap: { alignItems: 'center', gap: 8, paddingVertical: 40 },
  emptyIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 13, fontWeight: '500' },
  resetBtn: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 6 },
  loadMore: { alignSelf: 'center', borderRadius: 10, borderWidth: 1, paddingHorizontal: 20, paddingVertical: 9, marginTop: 4 },
  collegeCard: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, borderWidth: 1, padding: 12 },
  thumb: { width: 64, height: 64, borderRadius: 8, overflow: 'hidden' },
  thumbImage: { width: '100%', height: '100%' },
  thumbGrad: { backgroundColor: 'rgba(13,78,76,0.08)', alignItems: 'center', justifyContent: 'center' },
  cardBody: { flex: 1, minWidth: 0, gap: 3 },
  cardTitleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, justifyContent: 'space-between' },
  cardTitle: { fontSize: 13, fontWeight: '700', flexShrink: 1, lineHeight: 17 },
  cardMetaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaText: { fontSize: 10 },
  typeTag: { borderRadius: 4, paddingHorizontal: 4, paddingVertical: 1 },
  typeTagText: { fontSize: 10, fontWeight: '500' },
  cardStatRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  affilText: { fontSize: 10, flexShrink: 1 },
  sheetBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingBottom: 20 },
  sheetInner: { gap: 10, paddingTop: 14, paddingHorizontal: 16 },
  sheetHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  sheetIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  sheetTitle: { fontSize: 15, fontWeight: '700', lineHeight: 20 },
  sheetSubRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4, marginTop: 3 },
  sheetSubText: { fontSize: 11 },
  sheetPillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  pillText: { fontSize: 10, fontWeight: '500' },
  courseCard: { borderRadius: 8, borderWidth: 1, padding: 10, gap: 4 },
  courseHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 },
  courseName: { fontSize: 13, fontWeight: '600', flexShrink: 1, lineHeight: 17 },
  courseDegree: { borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  courseDegreeText: { fontSize: 9, fontWeight: '700' },
  courseMetaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4 },
  courseMetaText: { fontSize: 10, marginRight: 4 },
  eligibility: { fontSize: 10, lineHeight: 15 },
  sheetFooter: { borderTopWidth: 1, paddingTop: 10 },
  moreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 11,
  },
  moreBtnText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
});
