// Mirrors app/live/page.tsx + components/page-contents/live-content.tsx.
// The web version is a vertical pager of live feed posts; the closest correct
// mobile equivalent is a vertical FlatList of live posts with a Live top bar.
// (Data source: live Supabase posts with is_live = true, matching the website's
// feed data contract — no mock data.)
import { Colors } from '@/colors';
import { getSupabase } from '@/supabase';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

interface LivePost {
  id: string;
  title: string;
  content: string | null;
  category: string;
  location: string | null;
  image_url: string | null;
  created_at: string;
}

export default function LiveScreen() {
  const router = useRouter();
  const [posts, setPosts] = useState<LivePost[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      setError(null);
      const { data, error: err } = await getSupabase()
        .from('posts')
        .select('id, title, content, category, location, image_url, created_at')
        .eq('is_live', true)
        .order('created_at', { ascending: false })
        .limit(20);
      if (err) throw err;
      setPosts((data ?? []) as LivePost[]);
    } catch (e: any) {
      setError(e?.message ?? 'Could not load live posts');
      setPosts((p) => p ?? []);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load();
    setTimeout(() => setRefreshing(false), 800);
  }, [load]);

  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={Colors.foreground} />
        </Pressable>
        <View style={styles.titleWrap}>
          <View style={styles.liveDot} />
          <Ionicons name="radio" size={16} color={Colors.destructive} />
          <Text style={styles.titleText}>Live</Text>
        </View>
        <Text style={styles.count}>{posts ? `${posts.length} posts` : ''}</Text>
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>Live posts could not be loaded: {error}</Text>
        </View>
      ) : null}

      {posts === null ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : posts.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>No live posts right now. Check back soon!</Text>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(p) => p.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} tintColor={Colors.primary} />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.badgeRow}>
                <View style={styles.liveBadge}>
                  <View style={styles.liveDotSm} />
                  <Text style={styles.liveBadgeText}>Live</Text>
                </View>
                <View style={styles.timeRow}>
                  <Ionicons name="time" size={12} color={Colors.mutedForeground} />
                  <Text style={styles.timeText}>{new Date(item.created_at).toLocaleString()}</Text>
                </View>
              </View>
              <Text style={styles.postTitle}>{item.title}</Text>
              {item.content ? <Text style={styles.postBody}>{item.content}</Text> : null}
              {item.location ? (
                <View style={styles.locationRow}>
                  <Ionicons name="location" size={12} color={Colors.mutedForeground} />
                  <Text style={styles.locationText}>{item.location}</Text>
                </View>
              ) : null}
              <Link href="/feeds" asChild>
                <Pressable style={styles.doneBtn}>
                  <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
                  <Text style={styles.doneText}>Already Done</Text>
                </Pressable>
              </Link>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  titleWrap: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.destructive },
  liveDotSm: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.destructive },
  titleText: { fontSize: 16, fontWeight: '700', color: Colors.foreground },
  count: { fontSize: 12, color: Colors.mutedForeground },
  list: { padding: 16, paddingBottom: 40, gap: 12 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    gap: 10,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  badgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(220,38,38,0.1)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  liveBadgeText: { fontSize: 11, fontWeight: '700', color: Colors.destructive },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timeText: { fontSize: 11, color: Colors.mutedForeground },
  postTitle: { fontSize: 16, fontWeight: '700', lineHeight: 22, color: Colors.foreground },
  postBody: { fontSize: 13, lineHeight: 19.5, color: Colors.mutedForeground },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { fontSize: 12, color: Colors.mutedForeground },
  doneBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 4,
  },
  doneText: { fontSize: 12, fontWeight: '600', color: Colors.primary },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyText: { fontSize: 14, color: Colors.mutedForeground, textAlign: 'center' },
  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorBox: {
    margin: 16,
    backgroundColor: 'rgba(245,158,11,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.4)',
    borderRadius: 12,
    padding: 12,
  },
  errorText: { fontSize: 12, lineHeight: 18, color: '#B45309' },
});
