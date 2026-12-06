// Native port of the website home screen:
// components/page-contents/home-content.tsx -> components/home/home-contents.tsx
// (StudentHomeContent) -> components/home/manacampus-home.tsx and the
// DB-driven sections from hooks/use-home-sections.ts.
import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Linking,
} from 'react-native';
import { useEffect, useState, useCallback } from 'react';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopBar } from '@/components/top-bar';
import { UpdatesBar } from '@/components/updates-bar';
import { TrustBadge, trustConfig } from '@/trust';
import type { TrustBadgeType } from '@/trust';
import { getSupabase } from '@/supabase';
import {
  getFeedItems,
  nearbyInstitutions,
  studentNearby,
  studentRecommended,
  useHomeSections,
  type FeedItem,
} from '@/home-data';

type Ionicon = React.ComponentProps<typeof Ionicons>['name'];

const CATEGORY_ICONS: Record<FeedItem['category'], Ionicon> = {
  scholarship: 'ribbon',
  job: 'briefcase',
  'blood-request': 'water',
  'medical-camp': 'medkit',
  'community-event': 'calendar',
  annadanam: 'restaurant',
  'government-update': 'business',
  'legal-info': 'document-text',
  'health-resource': 'heart',
  'animal-welfare': 'paw',
  'organization-update': 'business',
};

const WHATSAPP_URL = 'https://wa.me/';

interface BloodRequest {
  id: string;
  title: string;
  content: string | null;
  location: string | null;
  blood_group: string | null;
  units_needed: number | null;
  urgency: string | null;
  hospital: string | null;
  latitude: number | null;
  longitude: number | null;
  expires_at: string | null;
  created_at: string;
}

const URGENCY_STYLES: Record<string, { label: string; badgeBg: string; badgeText: string; color: string }> = {
  critical: { label: 'Critical', badgeBg: '#FEE2E2', badgeText: '#B91C1C', color: '#DC2626' },
  urgent: { label: 'Urgent', badgeBg: '#FEF3C7', badgeText: '#92400E', color: '#D97706' },
  moderate: { label: 'Moderate', badgeBg: '#DBEAFE', badgeText: '#1E40AF', color: '#0879E8' },
};

function urgencyOf(u: string | null) {
  return URGENCY_STYLES[u ?? 'moderate'] ?? URGENCY_STYLES.moderate;
}

function expiryLabel(expiresAt: string | null): string | null {
  if (!expiresAt) return null;
  const ms = new Date(expiresAt).getTime() - Date.now();
  if (ms <= 0 || Number.isNaN(ms)) return null;
  const hours = Math.floor(ms / 3_600_000);
  if (hours < 48) return `expires in ${hours}h`;
  return `expires in ${Math.floor(hours / 24)}d`;
}

const DISMISS_KEYS = {
  profile: 'lokasathi-profile-notif-dismissed',
  volunteer: 'lokasathi-volunteer-cta-dismissed',
};

function useDismissed(key: string): [boolean, () => void] {
  const [dismissed, setDismissed] = useState<boolean | null>(null);
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(key);
        if (stored === 'true') setDismissed(true);
        else setDismissed((d) => d ?? false);
      } catch {
        setDismissed((d) => d ?? false);
      }
    })();
  }, [key]);
  const dismiss = useCallback(() => {
    setDismissed(true);
    AsyncStorage.setItem(key, 'true').catch(() => {});
  }, [key]);
  return [dismissed === true, dismiss];
}

