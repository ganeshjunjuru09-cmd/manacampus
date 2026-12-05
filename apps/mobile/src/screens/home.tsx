import { Colors } from '@/colors';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { useSafeAreaInsets as useInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TopBar } from '@/components/top-bar';
import { UpdatesBar } from '@/components/updates-bar';

const SECTIONS = [
  { href: '/feeds', label: 'Feeds', desc: 'Community updates & opportunities', icon: 'newspaper' as const },
  { href: '/blood', label: 'Blood Donation', desc: 'Live requests & donor registration', icon: 'water' as const },
  { href: '/login', label: 'Sign In', desc: 'Mobile OTP or Google', icon: 'log-in-outline' as const },
];

export function HomeScreen() {
  const insets = useInsets();

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: insets.top }}>
        <TopBar showBack={false} showLogo showNotifications notificationDot />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} stickyHeaderIndices={undefined}>
        <UpdatesBar text="ManaCampus — Learn, Grow, Belong" />

        <View style={styles.sectionWrap}>
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} asChild>
              <Pressable style={styles.card} android_ripple={{ color: 'rgba(13,78,76,0.08)' }}>
                <View style={styles.iconWrap}>
                  <Ionicons name={s.icon} size={20} color={Colors.primary} />
                </View>
                <View style={styles.cardText}>
                  <Text style={styles.cardTitle}>{s.label}</Text>
                  <Text style={styles.cardDesc}>{s.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.mutedForeground} />
              </Pressable>
            </Link>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    paddingBottom: 24,
  },
  sectionWrap: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 16,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(13,78,76,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.foreground,
  },
  cardDesc: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.mutedForeground,
  },
});
