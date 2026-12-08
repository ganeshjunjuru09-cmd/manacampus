// Mirror of app/create/page.tsx + components/home/create-view.tsx — six
// category cards linking to the right composer destinations.
import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const createCategories = [
  { icon: 'megaphone' as const, label: 'Announcement', desc: 'Share news or updates', href: '/feeds', color: '#3B82F6' },
  { icon: 'water' as const, label: 'Blood Request', desc: 'Request blood donors', href: '/services/blood-donation', color: '#F43F5E' },
  { icon: 'medkit' as const, label: 'Medical Camp', desc: 'Organize a health camp', href: '/services/medical-camps', color: '#10B981' },
  { icon: 'calendar' as const, label: 'Community Event', desc: 'Create an event', href: '/community/events', color: '#F59E0B' },
  { icon: 'information-circle' as const, label: 'Information', desc: 'Share useful info', href: '/feeds', color: '#06B6D4' },
  { icon: 'add' as const, label: 'Volunteer Drive', desc: 'Start a volunteer drive', href: '/volunteer/donation-drives', color: '#8B5CF6' },
];

export default function CreateScreen() {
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

  return (
    <View style={[styles.container, { backgroundColor: t.bg, paddingTop: insets.top }]}>
      <View style={styles.headRow}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={[styles.backBtn, { borderColor: t.border }]}>
          <Ionicons name="arrow-back" size={18} color={t.text} />
        </Pressable>
        <Text style={[styles.headTitle, { color: t.text }]}>Create</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.sectionTitle, { color: t.text }]}>What would you like to create?</Text>
        <View style={styles.grid}>
          {createCategories.map((cat) => (
            <Link key={cat.label} href={cat.href as never} asChild>
              <Pressable style={[styles.catCard, { backgroundColor: t.card, borderColor: t.border }]}>
                <View style={[styles.catIcon, { backgroundColor: `${cat.color}1A` }]}>
                  <Ionicons name={cat.icon} size={20} color={cat.color} />
                </View>
                <View style={styles.catBody}>
                  <Text style={[styles.catLabel, { color: t.text }]} numberOfLines={1}>{cat.label}</Text>
                  <Text style={[styles.catDesc, { color: t.muted }]} numberOfLines={1}>{cat.desc}</Text>
                </View>
              </Pressable>
            </Link>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  headTitle: { fontSize: 18, fontWeight: '700' },
  scroll: { padding: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 14, fontWeight: '700', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catCard: {
    width: '47.5%',
    flexGrow: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  catIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  catBody: { gap: 2 },
  catLabel: { fontSize: 13, fontWeight: '600' },
  catDesc: { fontSize: 11 },
});
