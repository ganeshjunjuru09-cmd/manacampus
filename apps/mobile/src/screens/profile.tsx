import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable, ActivityIndicator, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, Link } from 'expo-router';
import { getSupabase, SecureStore } from '@/supabase';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/colors';

interface Profile {
  id?: string;
  full_name?: string | null;
  mobile?: string | null;
  city?: string | null;
  state?: string | null;
  blood_group?: string | null;
  role?: string | null;
}

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileId, setMobileId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stored = await SecureStore.getItemAsync('manacampus-mobile');
        setMobileId(stored);
        if (!stored) {
          setLoading(false);
          return;
        }
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from('user_profiles')
          .select('id, full_name, mobile, city, state, blood_group, role')
          .eq('mobile', stored)
          .maybeSingle();
        if (!error) setProfile(data);
      } catch {
        // show signed-out state
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSignOut = async () => {
    await SecureStore.deleteItemAsync('manacampus-mobile');
    await SecureStore.deleteItemAsync('manacampus-auth');
    router.replace('/login');
  };

  if (loading) {
    return (
      <View style={[styles.centerFill, dark ? styles.bgDark : styles.bgLight, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!mobileId) {
    return (
      <View style={[styles.centerFill, dark ? styles.bgDark : styles.bgLight, { paddingTop: insets.top, paddingHorizontal: 24 }]}>
        <Text style={[styles.signedOutTitle, dark && styles.textDark]}>You are signed out</Text>
        <Text style={[styles.signedOutSubtitle, dark && styles.textMutedDark]}>
          Sign in to see your profile, saved posts and donations.
        </Text>
        <Pressable style={styles.signInBtn} onPress={() => router.replace('/login')}>
          <Text style={styles.signInBtnText}>Sign In</Text>
        </Pressable>
      </View>
    );
  }

  const initials = (profile?.full_name ?? mobileId)
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <View style={[styles.container, dark ? styles.bgDark : styles.bgLight, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials || 'M'}</Text>
        </View>
        <Text style={styles.name}>{profile?.full_name ?? 'ManaCampus Member'}</Text>
        <Text style={styles.sub}>+91 {mobileId}</Text>
      </View>
      <View style={[styles.card, dark ? styles.cardDark : styles.cardLight]}>
        <Row label="City" value={profile?.city ?? '—'} dark={dark} />
        <Row label="State" value={profile?.state ?? '—'} dark={dark} />
        <Row label="Blood group" value={profile?.blood_group ?? '—'} dark={dark} />
        <Row label="Role" value={profile?.role ?? 'member'} dark={dark} />
      </View>
      <Link href="/profile/account-details" asChild>
        <Pressable style={[styles.linkRow, dark ? styles.cardDark : styles.cardLight]}>
          <Ionicons name="person" size={16} color={Colors.primary} />
          <Text style={[styles.linkText, dark && styles.textDark]}>Account Details</Text>
          <Ionicons name="chevron-forward" size={16} color={dark ? Colors.mutedForegroundDark : Colors.mutedForeground} />
        </Pressable>
      </Link>
      <Link href="/settings" asChild>
        <Pressable style={[styles.linkRow, dark ? styles.cardDark : styles.cardLight]}>
          <Ionicons name="settings" size={16} color={Colors.primary} />
          <Text style={[styles.linkText, dark && styles.textDark]}>Settings</Text>
          <Ionicons name="chevron-forward" size={16} color={dark ? Colors.mutedForegroundDark : Colors.mutedForeground} />
        </Pressable>
      </Link>
      <Pressable style={styles.signOutBtn} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </View>
  );
}

function Row({ label, value, dark }: { label: string; value: string; dark: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, dark && styles.textMutedDark]}>{label}</Text>
      <Text style={[styles.rowValue, dark && styles.textDark]}>{value}</Text>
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
  signedOutTitle: { fontSize: 20, fontWeight: '700', color: Colors.foreground },
  signedOutSubtitle: { fontSize: 14, color: Colors.mutedForeground, textAlign: 'center' },
  signInBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 8,
  },
  signInBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  header: { backgroundColor: Colors.primary, padding: 24, alignItems: 'center', gap: 4 },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatarText: { fontSize: 28, fontWeight: '800', color: '#FFFFFF' },
  name: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
  sub: { fontSize: 13, fontWeight: '500', color: 'rgba(255,255,255,0.85)' },
  card: {
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardLight: { backgroundColor: Colors.card },
  cardDark: { backgroundColor: Colors.surfaceDark },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(148,163,184,0.15)',
  },
  rowLabel: { fontSize: 13, fontWeight: '500', color: Colors.mutedForeground },
  rowValue: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  signOutBtn: {
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.destructive,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  linkRow: {
    marginHorizontal: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  linkText: { flex: 1, fontSize: 14, fontWeight: '600', color: Colors.foreground },
  signOutText: { color: Colors.destructive, fontWeight: '700', fontSize: 15 },
});
