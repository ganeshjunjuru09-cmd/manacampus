// Premium campus-community home. Live Supabase data only: trending posts
// (posts), campus events (community_events), jobs (student_jobs),
// internships (student_internships), colleges (colleges).
import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  RefreshControl,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { TopBar } from '@/components/top-bar';
import { UpdatesBar } from '@/components/updates-bar';
import { TrustBadge, trustConfig } from '@/trust';
import { getSupabase } from '@/supabase';
import { categoryLabel, timeAgo, type FeedPost } from '@/api';

type Ionicon = React.ComponentProps<typeof Ionicons>['name'];

const WHATSAPP_URL = 'https://wa.me/';

// ---- Home page data (live Supabase) ----
interface CampusEvent {
  id: string;
  title: string;
  date: string | null;
  time: string | null;
  location: string;
  description: string;
  category: string;
  image_url: string | null;
}

interface JobItem {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  type: string | null;
  salary_range: string | null;
}

interface CollegeItem {
  id: string;
  name: string;
  college_type: string;
  location: string;
}

function useHomeData() {
  const [trending, setTrending] = useState<FeedPost[] | null>(null);
  const [events, setEvents] = useState<CampusEvent[] | null>(null);
  const [jobs, setJobs] = useState<JobItem[] | null>(null);
  const [internships, setInternships] = useState<JobItem[] | null>(null);
  const [colleges, setColleges] = useState<CollegeItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const supabase = getSupabase();
      // Abort requests that hang (network offline, DNS stall) so the UI can
      // surface an error instead of spinning forever. AbortSignal.timeout is
      // unavailable on some runtimes; fall back to a controller.
      const timeoutSignal = () => {
        const ctrl = new AbortController();
        setTimeout(() => ctrl.abort(), 15000);
        return ctrl.signal;
      };
      const [trendingRes, eventsRes, jobsRes, internRes, collegesRes] = await Promise.all([
        supabase
          .from('posts')
          .select('id, title, content, category, image_url, location, created_at, is_trending')
          .order('created_at', { ascending: false })
          .limit(10)
          .abortSignal(timeoutSignal()),
        supabase
          .from('community_events')
          .select('id, title, date, time, location, description, category, image_url')
          .order('date', { ascending: true })
          .limit(6)
          .abortSignal(timeoutSignal()),
        supabase
          .from('student_jobs')
          .select('id, title, company, category, location, type, salary_range')
          .order('created_at', { ascending: false })
          .limit(5)
          .abortSignal(timeoutSignal()),
        supabase
          .from('student_internships')
          .select('id, title, company, category, location, type, salary_range')
          .order('created_at', { ascending: false })
          .limit(5)
          .abortSignal(timeoutSignal()),
        supabase
          .from('colleges')
          .select('id, name, college_type, location')
          .order('name', { ascending: true })
          .limit(6)
          .abortSignal(timeoutSignal()),
      ]);
      if (trendingRes.error) throw trendingRes.error;
      setTrending((trendingRes.data ?? []) as unknown as FeedPost[]);
      setEvents(eventsRes.error ? [] : (eventsRes.data ?? []) as CampusEvent[]);
      setJobs(jobsRes.error ? [] : (jobsRes.data ?? []) as JobItem[]);
      setInternships(internRes.error ? [] : (internRes.data ?? []) as JobItem[]);
      setColleges(collegesRes.error ? [] : (collegesRes.data ?? []) as CollegeItem[]);
    } catch (e: any) {
      const msg =
        e?.name === 'AbortError' || e?.message?.includes('abort')
          ? 'Request timed out — check your connection'
          : e?.message ?? 'Could not load home content';
      setError(msg);
      setTrending((t) => t ?? []);
      setEvents((v) => v ?? []);
      setJobs((j) => j ?? []);
      setInternships((i) => i ?? []);
      setColleges((c) => c ?? []);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { trending, events, jobs, internships, colleges, error, reload: load };
}

// ---- Theme helpers ----
function themed(dark: boolean) {
  return {
    bg: dark ? Colors.backgroundDark : Colors.background,
    card: dark ? Colors.cardDark : Colors.card,
    text: dark ? Colors.foregroundDark : Colors.foreground,
    muted: dark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    border: dark ? Colors.borderDark : Colors.border,
    pill: dark ? 'rgba(31,107,104,0.25)' : 'rgba(13,78,76,0.08)',
  };
}

