import { Colors } from '@/colors';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const TABS = [
  { href: '/', label: 'Home', icon: 'home' as const },
  { href: '/feeds', label: 'Feeds', icon: 'newspaper' as const },
  { href: '/blood', label: 'Blood', icon: 'water' as const },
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
            style={styles.slot}
            onPress={() => router.navigate(tab.href)}
            android_ripple={{ color: 'rgba(8,121,232,0.15)' }}
          >
            <Ionicons
              name={tab.icon}
              size={22}
              color={active ? Colors.primary : Colors.muted}
            />
            <Text style={[styles.label, active && styles.labelActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    height: 56,
  },
  slot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.muted,
  },
  labelActive: {
    color: Colors.primary,
  },
});