// ---- Blood requests (live Supabase, mirrors use-active-blood-requests) ----
function useActiveBloodRequests() {
  const [requests, setRequests] = useState<BloodRequest[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchActive = useCallback(async () => {
    try {
      const supabase = getSupabase();
      const nowIso = new Date().toISOString();
      const { data, error: queryError } = await supabase
        .from('posts')
        .select(
          'id, title, content, location, blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, created_at'
        )
        .eq('category', 'blood-request')
        .eq('status', 'active')
        .not('blood_group', 'is', null)
        .not('units_needed', 'is', null)
        .or(`expires_at.is.null,expires_at.gt.${nowIso}`)
        .order('created_at', { ascending: false })
        .limit(20);
      if (queryError) throw queryError;
      setError(null);
      setRequests((data ?? []) as BloodRequest[]);
    } catch (e: any) {
      setError(e?.message ?? 'Unknown query error');
      setRequests([]);
    }
  }, []);

  useEffect(() => {
    fetchActive();
    const supabase = getSupabase();
    const channel = supabase
      .channel('home-blood-requests')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'posts', filter: 'category=eq.blood-request' },
        () => {
          fetchActive();
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchActive]);

  return { requests, error };
}

// ---- Blood donation card (mirrors BloodDonationMap) ----
function BloodDonationCard({ requests }: { requests: BloodRequest[] }) {
  const geotagged = requests.filter((r) => r.latitude != null && r.longitude != null);
  const first = requests[0];
  const firstUrgency = urgencyOf(first.urgency);

  return (
    <View style={styles.bloodCard}>
      <View style={styles.bloodHeader}>
        <Ionicons name="water" size={16} color="#DC2626" />
        <Text style={styles.bloodHeaderTitle}>
          {requests.length} active blood request{requests.length > 1 ? 's' : ''} near you
        </Text>
      </View>
      {geotagged.map((r) => {
        const u = urgencyOf(r.urgency);
        return (
          <View key={r.id} style={styles.bloodRow}>
            <View style={[styles.bloodChip, { backgroundColor: u.color }]}>
              <Text style={styles.bloodChipText}>{r.blood_group ?? '!'}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.bloodRowTitle} numberOfLines={1}>{r.title}</Text>
              <Text style={styles.bloodRowMeta} numberOfLines={1}>
                {[r.hospital, r.location].filter(Boolean).join(', ')}
              </Text>
            </View>
          </View>
        );
      })}
      <View style={styles.bloodRow}>
        <View style={[styles.bloodChip, { backgroundColor: firstUrgency.color }]}>
          <Text style={styles.bloodChipText}>{first.blood_group ?? '—'}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.bloodRowTitle} numberOfLines={1}>
            {first.units_needed
              ? `${first.units_needed} unit${first.units_needed > 1 ? 's' : ''} of ${first.blood_group ?? ''} blood needed`
              : first.title}
            {first.hospital ? ` — ${first.hospital}` : ''}
          </Text>
          {first.content ? (
            <Text style={styles.bloodRowMeta} numberOfLines={1}>{first.content}</Text>
          ) : null}
        </View>
        <Link href="/services/blood-donation" asChild>
          <Pressable style={styles.bloodViewBtn}>
            <Text style={styles.bloodViewBtnText}>View</Text>
            <Ionicons name="arrow-forward" size={12} color="#FFFFFF" />
          </Pressable>
        </Link>
      </View>
      {geotagged.length < requests.length ? (
        <Text style={styles.bloodFootnote}>
          {requests.length - geotagged.length} request{requests.length - geotagged.length > 1 ? 's' : ''} not shown on map (location not provided)
        </Text>
      ) : null}
    </View>
  );
}