const SERVICE_SHORTCUTS: { label: string; href: string; icon: Ionicon; color: string; bg: string }[] = [
  { label: 'Blood', href: '/services/blood-donation', icon: 'water', color: '#DC2626', bg: 'rgba(220,38,38,0.1)' },
  { label: 'Medical', href: '/services/medical-camps', icon: 'medkit', color: '#0879E8', bg: 'rgba(8,121,232,0.1)' },
  { label: 'Annadanam', href: '/services/annadanam', icon: 'restaurant', color: '#D97706', bg: 'rgba(217,119,6,0.1)' },
  { label: 'Animal', href: '/services/animal-welfare', icon: 'paw', color: '#059669', bg: 'rgba(16,185,129,0.1)' },
  { label: 'Emergency', href: '/help/emergency-resources', icon: 'alert-circle', color: '#B45309', bg: 'rgba(180,83,9,0.1)' },
];

// ---- Section pieces ----
function SectionHead({ title, href, dark }: { title: string; href?: string; dark: boolean }) {
  const t = themed(dark);
  const router = useRouter();
  return (
    <View style={styles.sectionHead}>
      <Text style={[styles.sectionTitle, { color: t.text }]}>{title}</Text>
      {href ? (
        <Pressable hitSlop={8} onPress={() => router.push(href as any)}>
          <Text style={styles.sectionLink}>See all</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function TrendingCard({ post, dark }: { post: FeedPost; dark: boolean }) {
  const t = themed(dark);
  const router = useRouter();
  return (
    <Pressable
      style={[styles.trendCard, { backgroundColor: t.card, borderColor: t.border }]}
      onPress={() => router.push('/feeds')}
    >
        {post.image_url ? (
          <Image source={{ uri: post.image_url }} style={styles.trendImage} />
        ) : (
          <LinearGradient
            colors={['#0d4e4a', '#137a6f']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.trendImage}
          >
            <Ionicons name="sparkles" size={22} color="rgba(255,255,255,0.9)" />
          </LinearGradient>
        )}
        <View style={styles.trendBody}>
          <View style={styles.trendBadges}>
            <View style={[styles.pill, { backgroundColor: t.pill }]}>
              <Text style={[styles.pillText, { color: dark ? Colors.primaryDarkTheme : Colors.primary }]}>
                {categoryLabel(post.category)}
              </Text>
            </View>
            <Text style={[styles.trendTime, { color: t.muted }]}>{timeAgo(post.created_at)}</Text>
          </View>
          <Text style={[styles.trendTitle, { color: t.text }]} numberOfLines={2}>{post.title}</Text>
          {post.content ? (
            <Text style={[styles.trendDesc, { color: t.muted }]} numberOfLines={2}>{post.content}</Text>
          ) : null}
        </View>
      </Pressable>
  );
}

function EventRow({ ev, dark }: { ev: CampusEvent; dark: boolean }) {
  const t = themed(dark);
  const router = useRouter();
  const day = ev.date ? ev.date.slice(8, 10) : '—';
  const mon = ev.date ? ev.date.slice(5, 7) : '';
  return (
    <Pressable
      style={[styles.eventRow, { backgroundColor: t.card, borderColor: t.border }]}
      onPress={() => router.push('/community/events')}
    >
        <View style={styles.eventDate}>
          <Text style={styles.eventDay}>{day}</Text>
          <Text style={styles.eventMon}>{mon}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={[styles.eventTitle, { color: t.text }]} numberOfLines={1}>{ev.title}</Text>
          <View style={styles.eventMetaRow}>
            {ev.time ? (
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={11} color={t.muted} />
                <Text style={[styles.metaText, { color: t.muted }]}>{ev.time}</Text>
              </View>
            ) : null}
            {ev.location ? (
              <View style={styles.metaItem}>
                <Ionicons name="location-outline" size={11} color={t.muted} />
                <Text style={[styles.metaText, { color: t.muted }]} numberOfLines={1}>{ev.location}</Text>
              </View>
            ) : null}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={16} color={t.muted} />
      </Pressable>
  );
}

function JobRow({ item, dark, kind }: { item: JobItem; dark: boolean; kind: 'job' | 'internship' }) {
  const t = themed(dark);
  const router = useRouter();
  return (
    <Pressable
      style={[styles.eventRow, { backgroundColor: t.card, borderColor: t.border }]}
      onPress={() => router.push(kind === 'job' ? '/student/jobs' : '/student/internships')}
    >
        <View style={[styles.jobIcon, { backgroundColor: t.pill }]}>
          <Ionicons name={kind === 'job' ? 'briefcase' : 'school'} size={16} color={dark ? Colors.primaryDarkTheme : Colors.primary} />
        </View>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={[styles.eventTitle, { color: t.text }]} numberOfLines={1}>{item.title}</Text>
          <View style={styles.eventMetaRow}>
            <Text style={[styles.metaText, { color: t.muted }]} numberOfLines={1}>
              {[item.company, item.location].filter(Boolean).join(' · ')}
            </Text>
            {item.salary_range ? (
              <Text style={[styles.metaText, { color: t.muted }]}>· {item.salary_range}</Text>
            ) : null}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={16} color={t.muted} />
      </Pressable>
  );
}

function CollegeRow({ c, dark }: { c: CollegeItem; dark: boolean }) {
  const t = themed(dark);
  const router = useRouter();
  return (
    <Pressable
      style={[styles.collegeCard, { backgroundColor: t.card, borderColor: t.border }]}
      onPress={() => router.push('/student/colleges')}
    >
        <View style={[styles.collegeIcon, { backgroundColor: t.pill }]}>
          <Ionicons name="business" size={18} color={dark ? Colors.primaryDarkTheme : Colors.primary} />
        </View>
        <Text style={[styles.collegeName, { color: t.text }]} numberOfLines={2}>{c.name}</Text>
        <Text style={[styles.collegeType, { color: t.muted }]} numberOfLines={1}>
          {[c.college_type, c.location].filter(Boolean).join(' · ')}
        </Text>
      </Pressable>
  );
}

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const t = themed(dark);
  const { trending, events, jobs, internships, colleges, error, reload } = useHomeData();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await reload();
    } finally {
      setRefreshing(false);
    }
  }, [reload]);

  const loading = trending === null;

  return (
    <View style={[styles.container, { backgroundColor: t.bg, paddingTop: insets.top }]}>
      <View style={[styles.topBarWrap, { backgroundColor: dark ? '#16181B' : 'rgba(255,255,255,0.97)', borderBottomColor: t.border }]}>
        <TopBar
          showBack={false}
          showLogo
          showNotifications
          notificationDot
          showProfile
          showWhatsApp
          whatsappUrl={WHATSAPP_URL}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} tintColor={Colors.primary} />
        }
      >
        {/* Prominent search */}
        <Pressable
          style={[styles.searchBar, { backgroundColor: t.card, borderColor: t.border }]}
          onPress={() => router.push('/search')}
        >
          <Ionicons name="search" size={18} color={t.muted} />
          <Text style={[styles.searchPlaceholder, { color: t.muted }]}>Search colleges, jobs, events…</Text>
          <View style={[styles.searchIcon, { backgroundColor: t.pill }]}>
            <Ionicons name="options-outline" size={14} color={dark ? Colors.primaryDarkTheme : Colors.primary} />
          </View>
        </Pressable>

        {/* Updates ticker */}
        <UpdatesBar />

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>Some home content could not be loaded: {error}</Text>
          </View>
        ) : null}

        {loading ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
        ) : null}

        {/* Hero */}
        {!loading ? (
          <LinearGradient
            colors={['#0d4e4a', '#0f5e58', '#137a6f']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.hero}
          >
            <View style={styles.heroCircleLg} />
            <View style={styles.heroCircleSm} />
            <View style={{ zIndex: 1 }}>
              <View style={styles.heroBadge}>
                <Ionicons name="sparkles" size={12} color="rgba(255,255,255,0.8)" />
                <Text style={styles.heroBadgeText}>ManaCampus</Text>
              </View>
              <Text style={styles.heroTitle}>Your Campus, Your Community</Text>
              <Text style={styles.heroSubtitle}>
                Opportunities, events and services — all in one place.
              </Text>
              <Pressable
                style={({ pressed }) => [styles.heroCta, pressed && { transform: [{ scale: 0.95 }] }]}
                onPress={() => router.push('/opportunities')}
              >
                <Text style={styles.heroCtaText}>Explore Opportunities</Text>
                <Ionicons name="arrow-forward" size={15} color="#0d4e4a" />
              </Pressable>
            </View>
          </LinearGradient>
        ) : null}

        {/* Campus & college discovery */}
        {!loading && colleges !== null && colleges.length > 0 ? (
          <View>
            <SectionHead title="Campus & College Discovery" href="/student/colleges" dark={dark} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
              {colleges.map((c) => (
                <CollegeRow key={c.id} c={c} dark={dark} />
              ))}
            </ScrollView>
          </View>
        ) : null}

        {/* Trending feeds */}
        {!loading && trending !== null && trending.length > 0 ? (
          <View>
            <SectionHead title="Trending Feeds" href="/feeds" dark={dark} />
            <View style={{ gap: 12 }}>
              {trending.slice(0, 4).map((p) => (
                <TrendingCard key={p.id} post={p} dark={dark} />
              ))}
            </View>
          </View>
        ) : null}

        {/* Upcoming campus events */}
        {!loading && events !== null && events.length > 0 ? (
          <View>
            <SectionHead title="Upcoming Campus Events" href="/community/events" dark={dark} />
            <View style={{ gap: 10 }}>
              {events.slice(0, 4).map((ev) => (
                <EventRow key={ev.id} ev={ev} dark={dark} />
              ))}
            </View>
          </View>
        ) : null}

        {/* Jobs and internships */}
        {!loading && ((jobs !== null && jobs.length > 0) || (internships !== null && internships.length > 0)) ? (
          <View>
            <SectionHead title="Jobs & Internships" href="/opportunities" dark={dark} />
            <View style={{ gap: 10 }}>
              {(jobs ?? []).slice(0, 3).map((j) => (
                <JobRow key={j.id} item={j} dark={dark} kind="job" />
              ))}
              {(internships ?? []).slice(0, 2).map((i) => (
                <JobRow key={i.id} item={i} dark={dark} kind="internship" />
              ))}
            </View>
          </View>
        ) : null}

        {/* Community highlights */}
        {!loading && trending !== null && trending.length > 4 ? (
          <View>
            <SectionHead title="Community Highlights" href="/community" dark={dark} />
            <View style={{ gap: 12 }}>
              {trending.slice(4, 7).map((p) => (
                <TrendingCard key={p.id} post={p} dark={dark} />
              ))}
            </View>
          </View>
        ) : null}

        {/* Service shortcuts */}
        <View>
          <SectionHead title="Service Shortcuts" href="/services" dark={dark} />
          <View style={styles.serviceGrid}>
            {SERVICE_SHORTCUTS.map((s) => (
              <Pressable
                key={s.label}
                style={({ pressed }) => [
                  styles.serviceCard,
                  { backgroundColor: t.card, borderColor: t.border },
                  pressed && { transform: [{ scale: 0.95 }] },
                ]}
                onPress={() => router.push(s.href as any)}
              >
                <View style={[styles.serviceIcon, { backgroundColor: s.bg }]}>
                  <Ionicons name={s.icon} size={18} color={s.color} />
                </View>
                <Text style={[styles.serviceLabel, { color: t.text }]} numberOfLines={2}>{s.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBarWrap: {
    borderBottomWidth: 1,
  },
  scroll: { padding: 16, paddingBottom: 24, gap: 18 },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    boxShadow: '0px 2px 6px rgba(0,0,0,0.05)',
    elevation: 2,
  },
  searchPlaceholder: { flex: 1, fontSize: 14 },
  searchIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  errorBox: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  errorText: { fontSize: 12, fontWeight: '500', color: '#92400E' },
  loadingWrap: { paddingVertical: 40, alignItems: 'center' },

  hero: {
    borderRadius: 18,
    overflow: 'hidden',
    padding: 20,
    boxShadow: '0px 8px 16px rgba(31,31,31,0.1)',
    elevation: 4,
  },
  heroCircleLg: {
    position: 'absolute',
    right: -56,
    top: -56,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  heroCircleSm: {
    position: 'absolute',
    left: -40,
    bottom: -70,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(184,134,11,0.15)',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  heroBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: 'rgba(255,255,255,0.85)',
  },
  heroTitle: {
    marginTop: 10,
    fontSize: 23,
    fontWeight: '800',
    lineHeight: 29,
    letterSpacing: -0.5,
    color: '#FFFFFF',
  },
  heroSubtitle: {
    marginTop: 6,
    fontSize: 13.5,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.78)',
  },
  heroCta: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 9,
    boxShadow: '0px 4px 6px rgba(31,31,31,0.1)',
    elevation: 3,
  },
  heroCtaText: { fontSize: 13.5, fontWeight: '700', color: '#0d4e4a' },

  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: '800', letterSpacing: -0.3 },
  sectionLink: { fontSize: 12.5, fontWeight: '600', color: Colors.primary },

  hScroll: { gap: 12, paddingRight: 16 },

  trendCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  trendImage: { width: '100%', height: 140 },
  trendBody: { padding: 14, gap: 6 },
  trendBadges: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pill: { borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  pillText: { fontSize: 10.5, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4 },
  trendTime: { fontSize: 11, fontWeight: '500' },
  trendTitle: { fontSize: 15.5, fontWeight: '700', lineHeight: 21 },
  trendDesc: { fontSize: 13, lineHeight: 18 },

  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  eventDate: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: 'rgba(13,78,76,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventDay: { fontSize: 17, fontWeight: '800', color: Colors.primary, lineHeight: 20 },
  eventMon: { fontSize: 10, fontWeight: '600', color: Colors.primary, textTransform: 'uppercase' },
  eventTitle: { fontSize: 14.5, fontWeight: '700' },
  eventMetaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaText: { fontSize: 11.5, fontWeight: '500', flexShrink: 1 },
  jobIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  collegeCard: {
    width: 150,
    flexShrink: 0,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  collegeIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collegeName: { fontSize: 13.5, fontWeight: '700', lineHeight: 18 },
  collegeType: { fontSize: 11.5 },

  serviceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  serviceCard: {
    flexGrow: 1,
    minWidth: '30%',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.5)',
    backgroundColor: Colors.card,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  serviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceLabel: { fontSize: 11.5, fontWeight: '600', textAlign: 'center' },
});
