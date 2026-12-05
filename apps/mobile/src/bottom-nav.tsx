import { Colors } from '@/colors';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mirrors website GlobalBottomNav: Home / Search / Saved / Profile,
// emerald active state with soft pill background.
const TABS = [
  { href: '/', label: 'Home', icon: 'home' as const },
  { href: '/search', label: 'Search', icon: 'search' as const },
  { href: '/saved', label: 'Saved', icon: 'bookmark' as const },
  { href: '/profile', label: 'Profile', icon: 'person' as const },
];

export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Pressable
            key={tab.href}
            style={[styles.slot, active && styles.slotActive]}
            onPress={() => router.navigate(tab.href)}
            android_ripple={{ color: 'rgba(13,78,76,0.12)', borderless: false }}
          >
            <Ionicons
              name={tab.icon}
              size={20}
              color={active ? Colors.primary : Colors.mutedForeground}
              style={active ? styles.iconActive : undefined}
            />
            <Text style={[styles.label, active && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(229,229,229,0.6)',
    height: 56,
  },
  slot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 4,
    borderRadius: 16,
  },
  slotActive: {
    backgroundColor: 'rgba(13,78,76,0.1)',
  },
  iconActive: {
    transform: [{ translateY: -1 }],
  },
  label: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.1,
    lineHeight: 9,
    color: Colors.mutedForeground,
  },
  labelActive: {
    color: Colors.primary,
  },
});
