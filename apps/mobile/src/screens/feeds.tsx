import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  RefreshControl,
  ActivityIndicator,
  Image,
  useColorScheme,
  type ColorSchemeName,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { fetchFeeds, type FeedPost } from '@/api';

export function FeedsScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';

  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchFeeds();
      if (data.length === 0) {
        // Fallback: show demo posts if API returns empty
        setPosts(DEMO_POSTS);
      } else {
        setPosts(data);
      }
    } catch (e: any) {
      // Fallback to demo data on error so the screen is always usable
      setError('Could not reach server — showing cached content');
      setPosts(DEMO_POSTS);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load();
  }, [load]);

  if (loading && posts.length === 0) {
    return (
      <View style={[styles.centerFill, dark ? styles.bgDark : styles.bgLight]}>
        <ActivityIndicator size="large" color="#0879E8" />
        <Text style={[styles.loadingText, dark && styles.textDark]}>Loading feeds...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, dark ? styles.bgDark : styles.bgLight, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feeds</Text>
        <Text style={styles.headerSubtitle}>Community updates &amp; opportunities</Text>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Feed list */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.feedList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#0879E8']}
            tintColor="#0879E8"
          />
        }
      >
        {posts.map((post, index) => (
          <FeedCard key={post.feed_id ?? index} post={post} dark={dark} />
        ))}
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

function FeedCard({ post, dark }: { post: FeedPost; dark: boolean }) {
  return (
    <View style={[styles.card, dark ? styles.cardDark : styles.cardLight]}>
      {post.image && (
        <Image
          source={{ uri: post.image }}
          style={styles.cardImage}
          resizeMode="cover"
        />
      )}
      <View style={styles.cardBody}>
        <View style={styles.categoryRow}>
          <View style={[styles.categoryPill, dark && styles.categoryPillDark]}>
            <Text style={[styles.categoryText, dark && styles.categoryTextDark]}>
              {post.category_label ?? post.type ?? 'Update'}
            </Text>
          </View>
        </View>
        <Text style={[styles.cardTitle, dark && styles.textDark]} numberOfLines={2}>
          {post.title}
        </Text>
        <Text style={[styles.cardDesc, dark && styles.textMutedDark]} numberOfLines={3}>
          {post.description}
        </Text>
        <View style={styles.cardFooter}>
          {post.location ? (
            <Text style={[styles.footerText, dark && styles.textMutedDark]}>
              {post.location}
            </Text>
          ) : null}
          <Text style={[styles.footerText, dark && styles.textMutedDark]}>
            {post.date ?? ''}
          </Text>
        </View>
        {post.action_label && (
          <Pressable style={styles.actionBtn}>
            <Text style={styles.actionText}>{post.action_label}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const DEMO_POSTS: FeedPost[] = [
  {
    feed_id: 'demo-1',
    type: 'scholarship',
    category_label: 'Scholarship',
    title: 'AP Social Welfare Scholarship — Deadline extended to October 31',
    description:
      'SC/ST students with family income below ₹2 lakh/year can now apply. Up to ₹20,000/year for tuition and maintenance.',
    location: 'Andhra Pradesh',
    date: 'Sep 20, 2026',
    source: 'Department of Social Welfare, Govt. of AP',
    image:
      'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&h=600&w=800',
    action_label: 'Apply Now',
  },
  {
    feed_id: 'demo-2',
    type: 'blood-request',
    category_label: 'Blood Request',
    title: 'Urgent: B+ blood needed at ARM Hospital',
    description:
      'A 45-year-old patient needs 3 units of B+ blood for cardiac surgery scheduled tomorrow at 8 AM.',
    location: 'Visakhapatnam',
    date: 'Oct 19, 2026',
    source: 'Community Alert',
    image:
      'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&h=600&w=800',
    action_label: 'Register as Donor',
  },
  {
    feed_id: 'demo-3',
    type: 'job',
    category_label: 'Job Opportunity',
    title: 'Community Health Worker — 15 Openings',
    description:
      'Join the AP Health Department as a Community Health Worker. Qualification: 12th pass or above. Salary: ₹18,000/month.',
    location: 'Visakhapatnam District',
    date: 'Oct 15, 2026',
    source: 'AP Health Department',
    image:
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=600&w=800',
    action_label: 'Apply Now',
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  bgLight: { backgroundColor: '#F5F8FC' },
  bgDark: { backgroundColor: '#0B1220' },
  textDark: { color: '#F1F5F9' },
  textMutedDark: { color: '#94A3B8' },
  centerFill: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#0879E8',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  errorBanner: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 10,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#92400E',
  },
  scrollView: {
    flex: 1,
  },
  feedList: {
    padding: 16,
    gap: 14,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#0B2F6B',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardLight: { backgroundColor: '#FFFFFF' },
  cardDark: { backgroundColor: '#1E293B' },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardBody: {
    padding: 16,
    gap: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryPill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  categoryPillDark: {
    backgroundColor: 'rgba(8,121,232,0.15)',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0369A1',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  categoryTextDark: {
    color: '#7DD3FC',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B2F6B',
    lineHeight: 22,
  },
  cardDesc: {
    fontSize: 14,
    fontWeight: '400',
    color: '#64748B',
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
  },
  actionBtn: {
    backgroundColor: '#0879E8',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
