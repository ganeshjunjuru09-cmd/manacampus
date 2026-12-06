// Mirrors components/home/manacampus-home.tsx from the website:
// hero, quick links, explore categories, latest opportunities, CTA banner.
import { Colors } from '@/colors';
import { View, Text, Pressable, ScrollView, StyleSheet, Linking } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopBar } from '@/components/top-bar';
import { UpdatesBar } from '@/components/updates-bar';

type Ionicon = React.ComponentProps<typeof Ionicons>['name'];

const QUICK_LINKS: { label: string; href: string; icon: Ionicon; color: string; bg: string }[] = [
  { label: 'Health', href: '/health', icon: 'heart', color: '#E11D48', bg: 'rgba(244,63,94,0.1)' },
  { label: 'Legal', href: '/legal', icon: 'scale', color: '#0284C7', bg: 'rgba(2,132,199,0.1)' },
  { label: 'Volunteer', href: '/volunteer', icon: 'hand-left', color: '#059669', bg: 'rgba(16,185,129,0.1)' },
  { label: 'Community', href: '/community', icon: 'people', color: '#D97706', bg: 'rgba(245,158,11,0.1)' },
];

const CATEGORIES: { label: string; href: string; icon: Ionicon; color: string; bg: string }[] = [
  { label: 'Private Jobs', href: '/student/jobs', icon: 'briefcase', color: '#0879E8', bg: 'rgba(8,121,232,0.06)' },
  { label: 'Campus Placements', href: '/student/internships', icon: 'people', color: '#0B2F6B', bg: 'rgba(11,47,107,0.06)' },
  { label: 'Government Jobs', href: '/government', icon: 'landmark', color: '#FFA500', bg: 'rgba(255,165,0,0.06)' },
  { label: 'Internships', href: '/student/internships', icon: 'school', color: '#0879E8', bg: 'rgba(8,121,232,0.06)' },
  { label: 'Colleges & Courses', href: '/student/colleges', icon: 'book', color: '#0B2F6B', bg: 'rgba(11,47,107,0.06)' },
  { label: 'Scholarships', href: '/student/scholarships', icon: 'ribbon', color: '#FFA500', bg: 'rgba(255,165,0,0.06)' },
  { label: 'Counselling', href: '/student/counselling', icon: 'calculator', color: '#0879E8', bg: 'rgba(8,121,232,0.06)' },
  { label: 'Skills & Learning', href: '/student/online-courses', icon: 'sparkles', color: '#0879E8', bg: 'rgba(8,121,232,0.06)' },
  { label: 'Career Resources', href: '/opportunities', icon: 'document-text', color: '#0B2F6B', bg: 'rgba(11,47,107,0.06)' },
  { label: 'Latest Updates', href: '/updates', icon: 'trending-up', color: '#FFA500', bg: 'rgba(255,165,0,0.06)' },
];

const OPPORTUNITIES = [
  { id: 'opp-1', title: 'Associate Software Engineer', company: 'TCS', type: 'Full-time', location: 'Hyderabad', experience: '0-2 years', salary: '₹3.5-5.0 LPA' },
  { id: 'opp-2', title: 'Business Analyst', company: 'WNS Global', type: 'Full-time', location: 'Visakhapatnam', experience: '1-3 years', salary: '₹4.0-6.5 LPA' },
  { id: 'opp-3', title: 'Systems Engineer Trainee', company: 'Infosys', type: 'Fresher', location: 'Bangalore', experience: 'Fresher', salary: undefined as string | undefined },
];

