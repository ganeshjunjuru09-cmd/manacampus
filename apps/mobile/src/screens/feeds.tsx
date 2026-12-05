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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fetchFeeds, categoryLabel, timeAgo, type FeedPost } from '@/api';
import { Colors } from '@/colors';
import { TopBar } from '@/components/top-bar';

export function FeedsScreen() {
  const insets = useSafeAreaInsets();

  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchFeeds();
      setPosts(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load feeds');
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

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TopBar showBack={false} title="Feeds" subtitle="Community updates & opportunities" />

      {error ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>Could not load feeds: {error}</Text>
        </View>
      ) : null}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.feedList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} tintColor={Colors.primary} />
        }
      >
        {loading && posts.length === 0 ? (
          <View style={styles.centerFill}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.loadingText}>Loading feeds...</Text>
          </View>
        ) : posts.length === 0 && !error ? (
          <View style={styles.centerFill}>
            <Text style={styles.emptyTitle}>No feeds yet</Text>
            <Text style={styles.emptyText}>Check back soon for community updates.</Text>
          </View>
        ) : (
          posts.map((post) => <FeedCard key={post.id} post={post} />)
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

function FeedCard({ post }: { post: FeedPost }) {
  const label = categoryLabel(post.category);
  const isBlood = post.category === 'blood-request';

  return (
    <View style={styles.card}>
      {post.image_url ? <Image source={{ uri: post.image_url }} style={styles.cardImage} resizeMode="cover" /> : null}
      <View style={styles.cardBody}>
        <View style={styles.categoryRow}>
          <View style={[styles.categoryPill, isBlood && { backgroundColor: 'rgba(220,38,38,0.1)' }]}>
            <Text style={[styles.categoryText, isBlood && { color: Colors.critical }]}>{label}</Text>
          </View>
          {isBlood && post.urgency ? (
            <View style={[styles.categoryPill, { backgroundColor: 'rgba(217,119,6,0.1)' }]}>
              <Text style={[styles.categoryText, { color: Colors.urgent }]}>{post.urgency}</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.cardTitle} numberOfLines={2}>{post.title}</Text>
        {post.content ? (
          <Text style={styles.cardDesc} numberOfLines={3}>{post.content}</Text>
        ) : null}
        <View style={styles.cardFooter}>
          {post.location ? <Text style={styles.footerText}>{post.location}</Text> : <View />}
          <Text style={styles.footerText}>{timeAgo(post.created_at)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: { flex: 1 },
  feedList: { padding: 16, gap: 14 },
  centerFill: {
    paddingVertical: 48,
    alignItems: 'center',
    gap: 10,
  },
  loadingText: { fontSize: 14, fontWeight: '600', color: Colors.mutedForeground },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: Colors.foreground },
  emptyText: { fontSize: 13, color: Colors.mutedForeground, textAlign: 'center' },
  errorBanner: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 10,
  },
  errorText: { fontSize: 13, fontWeight: '500', color: '#92400E' },
  card: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardImage: { width: '100%', height: 180 },
  cardBody: { padding: 16, gap: 8 },
  categoryRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  categoryPill: {
    backgroundColor: 'rgba(13,78,76,0.08)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.foreground, lineHeight: 22 },
  cardDesc: { fontSize: 14, fontWeight: '400', color: Colors.mutedForeground, lineHeight: 20 },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  footerText: { fontSize: 12, fontWeight: '500', color: Colors.mutedForeground },
});