// ---- What's Happening (mirrors WhatsHappening) ----
function WhatsHappening({ title, subtitle }: { title: string; subtitle: string }) {
  const feedItems = getFeedItems().slice(0, 6);

  return (
    <View>
      <Text style={styles.secTitle}>{title}</Text>
      <Text style={styles.secSubtitle}>{subtitle}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.hScroll}
      >
        {feedItems.map((item) => {
          const tc = trustConfig[item.trustBadge];
          return (
            <Link key={item.id} href={item.actionHref} asChild>
              <Pressable style={styles.whCard}>
                <View style={styles.whCardTop}>
                  <View style={styles.whBadge}>
                    <Text style={styles.whBadgeText}>{item.categoryLabel}</Text>
                  </View>
                  <TrustBadge type={item.trustBadge} size="sm" />
                </View>
                <View style={styles.whCardBody}>
                  <View style={styles.whIcon}>
                    <Ionicons name={CATEGORY_ICONS[item.category] ?? 'sparkles'} size={16} color={Colors.primary} />
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={styles.whTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.whDesc} numberOfLines={1}>{item.description}</Text>
                  </View>
                </View>
                {item.location ? (
                  <View style={styles.whMeta}>
                    <Ionicons name="location-outline" size={12} color={Colors.mutedForeground} />
                    <Text style={styles.whMetaText}>{item.location}</Text>
                  </View>
                ) : null}
              </Pressable>
            </Link>
          );
        })}
      </ScrollView>
    </View>
  );
}

// ---- Profile completion notice (mirrors ProfileCompletionNotif) ----
function ProfileCompletionNotif() {
  const [dismissed, dismiss] = useDismissed(DISMISS_KEYS.profile);
  if (dismissed) return null;

  return (
    <View style={styles.profileNotif}>
      <View style={styles.profileNotifRow}>
        <View style={styles.profileNotifIcon}>
          <Ionicons name="alert-circle" size={16} color="#D97706" />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.profileNotifTitle}>Your profile completion is pending</Text>
          <Text style={styles.profileNotifMsg}>
            Complete your profile to get more relevant opportunities and updates.
          </Text>
          <Link href="/profile" asChild>
            <Pressable style={styles.profileNotifBtn}>
              <Text style={styles.profileNotifBtnText}>Complete Now</Text>
              <Ionicons name="arrow-forward" size={12} color="#FFFFFF" />
            </Pressable>
          </Link>
        </View>
      </View>
      <Pressable style={styles.profileNotifClose} hitSlop={6} onPress={dismiss}>
        <Ionicons name="close" size={14} color={Colors.mutedForeground} />
      </Pressable>
    </View>
  );
}

// ---- Volunteer CTA (mirrors VolunteerCTA) ----
function VolunteerCTA() {
  const [dismissed, dismiss] = useDismissed(DISMISS_KEYS.volunteer);
  if (dismissed) return null;

  return (
    <View style={styles.volCta}>
      <View style={styles.volCtaIcon}>
        <Ionicons name="heart" size={16} color={Colors.primary} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={styles.volCtaTitle}>Be a Volunteer</Text>
        <Text style={styles.volCtaSubtitle}>Small actions create big change</Text>
      </View>
      <Link href="/volunteer/opportunities" asChild>
        <Pressable style={styles.volCtaBtn}>
          <Text style={styles.volCtaBtnText}>Join Now</Text>
        </Pressable>
      </Link>
      <Pressable style={styles.volCtaClose} hitSlop={6} onPress={dismiss}>
        <Ionicons name="close" size={14} color={Colors.mutedForeground} />
      </Pressable>
    </View>
  );
}

