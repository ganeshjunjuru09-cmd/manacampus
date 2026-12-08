import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal,
  useColorScheme,
} from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Ionicon = React.ComponentProps<typeof Ionicons>['name'];

// Five primary destinations: Home, Feeds, Create (+), Search, Community.
// "More" lives inside the Create sheet so the bar stays uncluttered.
const TABS: { href: string; label: string; icon: Ionicon }[] = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/feeds', label: 'Feeds', icon: 'albums' },
  { href: '/search', label: 'Search', icon: 'search' },
  { href: '/community', label: 'Community', icon: 'people' },
];

const CREATE_ACTIONS: { href: string; label: string; icon: Ionicon; description: string }[] = [
  { href: '/create', label: 'Create Post', icon: 'add-circle', description: 'Announcements, events, info and more' },
  { href: '/services/blood-donation', label: 'Blood Request', icon: 'water', description: 'View and follow live requests' },
  { href: '/community/events', label: 'Community Event', icon: 'calendar', description: 'See what is happening nearby' },
  { href: '/volunteer/opportunities', label: 'Volunteer', icon: 'hand-left', description: 'Find causes to support' },
];

const MORE_ITEMS: { href: string; label: string; icon: Ionicon }[] = [
  { href: '/students', label: 'Students', icon: 'school' },
  { href: '/opportunities', label: 'Opportunities', icon: 'briefcase' },
  { href: '/services', label: 'Services', icon: 'grid' },
  { href: '/discover', label: 'Discover', icon: 'compass' },
  { href: '/health', label: 'Health', icon: 'heart' },
  { href: '/updates', label: 'Notifications', icon: 'notifications' },
  { href: '/government', label: 'Government', icon: 'business' },
  { href: '/legal', label: 'Legal', icon: 'scale' },
  { href: '/help', label: 'Help', icon: 'information-circle' },
  { href: '/contact', label: 'Contact', icon: 'call' },
  { href: '/organizations', label: 'Organizations', icon: 'people-circle' },
  { href: '/events', label: 'Events', icon: 'calendar' },
  { href: '/resources', label: 'Resources', icon: 'folder' },
  { href: '/about', label: 'About', icon: 'information-circle' },
  { href: '/saved', label: 'Saved', icon: 'bookmark' },
  { href: '/profile', label: 'Profile', icon: 'person' },
];

