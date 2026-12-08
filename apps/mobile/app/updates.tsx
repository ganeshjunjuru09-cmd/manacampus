// Mirror of app/updates/page.tsx + components/smart-updates/notification-center.tsx
// Latest/Archived tabs, date-grouped rows, archive action, auto-expiry after 48h.
import { Colors } from '@/colors';
import { smartUpdateTemplates, type SmartUpdateTemplate } from '@/data/smart-updates-data';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const STORAGE_KEY = 'manacampus-smart-updates';
const ARCHIVE_AFTER_HOURS = 48;

type NotificationItem = SmartUpdateTemplate & { read: boolean; archived: boolean };

function groupByDate(items: NotificationItem[]): { label: string; items: NotificationItem[] }[] {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 86400000;
  const groups: Record<string, NotificationItem[]> = {};
  for (const item of items) {
    let label: string;
    if (item.timestamp >= startOfToday) label = 'Today';
    else if (item.timestamp >= startOfYesterday) label = 'Yesterday';
    else
      label = new Date(item.timestamp).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      });
    (groups[label] ??= []).push(item);
  }
  return Object.entries(groups).map(([label, items]) => ({ label, items }));
}

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(diff / 3600000);
  const day = Math.floor(diff / 86400000);
  if (min < 1) return 'Just now';
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day === 1) return 'Yesterday';
  return `${day}d ago`;
}

export default function UpdatesScreen() {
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

  const [tab, setTab] = useState<'latest' | 'archived'>('latest');
  const [archivedIds, setArchivedIds] = useState<string[]>([]);

  const items = useMemo<NotificationItem[]>(() => {
    const nowTs = Date.now();
    return smartUpdateTemplates
      .filter((u) => !u.expiryTime || u.expiryTime > nowTs)
      .map((u) => ({
        ...u,
        read: false,
        archived: archivedIds.includes(u.id) || nowTs - u.timestamp >= ARCHIVE_AFTER_HOURS * 3600000,
      }))
      .sort((a, b) => {
        if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
        if (b.priority === 'urgent' && a.priority !== 'urgent') return 1;
        return b.timestamp - a.timestamp;
      });
  }, [archivedIds]);

  const archive = useCallback((id: string) => {
    setArchivedIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  }, []);

  const latest = items.filter((i) => !i.archived);
  const archived = items.filter((i) => i.archived);
  const groups = groupByDate(tab === 'latest' ? latest : archived);

  return (
    <View style={[styles.container, { backgroundColor: t.bg, paddingTop: insets.top }]}>
      <View style={styles.headRow}>
        <Text style={[styles.headTitle, { color: t.text }]}>Notifications</Text>
      </View>

      <View style={styles.toolbar}>
        <View style={[styles.tabs, { borderColor: t.border }]}>
          {(
            [
              { id: 'latest' as const, label: 'Latest', icon: 'time' as const },
              { id: 'archived' as const, label: 'Archived', icon: 'archive' as const },
            ] as const
          ).map((x) => {
            const active = tab === x.id;
            return (
              <Pressable
                key={x.id}
                onPress={() => setTab(x.id)}
                style={[styles.tab, active && { backgroundColor: Colors.primary }]}
              >
                <Ionicons name={x.icon} size={13} color={active ? '#FFFFFF' : t.muted} />
                <Text style={[styles.tabText, { color: active ? '#FFFFFF' : t.muted }]}>{x.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {groups.length === 0 ? (
          <Text style={[styles.empty, { color: t.muted }]}>
            {tab === 'latest' ? 'No latest notifications' : 'No archived notifications'}
          </Text>
        ) : (
          groups.map((group) => (
            <View key={group.label} style={styles.group}>
              <Text style={[styles.groupLabel, { color: t.muted }]}>{group.label}</Text>
              {group.items.map((item) => (
                <NotificationRow key={item.id} item={item} onArchive={archive} t={t} />
              ))}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

function NotificationRow({
  item,
  onArchive,
  t,
}: {
  item: NotificationItem;
  onArchive: (id: string) => void;
  t: { card: string; border: string; text: string; muted: string };
}) {
  const urgent = item.priority === 'urgent';
  return (
    <View style={[styles.item, { backgroundColor: t.card, borderColor: t.border }]}>
      <Link href={item.actionUrl as never} asChild>
        <Pressable style={styles.itemLink}>
          <View style={[styles.itemIcon, urgent && { backgroundColor: 'rgba(220,38,38,0.1)' }]}>
            <Ionicons name={item.icon} size={16} color={urgent ? Colors.destructive : Colors.primary} />
          </View>
          <View style={styles.itemBody}>
            <View style={styles.itemTitleRow}>
              <Text style={[styles.itemTitle, { color: t.text }]} numberOfLines={1}>
                {item.title}
              </Text>
              {urgent ? (
                <View style={styles.urgentTag}>
                  <Text style={styles.urgentTagText}>Urgent</Text>
                </View>
              ) : null}
              {!item.read ? <View style={styles.unreadDot} /> : null}
            </View>
            <Text style={[styles.itemMsg, { color: t.muted }]}>{item.message}</Text>
            <View style={styles.itemMeta}>
              <Text style={[styles.itemCategory, { color: Colors.primary }]}>{item.category}</Text>
              {item.location ? (
                <View style={styles.metaLoc}>
                  <Ionicons name="location" size={10} color={t.muted} />
                  <Text style={[styles.metaText, { color: t.muted }]}>{item.location}</Text>
                </View>
              ) : null}
              <Text style={[styles.metaText, { color: t.muted }]}>{formatTime(item.timestamp)}</Text>
            </View>
          </View>
        </Pressable>
      </Link>
      <Pressable
        onPress={() => onArchive(item.id)}
        hitSlop={8}
        style={[styles.archiveBtn, { borderColor: t.border }]}
        accessibilityLabel="Archive notification"
      >
        <Ionicons name="archive" size={13} color={t.muted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headRow: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  headTitle: { fontSize: 20, fontWeight: '700' },
  toolbar: { paddingHorizontal: 16, paddingBottom: 12 },
  tabs: { flexDirection: 'row', borderRadius: 10, borderWidth: 1, overflow: 'hidden', alignSelf: 'flex-start' },
  tab: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 7 },
  tabText: { fontSize: 12, fontWeight: '600' },
  scroll: { padding: 16, paddingTop: 4, paddingBottom: 40, gap: 12 },
  empty: { textAlign: 'center', marginTop: 48, fontSize: 14 },
  group: { gap: 8 },
  groupLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  item: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, borderWidth: 1, overflow: 'hidden' },
  itemLink: { flex: 1, flexDirection: 'row', gap: 10, padding: 12, minWidth: 0 },
  itemIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: 'rgba(13,78,76,0.08)', alignItems: 'center', justifyContent: 'center' },
  itemBody: { flex: 1, minWidth: 0, gap: 2 },
  itemTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  itemTitle: { fontSize: 13, fontWeight: '600', flexShrink: 1 },
  urgentTag: { backgroundColor: 'rgba(220,38,38,0.1)', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 1 },
  urgentTagText: { fontSize: 9, fontWeight: '700', color: Colors.destructive, textTransform: 'uppercase' },
  unreadDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary },
  itemMsg: { fontSize: 12, lineHeight: 17 },
  itemMeta: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 3 },
  itemCategory: { fontSize: 10, fontWeight: '700' },
  metaLoc: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  metaText: { fontSize: 10 },
  archiveBtn: { marginRight: 10, width: 28, height: 28, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