// ---- Main home screen ----
export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const sections = useHomeSections();
  const { requests: bloodRequests, error: bloodError } = useActiveBloodRequests();

  const renderSection = (section: { id: string; label: string; subtitle?: string }) => {
    switch (section.id) {
      case 'whats-happening':
        return (
          <WhatsHappening
            title={section.label}
            subtitle={section.subtitle || 'Latest updates and opportunities'}
          />
        );
      case 'nearby-you':
        return (
          <View>
            <Text style={styles.secTitle}>{section.label}</Text>
            <Text style={styles.secSubtitle}>
              {section.subtitle || 'Educational institutions near you'}
            </Text>
            <View style={{ gap: 6 }}>
              {nearbyInstitutions.slice(0, 4).map((inst) => (
                <Link key={inst.id} href={inst.href} asChild>
                  <Pressable style={styles.nearbyCard}>
                    <View style={styles.nearbyIcon}>
                      <Ionicons name={(inst.icon as Ionicon) ?? 'business'} size={16} color={Colors.primary} />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.nearbyTitle} numberOfLines={1}>{inst.name}</Text>
                      <View style={styles.nearbyMetaRow}>
                        <Text style={styles.nearbyType}>{inst.type}</Text>
                        <View style={styles.nearbyMetaItem}>
                          <Ionicons name="location-outline" size={12} color={Colors.mutedForeground} />
                          <Text style={styles.nearbyMetaText}>{inst.location}</Text>
                        </View>
                        <View style={styles.nearbyDist}>
                          <Text style={styles.nearbyDistText}>{inst.distance}</Text>
                        </View>
                      </View>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={Colors.mutedForeground} />
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>
        );
      case 'for-you':
        return (
          <View>
            <Text style={styles.secTitle}>{section.label}</Text>
            <Text style={styles.secSubtitle}>{section.subtitle || 'Updates based on your interests'}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
              {studentRecommended.map((item) => (
                <Link key={item.id} href={item.href} asChild>
                  <Pressable style={styles.forYouCard}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <View style={styles.forYouIcon}>
                        <Ionicons name={(item.icon as Ionicon) ?? 'sparkles'} size={16} color="#0879E8" />
                      </View>
                      <Text style={styles.forYouCat}>{item.category}</Text>
                    </View>
                    <Text style={styles.forYouTitle}>{item.title}</Text>
                    <Text style={styles.forYouProvider}>{item.provider}</Text>
                    <Text style={styles.forYouMeta}>{item.meta}</Text>
                  </Pressable>
                </Link>
              ))}
            </ScrollView>
          </View>
        );
      case 'opportunities-near':
        return (
          <View>
            <Text style={styles.secTitle}>{section.label}</Text>
            <View style={{ gap: 6 }}>
              {studentNearby.slice(0, 4).map((item) => (
                <Link key={item.id} href={item.href} asChild>
                  <Pressable style={styles.nearbyCard}>
                    <View style={styles.nearbyIcon}>
                      <Ionicons name={(item.icon as Ionicon) ?? 'location-outline'} size={16} color={Colors.primary} />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.nearbyTitle} numberOfLines={1}>{item.title}</Text>
                      <View style={styles.nearbyMetaRow}>
                        <Text style={styles.nearbyType}>{item.category}</Text>
                        <View style={styles.nearbyMetaItem}>
                          <Ionicons name="location-outline" size={12} color={Colors.mutedForeground} />
                          <Text style={styles.nearbyMetaText}>{item.location}</Text>
                        </View>
                        <View style={styles.nearbyDist}>
                          <Text style={styles.nearbyDistText}>{item.distance}</Text>
                        </View>
                        {item.date ? (
                          <View style={styles.nearbyMetaItem}>
                            <Ionicons name="time-outline" size={12} color={Colors.mutedForeground} />
                            <Text style={styles.nearbyMetaText}>{item.date}</Text>
                          </View>
                        ) : null}
                      </View>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={Colors.mutedForeground} />
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>
        );
      case 'volunteer-cta':
        return <VolunteerCTA />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: insets.top }}>
        <TopBar
          showBack={false}
          showLogo
          showNotifications
          notificationDot
          showWhatsApp
          whatsappUrl={WHATSAPP_URL}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={{ marginTop: 8 }}>
          <UpdatesBar />
        </View>

        {/* Active blood requests — nothing while loading or empty; amber notice on error */}
        {bloodError ? (
          <View style={styles.bloodError}>
            <Text style={styles.bloodErrorText}>
              Blood requests could not be loaded: {bloodError}
            </Text>
          </View>
        ) : (
          bloodRequests !== null &&
          bloodRequests.length > 0 && (
            <View style={{ marginTop: 12 }}>
              <BloodDonationCard requests={bloodRequests} />
            </View>
          )
        )}

        {/* ManaCampus Hero */}
        <LinearGradient
          colors={['#0d4e4a', '#0f5e58', '#137a6f']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroCircleLg} />
          <View style={styles.heroBlur} />
          <View style={{ zIndex: 1 }}>
            <View style={styles.heroBadge}>
              <Ionicons name="sparkles" size={12} color="rgba(255,255,255,0.8)" />
              <Text style={styles.heroBadgeText}>ManaCampus</Text>
            </View>
            <Text style={styles.heroTitle}>Your Future Starts Here</Text>
            <Text style={styles.heroSubtitle}>
              Discover jobs, placements, scholarships and learning opportunities — all in one place.
            </Text>
            <Link href="/opportunities" asChild>
              <Pressable
                style={({ pressed }) => [styles.heroCta, pressed && { transform: [{ scale: 0.95 }] }]}
              >
                <Text style={styles.heroCtaText}>Explore Opportunities</Text>
                <Ionicons name="arrow-forward" size={16} color="#0d4e4a" />
              </Pressable>
            </Link>
          </View>
        </LinearGradient>

        {/* Quick Links */}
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

        {/* Campus to Career banner */}
        <LinearGradient
          colors={['#0B2F6B', '#0879E8']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.ctaBanner}
        >
          <View style={styles.ctaCircle} />
          <View style={{ zIndex: 1 }}>
            <Text style={styles.ctaTitle}>Campus to Career</Text>
            <Text style={styles.ctaSubtitle}>
              Discover placement drives, fresher opportunities and your next career move.
            </Text>
            <Link href="/student/internships" asChild>
              <Pressable
                style={({ pressed }) => [styles.ctaButton, pressed && { transform: [{ scale: 0.95 }] }]}
              >
                <Text style={styles.ctaButtonText}>Explore Placements</Text>
                <Ionicons name="arrow-forward" size={14} color="#0B2F6B" />
              </Pressable>
            </Link>
          </View>
        </LinearGradient>

        {/* Profile completion notice */}
        <ProfileCompletionNotif />

        {/* Customizable sections in DB-driven order */}
        {sections.map((section) => (
          <View key={section.id} style={{ marginTop: 12 }}>
            {renderSection(section)}
          </View>
        ))}

        {/* Customize Home trigger */}
        <View style={{ marginTop: 16, alignItems: 'center' }}>
          <Pressable style={styles.customizeBtn} onPress={() => Linking.openURL('https://manacampus.org')}>
            <Ionicons name="settings-outline" size={16} color={Colors.primary} />
            <Text style={styles.customizeBtnText}>Customize Home</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const QUICK_LINKS: { label: string; href: string; icon: Ionicon; color: string; bg: string }[] = [
  { label: 'Health', href: '/health', icon: 'heart', color: '#E11D48', bg: 'rgba(244,63,94,0.1)' },
  { label: 'Legal', href: '/legal', icon: 'scale', color: '#0284C7', bg: 'rgba(2,132,199,0.1)' },
  { label: 'Volunteer', href: '/volunteer', icon: 'hand-left', color: '#059669', bg: 'rgba(16,185,129,0.1)' },
  { label: 'Community', href: '/community', icon: 'people', color: '#D97706', bg: 'rgba(245,158,11,0.1)' },
];

const CATEGORIES: { label: string; href: string; icon: Ionicon; color: string; bg: string }[] = [
  { label: 'Private Jobs', href: '/student/jobs', icon: 'briefcase', color: '#0879E8', bg: 'rgba(8,121,232,0.06)' },
  { label: 'Campus Placements', href: '/student/internships', icon: 'people', color: '#0B2F6B', bg: 'rgba(11,47,107,0.06)' },
  { label: 'Government Jobs', href: '/government', icon: 'business', color: '#FFA500', bg: 'rgba(255,165,0,0.06)' },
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingBottom: 24 },
  secTitle: { fontSize: 14, fontWeight: '700', color: Colors.foreground },
  secSubtitle: { fontSize: 12, color: Colors.mutedForeground, marginTop: 2, marginBottom: 10 },

  bloodError: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FDE68A',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  bloodErrorText: { fontSize: 12, fontWeight: '500', color: '#92400E' },

  bloodCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(254,205,211,0.7)',
    backgroundColor: Colors.card,
    overflow: 'hidden',
  },
  bloodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(254,205,211,0.7)',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  bloodHeaderTitle: { fontSize: 14, fontWeight: '700', color: '#7F1D1D', flex: 1 },
  bloodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(254,205,211,0.4)',
  },
  bloodChip: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bloodChipText: { fontSize: 14, fontWeight: '800', color: '#FFFFFF' },
  bloodRowTitle: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  bloodRowMeta: { fontSize: 12, fontWeight: '500', color: 'rgba(31,31,31,0.7)', marginTop: 2 },
  bloodViewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 8,
    backgroundColor: '#0879E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  bloodViewBtnText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  bloodFootnote: {
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(31,31,31,0.6)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#FEF2F2',
  },

  hero: {
    borderRadius: 16,
    overflow: 'hidden',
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

  quickGrid: { flexDirection: 'row', gap: 8, marginTop: 12 },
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

  section: { marginTop: 16 },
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
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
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

  profileNotif: {
    position: 'relative',
    marginTop: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(245,158,11,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.2)',
    padding: 14,
    paddingRight: 32,
  },
  profileNotifRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  profileNotifIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#FFFBEB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileNotifTitle: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  profileNotifMsg: { fontSize: 12, color: Colors.mutedForeground, marginTop: 2 },
  profileNotifBtn: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    borderRadius: 8,
    backgroundColor: '#0879E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  profileNotifBtnText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  profileNotifClose: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  volCta: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 12,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.5)',
    paddingVertical: 12,
    paddingHorizontal: 14,
    paddingRight: 32,
  },
  volCtaIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(13,78,76,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  volCtaTitle: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  volCtaSubtitle: { fontSize: 11, color: Colors.mutedForeground, marginTop: 1 },
  volCtaBtn: {
    borderRadius: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  volCtaBtnText: { fontSize: 11, fontWeight: '600', color: Colors.primaryForeground },
  volCtaClose: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  hScroll: { gap: 12, paddingRight: 12 },

  whCard: {
    width: 240,
    flexShrink: 0,
    borderRadius: 14,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    gap: 8,
  },
  whCardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  whBadge: {
    borderRadius: 6,
    backgroundColor: 'rgba(13,78,76,0.08)',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  whBadgeText: { fontSize: 10, fontWeight: '600', color: Colors.primary },
  whCardBody: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  whIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(13,78,76,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  whTitle: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  whDesc: { fontSize: 12, color: Colors.mutedForeground, marginTop: 1 },
  whMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  whMetaText: { fontSize: 11, color: Colors.mutedForeground },

  nearbyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  nearbyIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(13,78,76,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nearbyTitle: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  nearbyMetaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 2 },
  nearbyType: { fontSize: 11, fontWeight: '500', color: '#0879E8' },
  nearbyMetaItem: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  nearbyMetaText: { fontSize: 11, color: Colors.mutedForeground },
  nearbyDist: {
    backgroundColor: Colors.muted,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  nearbyDistText: { fontSize: 11, fontWeight: '500', color: Colors.mutedForeground },

  forYouCard: {
    width: 224,
    flexShrink: 0,
    borderRadius: 14,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    gap: 4,
  },
  forYouIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(8,121,232,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  forYouCat: { fontSize: 11, fontWeight: '500', color: Colors.mutedForeground },
  forYouTitle: { fontSize: 14, fontWeight: '600', color: Colors.foreground, marginTop: 4 },
  forYouProvider: { fontSize: 12, color: Colors.mutedForeground, marginTop: 2 },
  forYouMeta: { fontSize: 11, color: Colors.mutedForeground, marginTop: 4 },

  customizeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  customizeBtnText: { fontSize: 12, fontWeight: '600', color: Colors.primary },
});