export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const [sheetOpen, setSheetOpen] = useState(false);

  const open = (href: string) => {
    setSheetOpen(false);
    router.navigate(href);
  };

  return (
    <>
      <View style={[styles.container, dark && styles.containerDark]}>
        {TABS.slice(0, 2).map((tab) => (
          <NavSlot key={tab.href} tab={tab} active={pathname === tab.href} dark={dark} onPress={() => router.navigate(tab.href)} />
        ))}

        <View style={styles.createSlot}>
          <Pressable
            style={({ pressed }) => [styles.createBtn, pressed && styles.createBtnPressed]}
            onPress={() => setSheetOpen(true)}
            android_ripple={{ color: 'rgba(255,255,255,0.3)', borderless: false }}
          >
            <Ionicons name="add" size={26} color="#FFFFFF" />
          </Pressable>
          <Text style={[styles.label, dark && styles.labelDark, styles.createLabel]}>Create</Text>
        </View>

        {TABS.slice(2).map((tab) => (
          <NavSlot key={tab.href} tab={tab} active={pathname === tab.href} dark={dark} onPress={() => router.navigate(tab.href)} />
        ))}
      </View>

      <Modal visible={sheetOpen} transparent animationType="slide" onRequestClose={() => setSheetOpen(false)}>
        <Pressable style={styles.sheetBackdrop} onPress={() => setSheetOpen(false)}>
          <Pressable style={[styles.sheet, dark && styles.sheetDark, { paddingBottom: insets.bottom + 12 }]} onPress={(e) => e.stopPropagation()}>
            <View style={styles.sheetHandle} />
            <Text style={[styles.sheetTitle, dark && styles.textDark]}>Create & Explore</Text>

            <Text style={[styles.sheetSection, dark && styles.textMutedDark]}>Create</Text>
            <View style={styles.sheetGrid}>
              {CREATE_ACTIONS.map((action) => (
                <Pressable
                  key={action.href}
                  style={({ pressed }) => [styles.sheetCard, dark && styles.sheetCardDark, pressed && { opacity: 0.7 }]}
                  onPress={() => open(action.href)}
                >
                  <View style={styles.sheetIcon}>
                    <Ionicons name={action.icon} size={20} color={Colors.primary} />
                  </View>
                  <Text style={[styles.sheetCardTitle, dark && styles.textDark]} numberOfLines={1}>{action.label}</Text>
                  <Text style={[styles.sheetCardDesc, dark && styles.textMutedDark]} numberOfLines={2}>{action.description}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.sheetSection, dark && styles.textMutedDark]}>More</Text>
            <View style={styles.moreGrid}>
              {MORE_ITEMS.map((item) => (
                <Pressable
                  key={item.href}
                  style={({ pressed }) => [styles.moreItem, pressed && { opacity: 0.7 }]}
                  onPress={() => open(item.href)}
                >
                  <View style={[styles.moreIcon, dark && styles.moreIconDark]}>
                    <Ionicons name={item.icon} size={18} color={dark ? Colors.primaryDarkTheme : Colors.primary} />
                  </View>
                  <Text style={[styles.moreLabel, dark && styles.textDark]} numberOfLines={2}>{item.label}</Text>
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function NavSlot({
  tab,
  active,
  dark,
  onPress,
}: {
  tab: { href: string; label: string; icon: Ionicon };
  active: boolean;
  dark: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.slot, active && (dark ? styles.slotActiveDark : styles.slotActive)]}
      onPress={onPress}
      android_ripple={{ color: 'rgba(13,78,76,0.12)', borderless: false }}
    >
      <Ionicons name={tab.icon} size={20} color={active ? Colors.primary : dark ? Colors.mutedForegroundDark : Colors.mutedForeground} />
      <Text style={[styles.label, dark && styles.labelDark, active && styles.labelActive]}>{tab.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(229,229,229,0.6)',
    height: 60,
  },
  containerDark: {
    backgroundColor: '#16181B',
    borderTopColor: Colors.borderDark,
  },
  slot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    borderRadius: 16,
  },
  slotActive: {
    backgroundColor: 'rgba(13,78,76,0.1)',
  },
  slotActiveDark: {
    backgroundColor: 'rgba(31,107,104,0.25)',
  },
  label: {
    fontSize: 9.5,
    fontWeight: '600',
    letterSpacing: 0.1,
    lineHeight: 10,
    color: Colors.mutedForeground,
  },
  labelDark: { color: Colors.mutedForegroundDark },
  labelActive: { color: Colors.primary },

  createSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  createBtn: {
    width: 44,
    height: 44,
    marginTop: -18,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0D4E4C',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  createBtnPressed: { transform: [{ scale: 0.93 }] },
  createLabel: { color: Colors.primary },

  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  sheetDark: { backgroundColor: Colors.cardDark },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    marginBottom: 14,
  },
  sheetTitle: { fontSize: 17, fontWeight: '800', color: Colors.foreground, marginBottom: 14 },
  sheetSection: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: Colors.mutedForeground,
    marginBottom: 8,
  },
  sheetGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  sheetCard: {
    flexGrow: 1,
    minWidth: '47%',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 12,
    gap: 4,
    backgroundColor: Colors.background,
  },
  sheetCardDark: { borderColor: Colors.borderDark, backgroundColor: Colors.mutedDark },
  sheetIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(13,78,76,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  sheetCardTitle: { fontSize: 13.5, fontWeight: '700', color: Colors.foreground },
  sheetCardDesc: { fontSize: 11, color: Colors.mutedForeground, lineHeight: 15 },
  moreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  moreItem: {
    width: '20%',
    minWidth: '20%',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  moreIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(13,78,76,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreIconDark: { backgroundColor: 'rgba(31,107,104,0.25)' },
  moreLabel: { fontSize: 10, fontWeight: '600', color: Colors.foreground, textAlign: 'center' },
  textDark: { color: Colors.foregroundDark },
  textMutedDark: { color: Colors.mutedForegroundDark },
});
