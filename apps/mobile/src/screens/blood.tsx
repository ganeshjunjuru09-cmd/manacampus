import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  RefreshControl,
  ActivityIndicator,
  useColorScheme,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSupabase } from '@/supabase';
import { Colors } from '@/colors';
import { BloodMap } from './BloodMap';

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

const URGENCY_COLOR: Record<string, string> = {
  critical: Colors.critical,
  urgent: Colors.urgent,
  moderate: Colors.moderate,
};

function urgencyLabel(u: string | null): string {
  if (!u) return 'Moderate';
  return u.charAt(0).toUpperCase() + u.slice(1);
}

function expiryLabel(expiresAt: string | null): string | null {
  if (!expiresAt) return null;
  const ms = new Date(expiresAt).getTime() - Date.now();
  if (ms <= 0) return null;
  const hours = Math.floor(ms / 3_600_000);
  if (hours < 48) return `expires in ${hours}h`;
  return `expires in ${Math.floor(hours / 24)}d`;
}

// The map keeps a fixed height and is never resized. The details panel is an
// absolutely positioned overlay whose `top` edge moves between 0 (fully
// expanded, stopping right below the header) and the collapsed peek.
const MAP_HEIGHT = 260;
const SHEET_MIN = 140;
const DRAG_THRESHOLD = 24;

function RequestCard({ r, dark }: { r: BloodRequest; dark: boolean }) {
  const urgencyColor = URGENCY_COLOR[r.urgency ?? 'moderate'] ?? Colors.moderate;
  const exp = expiryLabel(r.expires_at);
  return (
    <View style={[styles.card, dark ? styles.cardDark : styles.cardLight]}>
      <View style={styles.cardTopRow}>
        <View style={[styles.bloodChip, { backgroundColor: urgencyColor }]}>
          <Text style={styles.bloodChipText}>{r.blood_group ?? '—'}</Text>
          {r.units_needed != null && (
            <Text style={styles.bloodChipUnits}>
              {r.units_needed} unit{r.units_needed > 1 ? 's' : ''}
            </Text>
          )}
        </View>
        <View style={styles.cardMeta}>
          <View style={[styles.urgencyBadge, { backgroundColor: `${urgencyColor}22` }]}>
            <Text style={[styles.urgencyText, { color: urgencyColor }]}>
              {urgencyLabel(r.urgency)}
            </Text>
          </View>
          {exp ? <Text style={[styles.expText, dark && styles.textMutedDark]}>{exp}</Text> : null}
        </View>
      </View>
      <Text style={[styles.cardTitle, dark && styles.textDark]} numberOfLines={2}>
        {r.units_needed
          ? `${r.units_needed} unit${r.units_needed > 1 ? 's' : ''} of ${r.blood_group ?? ''} blood needed`
          : r.title}
        {r.hospital ? ` — ${r.hospital}` : ''}
      </Text>
      {r.content ? (
        <Text style={[styles.cardDesc, dark && styles.textMutedDark]} numberOfLines={2}>
          {r.content}
        </Text>
      ) : null}
    </View>
  );
}