export function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: insets.top }}>
        <TopBar showBack={false} showLogo showNotifications notificationDot />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <UpdatesBar text="ManaCampus — Learn, Grow, Belong" />

        <View style={styles.body}>
          {/* Hero */}
          <View style={styles.hero}>
            <View style={styles.heroCircleLg} />
            <View style={styles.heroBlur} />
            <View>
              <View style={styles.heroBadge}>
                <Ionicons name="sparkles" size={12} color="rgba(255,255,255,0.8)" />
                <Text style={styles.heroBadgeText}>ManaCampus</Text>
              </View>
              <Text style={styles.heroTitle}>Your Future Starts Here</Text>
              <Text style={styles.heroSubtitle}>
                Discover jobs, placements, scholarships and learning opportunities — all in one place.
              </Text>
              <Link href="/opportunities" asChild>
                <Pressable style={({ pressed }) => [styles.heroCta, pressed && { transform: [{ scale: 0.95 }] }]}>
                  <Text style={styles.heroCtaText}>Explore Opportunities</Text>
                  <Ionicons name="arrow-forward" size={16} color="#0d4e4a" />
                </Pressable>
              </Link>
            </View>
          </View>

          {/* Quick links */}
          <View style={styles.quickGrid}>
            {QUICK_LINKS.map((link) => (
              <Link key={link.href} href={link.href} asChild>
                <Pressable style={({ pressed }) => [styles.quickCard, pressed && { transform: [{ scale: 0.95 }] }]}>
                  <View style={[styles.quickIcon, { backgroundColor: link.bg }]}>
                    <Ionicons name={link.icon} size={16} color={link.color} />
                  </View>
                  <Text style={styles.quickLabel}>{link.label}</Text>
                </Pressable>
              </Link>
            ))}
          </View>

          {/* Explore Your Path */}
          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Explore Your Path</Text>
              <Link href="/discover" asChild>
                <Pressable>
                  <Text style={styles.sectionLink}>View all</Text>
                </Pressable>
              </Link>
            </View>
            <View style={styles.catGrid}>
              {CATEGORIES.map((cat) => (
                <Link key={cat.label + cat.href} href={cat.href} asChild>
                  <Pressable style={({ pressed }) => [styles.catCard, pressed && { transform: [{ scale: 0.95 }] }]}>
                    <View style={[styles.catIcon, { backgroundColor: cat.bg }]}>
                      <Ionicons name={cat.icon} size={20} color={cat.color} />
                    </View>
                    <Text style={styles.catLabel} numberOfLines={2}>{cat.label}</Text>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>

          {/* Latest Opportunities */}
          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Latest Opportunities</Text>
              <Link href="/opportunities" asChild>
                <Pressable>
                  <Text style={styles.sectionLink}>View all</Text>
                </Pressable>
              </Link>
            </View>
            <View style={styles.oppList}>
              {OPPORTUNITIES.map((opp) => (
                <View key={opp.id} style={styles.oppCard}>
                  <View style={styles.oppTop}>
                    <View style={styles.oppLeft}>
                      <View style={styles.oppIcon}>
                        <Ionicons name="business" size={20} color={Colors.primary} />
                      </View>
                      <View style={styles.oppTitleBlock}>
                        <Text style={styles.oppTitle} numberOfLines={1}>{opp.title}</Text>
                        <Text style={styles.oppCompany} numberOfLines={1}>{opp.company}</Text>
                      </View>
                    </View>
                    <View style={styles.oppSave}>
                      <Ionicons name="bookmark-outline" size={16} color={Colors.mutedForeground} />
                    </View>
                  </View>
                  <View style={styles.oppMetaRow}>
                    <View style={styles.oppTypePill}>
                      <Text style={styles.oppTypeText}>{opp.type}</Text>
                    </View>
                    <View style={styles.oppMetaItem}>
                      <Ionicons name="location-outline" size={12} color={Colors.mutedForeground} />
                      <Text style={styles.oppMetaText}>{opp.location}</Text>
                    </View>
                    <Text style={styles.oppMetaText}>{opp.experience}</Text>
                    {opp.salary ? <Text style={styles.oppSalary}>{opp.salary}</Text> : null}
                  </View>
                  <Link href="/student/jobs" asChild>
                    <Pressable style={styles.oppBtn}>
                      <Text style={styles.oppBtnText}>View Details</Text>
                      <Ionicons name="arrow-forward" size={12} color={Colors.foreground} />
                    </Pressable>
                  </Link>
                </View>
              ))}
            </View>
          </View>

          {/* CTA banner */}
          <View style={styles.ctaBanner}>
            <View style={styles.ctaCircle} />
            <View style={styles.ctaBody}>
              <Text style={styles.ctaTitle}>Campus to Career</Text>
              <Text style={styles.ctaSubtitle}>
                Discover placement drives, fresher opportunities and your next career move.
              </Text>
              <Link href="/student/internships" asChild>
                <Pressable style={({ pressed }) => [styles.ctaButton, pressed && { transform: [{ scale: 0.95 }] }]}>
                  <Text style={styles.ctaButtonText}>Explore Placements</Text>
                  <Ionicons name="arrow-forward" size={14} color="#0B2F6B" />
                </Pressable>
              </Link>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingBottom: 24 },
  body: { padding: 16, gap: 20 },

  hero: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#0f5e58',
    padding: 20,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 15,
    elevation: 4,
  },
  heroCircleLg: {
    position: 'absolute',
    right: -64,
    top: -64,
    width: 192,
    height: 192,
    borderRadius: 96,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  heroBlur: {
    position: 'absolute',
    left: -48,
    bottom: -80,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(251,191,36,0.1)',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  heroBadgeText: {
    fontSize: 10.4,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: 'rgba(255,255,255,0.8)',
  },
  heroTitle: {
    marginTop: 12,
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
    letterSpacing: -0.5,
    color: '#FFFFFF',
  },
  heroSubtitle: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.75)',
    maxWidth: 320,
  },
  heroCta: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  heroCtaText: { fontSize: 14, fontWeight: '700', color: '#0d4e4a' },

  quickGrid: { flexDirection: 'row', gap: 8 },
  quickCard: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.5)',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 10,
  },
  quickIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: { fontSize: 10.4, fontWeight: '600', color: Colors.foreground },

  section: {},
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.foreground },
  sectionLink: { fontSize: 12, fontWeight: '600', color: Colors.primary },

  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catCard: {
    flexGrow: 1,
    minWidth: '47%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.5)',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
  },
  catIcon: { width: 40, height: 40, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  catLabel: { flex: 1, fontSize: 12, fontWeight: '600', lineHeight: 16, color: Colors.foreground },

  oppList: { gap: 10 },
  oppCard: {
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.5)',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
  },
  oppTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 },
  oppLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, flex: 1, minWidth: 0 },
  oppIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(13,78,76,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  oppTitleBlock: { flex: 1, minWidth: 0, gap: 2 },
  oppTitle: { fontSize: 14, fontWeight: '700', color: Colors.foreground },
  oppCompany: { fontSize: 12, color: Colors.mutedForeground },
  oppSave: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oppMetaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 10 },
  oppTypePill: {
    backgroundColor: 'rgba(13,78,76,0.1)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  oppTypeText: { fontSize: 10.4, fontWeight: '700', color: Colors.primary },
  oppMetaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  oppMetaText: { fontSize: 10.4, fontWeight: '500', color: Colors.mutedForeground },
  oppSalary: {
    marginLeft: 'auto',
    fontSize: 10.4,
    fontWeight: '700',
    color: '#059669',
  },
  oppBtn: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
    borderRadius: 8,
    paddingVertical: 8,
  },
  oppBtnText: { fontSize: 12, fontWeight: '600', color: Colors.foreground },

  ctaBanner: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#0879E8',
    padding: 20,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 15,
    elevation: 4,
  },
  ctaCircle: {
    position: 'absolute',
    right: -32,
    top: -32,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  ctaBody: { gap: 4 },
  ctaTitle: { fontSize: 18, fontWeight: '800', letterSpacing: -0.3, color: '#FFFFFF' },
  ctaSubtitle: { fontSize: 14, lineHeight: 21, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  ctaButton: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  ctaButtonText: { fontSize: 14, fontWeight: '700', color: '#0B2F6B' },
});
