import { Colors } from '@/colors';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TICKER_ITEMS } from '@/home-data';

const DISMISS_KEY = 'lokasathi-updates-bar-dismissed';

// Mirrors website LatestUpdatesBar: rotating ticker (4s), dismissible,
// Megaphone in a primary-tinted circle, slide-in animation per item.
export function UpdatesBar() {
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(DISMISS_KEY);
        if (stored === '1') setDismissed(true);
      } catch {
        // ignore
      }
      setDismissed((d) => d ?? false);
    })();
  }, []);

  useEffect(() => {
    if (dismissed) return;
    const timer = setInterval(() => {
      setCurrent((v) => (v + 1) % TICKER_ITEMS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [dismissed]);

  if (dismissed === null || dismissed) return null;

  const item = TICKER_ITEMS[current];

  return (
    <View style={styles.bar}>
      <View style={styles.iconWrap}>
        <Ionicons name="megaphone" size={12} color={Colors.primary} />
      </View>
      <Link href={item.href} asChild style={styles.link}>
        <Pressable>
          <Text key={item.id} style={styles.text} numberOfLines={1}>
            {item.label}
          </Text>
        </Pressable>
      </Link>
      <Pressable
        style={styles.close}
        hitSlop={8}
        onPress={() => {
          setDismissed(true);
          AsyncStorage.setItem(DISMISS_KEY, '1').catch(() => {});
        }}
      >
        <Ionicons name="close" size={14} color={Colors.mutedForeground} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 7,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(13,78,76,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.4)',
    borderRadius: 10,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(13,78,76,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: { flex: 1, minWidth: 0 },
  text: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.foreground,
  },
  close: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