export function BloodScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';

  const [requests, setRequests] = useState<BloodRequest[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [areaH, setAreaH] = useState(0);
  const [sheetTop, setSheetTop] = useState(MAP_HEIGHT - SHEET_MIN);
  const dragBase = useRef<number | null>(null);
  const sheetRef = useRef<View>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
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
      setRequests(data ?? []);
    } catch (e: any) {
      setError(e?.message ?? 'Could not load blood requests');
      setRequests([]);
    } finally {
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

  const maxOffset = Math.max(MAP_HEIGHT - SHEET_MIN, 0);

  // Drag on the grab handle moves the panel over the fixed map. The map view
  // is never unmounted, resized or reloaded during the gesture.
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dy) > 4 && Math.abs(g.dy) > Math.abs(g.dx),
      onPanResponderGrant: () => {
        dragBase.current = sheetTop;
      },
      onPanResponderMove: (_e, g) => {
        const base = dragBase.current ?? sheetTop;
        setSheetTop(Math.min(Math.max(base + g.dy, 0), maxOffset));
      },
      onPanResponderRelease: (_e, g) => {
        const expand = g.vy < -0.5 || g.dy < -DRAG_THRESHOLD;
        const collapse = g.vy > 0.5 || g.dy > DRAG_THRESHOLD;
        if (expand) setSheetTop(0);
        else if (collapse) setSheetTop(maxOffset);
        dragBase.current = null;
      },
    })
  ).current;

  if (requests === null) {
    return (
      <View style={[styles.centerFill, dark ? styles.bgDark : styles.bgLight]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={[styles.loadingText, dark && styles.textDark]}>Loading requests...</Text>
      </View>
    );
  }

  const geotagged = requests.filter(
    (r) => r.latitude != null && r.longitude != null
  );
  const initialRegion =
    geotagged.length > 0
      ? {
          latitude: geotagged[0].latitude!,
          longitude: geotagged[0].longitude!,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }
      : {
          // Fallback centre (Visakhapatnam) when nothing is geotagged yet.
          latitude: 17.6898,
          longitude: 83.2199,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        };

  const hasMap = geotagged.length > 0;
  const emptyState = requests.length === 0 && !error;

  const requestList = (
    <>
      {emptyState ? (
        <View style={[styles.emptyCard, dark ? styles.cardDark : styles.cardLight]}>
          <Text style={[styles.emptyTitle, dark && styles.textDark]}>
            No active blood requests
          </Text>
          <Text style={[styles.emptySubtitle, dark && styles.textMutedDark]}>
            When someone in the community needs blood, it will appear here.
          </Text>
        </View>
      ) : null}
      {requests.map((r) => (
        <RequestCard key={r.id} r={r} dark={dark} />
      ))}
      <View style={{ height: 24 }} />
    </>
  );

  return (
    <View
      style={[
        styles.container,
        dark ? styles.bgDark : styles.bgLight,
        { paddingTop: insets.top },
      ]}
    >
      <View style={[styles.header, dark && styles.headerDark]}>
        <Text style={styles.headerTitle}>Blood Donation</Text>
        <Text style={styles.headerSubtitle}>
          {requests.length > 0
            ? `${requests.length} active request${requests.length > 1 ? 's' : ''}`
            : 'No active requests'}
        </Text>
      </View>

      {error ? (
        <View style={[styles.errorBanner, dark && styles.errorBannerDark]}>
          <Text style={[styles.errorText, dark && styles.errorTextDark]}>Blood requests could not be loaded: {error}</Text>
        </View>
      ) : null}

      <View
        style={{ flex: 1 }}
        onLayout={(e) => {
          const h = e.nativeEvent.layout.height;
          if (Math.abs(h - areaH) > 1) setAreaH(h);
        }}
      >
        {hasMap ? (
          <View style={[styles.mapWrap, { height: MAP_HEIGHT }]}>
            <BloodMap requests={geotagged} initialRegion={initialRegion} />
          </View>
        ) : null}

        {hasMap ? (
          <View
            ref={sheetRef}
            style={[
              styles.sheet,
              dark ? styles.sheetDark : styles.sheetLight,
              { top: sheetTop },
            ]}
          >
            <View style={styles.sheetHandleWrap} {...panResponder.panHandlers}>
              <View style={[styles.sheetHandle, dark && styles.sheetHandleDark]} />
              <Text style={[styles.sheetHint, dark && styles.textMutedDark]}>
                {sheetTop < maxOffset / 2 ? 'Pull down to collapse' : 'Pull up to see requests'}
              </Text>
            </View>
            <ScrollView
              style={styles.sheetScroll}
              contentContainerStyle={styles.listContent}
              scrollEnabled={sheetTop < maxOffset / 2}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[Colors.primary]}
                  tintColor={Colors.primary}
                />
              }
            >
              {requestList}
            </ScrollView>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={[Colors.primary]}
                tintColor={Colors.primary}
              />
            }
          >
            {requestList}
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bgLight: { backgroundColor: Colors.background },
  bgDark: { backgroundColor: Colors.backgroundDark },
  textDark: { color: Colors.foregroundDark },
  textMutedDark: { color: Colors.mutedForegroundDark },
  centerFill: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  loadingText: { fontSize: 14, fontWeight: '600', color: Colors.mutedForeground },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.destructive,
  },
  headerDark: { backgroundColor: '#7F1D1D' },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#FFFFFF' },
  headerSubtitle: { fontSize: 13, fontWeight: '500', color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  errorBanner: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 10,
  },
  errorBannerDark: { backgroundColor: 'rgba(245,158,11,0.15)' },
  errorText: { fontSize: 13, fontWeight: '500', color: '#92400E' },
  errorTextDark: { color: '#FCD34D' },
  mapWrap: { width: '100%', overflow: 'hidden', backgroundColor: Colors.muted },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    overflow: 'hidden',
  },
  sheetLight: {
    backgroundColor: Colors.background,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: -4 },
    shadowRadius: 12,
    elevation: 12,
  },
  sheetDark: {
    backgroundColor: Colors.cardDark,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: -4 },
    shadowRadius: 12,
    elevation: 12,
  },
  sheetHandleWrap: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 6,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
  },
  sheetHandleDark: { backgroundColor: Colors.borderDark },
  sheetHint: { fontSize: 10, fontWeight: '500', marginTop: 2 },
  sheetScroll: { flex: 1 },
  scrollView: { flex: 1 },
  listContent: { padding: 16, gap: 14 },
  emptyCard: { borderRadius: 16, padding: 24, alignItems: 'center' },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: Colors.foreground },
  emptySubtitle: { fontSize: 13, color: Colors.mutedForeground, marginTop: 6, textAlign: 'center' },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  cardLight: { backgroundColor: Colors.card },
  cardDark: { backgroundColor: Colors.cardDark },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bloodChip: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bloodChipText: { fontSize: 15, fontWeight: '800', color: '#FFFFFF' },
  bloodChipUnits: { fontSize: 9, fontWeight: '600', color: 'rgba(255,255,255,0.9)' },
  cardMeta: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  urgencyBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  urgencyText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  expText: { fontSize: 11, fontWeight: '500', color: Colors.mutedForeground },
  cardTitle: { fontSize: 15, fontWeight: '700', color: Colors.foreground, lineHeight: 21 },
  cardDesc: { fontSize: 13, color: Colors.mutedForeground, lineHeight: 18 },
});
