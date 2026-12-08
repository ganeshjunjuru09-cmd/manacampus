// Mirrors app/settings/page.tsx from the website — Appearance (theme tiles +
// language chips), Notifications, Privacy, Accessibility, Account, Support &
// legal cards, sign-out confirm dialog. Toggles persist via AsyncStorage.
import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch as RNSwitch,
  Modal,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSupabase, SecureStore } from '@/supabase';

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'hi', label: 'हिन्दी' },
];

const NOTIF_KEY = 'manacampus-settings-notifications';
const PRIVACY_KEY = 'manacampus-settings-privacy';
const ACCESS_KEY = 'manacampus-settings-accessibility';

function usePersistedToggles(key: string, defaults: Record<string, boolean>) {
  const [state, setState] = useState<Record<string, boolean>>(defaults);
  useEffect(() => {
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (raw) setState((s) => ({ ...s, ...(JSON.parse(raw) as Record<string, boolean>) }));
      })
      .catch(() => undefined);
  }, [key]);
  const set = useCallback(
    (name: string, value: boolean) => {
      setState((s) => {
        const next = { ...s, [name]: value };
        AsyncStorage.setItem(key, JSON.stringify(next)).catch(() => undefined);
        return next;
      });
    },
    [key]
  );
  return [state, set] as const;
}

export default function SettingsScreen() {
  const router = useRouter();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const t = {
    bg: dark ? Colors.backgroundDark : '#F4F4F5',
    card: dark ? Colors.cardDark : Colors.card,
    text: dark ? Colors.foregroundDark : Colors.foreground,
    muted: dark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    border: dark ? Colors.borderDark : Colors.border,
  };

  const [themeMode, setThemeMode] = useState<'auto' | 'light' | 'dark'>('auto');
  const [lang, setLang] = useState('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [notif, setNotif] = usePersistedToggles(NOTIF_KEY, {
    important: true,
    student: true,
    blood: true,
  });
  const [privacy, setPrivacy] = usePersistedToggles(PRIVACY_KEY, {
    profile: true,
    personalization: true,
    location: true,
  });
  const [access, setAccess] = usePersistedToggles(ACCESS_KEY, {
    largeText: false,
    reduceMotion: false,
    swipeVibration: true,
  });

  useEffect(() => {
    (async () => {
      try {
        const stored = await SecureStore.getItemAsync('manacampus-mobile');
        setIsLoggedIn(Boolean(stored));
      } catch {
        setIsLoggedIn(false);
      }
    })();
  }, []);

  const confirmLogout = async () => {
    setShowLogoutConfirm(false);
    try {
      await SecureStore.deleteItemAsync('manacampus-mobile');
      await SecureStore.deleteItemAsync('manacampus-auth');
      // Best-effort Supabase sign-out; ignore if no live session.
      getSupabase().auth.signOut().catch(() => undefined);
    } catch {
      // ignore
    }
    router.replace('/login');
  };

  return (
    <View style={[styles.container, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headRow}>
          <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={t.text} />
          </Pressable>
          <Text style={[styles.headTitle, { color: t.text }]}>Settings</Text>
        </View>

        {/* Appearance */}
        <Card icon="color-palette" tint={Colors.primary} title="Appearance" t={t}>
          <View style={styles.themeRow}>
            {(
              [
                { id: 'auto', label: 'Auto', icon: 'desktop' as const },
                { id: 'light', label: 'Light', icon: 'sunny' as const },
                { id: 'dark', label: 'Dark', icon: 'moon' as const },
              ] as const
            ).map((m) => {
              const active = themeMode === m.id;
              return (
                <Pressable
                  key={m.id}
                  onPress={() => setThemeMode(m.id)}
                  style={[styles.themeTile, { borderColor: active ? Colors.primary : t.border, backgroundColor: active ? 'rgba(13,78,76,0.06)' : t.card }]}
                >
                  <Ionicons name={m.icon} size={16} color={active ? Colors.primary : t.muted} />
                  <Text style={[styles.themeTileText, { color: active ? Colors.primary : t.muted }]}>{m.label}</Text>
                </Pressable>
              );
            })}
          </View>
          <View style={[styles.langRow, { borderTopColor: t.border }]}>
            <Text style={[styles.langLabel, { color: t.muted }]}>App language</Text>
            <View style={styles.langChips}>
              {LANGS.map((l) => {
                const active = lang === l.code;
                return (
                  <Pressable
                    key={l.code}
                    onPress={() => setLang(l.code)}
                    style={[styles.chip, { borderColor: active ? Colors.primary : t.border, backgroundColor: active ? Colors.primary : 'transparent' }]}
                  >
                    <Text style={[styles.chipText, { color: active ? Colors.primaryForeground : t.text }]}>{l.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </Card>

        {/* Notifications */}
        <Card icon="notifications" tint="#D97706" title="Notifications" t={t}>
          <ToggleRow label="Important updates" desc="Critical alerts and announcements" checked={notif.important} onChange={(v) => setNotif('important', v)} t={t} />
          <ToggleRow label="Student updates" desc="Exams, results, scholarships" checked={notif.student} onChange={(v) => setNotif('student', v)} t={t} />
          <ToggleRow last label="Blood donation" desc="Urgent requests near you" checked={notif.blood} onChange={(v) => setNotif('blood', v)} t={t} />
        </Card>

        {/* Privacy */}
        <Card icon="shield-checkmark" tint="#059669" title="Privacy & data" t={t}>
          <ToggleRow label="Public profile" desc="Others can see your profile" checked={privacy.profile} onChange={(v) => setPrivacy('profile', v)} t={t} />
          <ToggleRow label="Personalization" desc="Tailored recommendations" checked={privacy.personalization} onChange={(v) => setPrivacy('personalization', v)} t={t} />
          <ToggleRow label="Location sharing" desc="Used for nearby resources" checked={privacy.location} onChange={(v) => setPrivacy('location', v)} t={t} />
          <LinkRow icon="location" label="Location permissions" t={t} last={false} />
          <LinkRow icon="document-text" label="Privacy policy" href="/privacy" t={t} last />
        </Card>

        {/* Accessibility */}
        <Card icon="accessibility" tint="#0284C7" title="Accessibility" t={t}>
          <ToggleRow label="Large text" desc="Increase text size" checked={access.largeText} onChange={(v) => setAccess('largeText', v)} t={t} />
          <ToggleRow label="Reduce motion" desc="Minimize animations" checked={access.reduceMotion} onChange={(v) => setAccess('reduceMotion', v)} t={t} />
          <ToggleRow last icon="radio-button-on" label="Swipe vibration" desc="Vibrate on feed swipe" checked={access.swipeVibration} onChange={(v) => setAccess('swipeVibration', v)} t={t} />
        </Card>

        {/* Account */}
        <Card icon="person" tint="#7C3AED" title="Account" t={t}>
          <LinkRow icon="ribbon" label="Account status" value={isLoggedIn ? 'Active' : 'Guest'} t={t} last={false} />
          <LinkRow icon="person" label="Account & security" href="/profile" t={t} last />
        </Card>

        {/* Support & legal */}
        <Card icon="help-buoy" tint="#E11D48" title="Support & legal" t={t}>
          <LinkRow icon="help-buoy" label="Help & support" href="/help" t={t} last={false} />
          <LinkRow icon="call" label="Contact support" href="/contact" t={t} last={false} />
          <LinkRow icon="document-text" label="Terms of service" href="/terms" t={t} last={false} />
          <LinkRow icon="document-text" label="Privacy policy" href="/privacy" t={t} last />
        </Card>

        {/* Legal */}
        <Card icon="document-text" tint="#64748B" title="Legal" t={t}>
          <LinkRow icon="document-text" label="Privacy policy" href="/privacy" t={t} last={false} />
          <LinkRow icon="document-text" label="Terms of service" href="/terms" t={t} last={false} />
          <LinkRow icon="document-text" label="Community guidelines" href="/community-guidelines" t={t} last />
        </Card>

        {isLoggedIn ? (
          <Pressable style={[styles.signOutBtn, { borderColor: 'rgba(220,38,38,0.3)', backgroundColor: 'rgba(220,38,38,0.05)' }]} onPress={() => setShowLogoutConfirm(true)}>
            <Ionicons name="log-out" size={16} color={Colors.destructive} />
            <Text style={styles.signOutText}>Sign out</Text>
          </Pressable>
        ) : null}

        <Text style={[styles.footer, { color: t.muted }]}>ManaCampus v1.0</Text>
      </ScrollView>

      {/* Sign-out confirm */}
      <Modal transparent visible={showLogoutConfirm} onRequestClose={() => setShowLogoutConfirm(false)} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: t.card }]}>
            <Text style={[styles.modalTitle, { color: t.text }]}>Sign out?</Text>
            <Text style={[styles.modalBody, { color: t.muted }]}>You will need to sign in again to access your account.</Text>
            <View style={styles.modalRow}>
              <Pressable style={[styles.modalBtn, { borderWidth: 1, borderColor: t.border }]} onPress={() => setShowLogoutConfirm(false)}>
                <Text style={[styles.modalBtnText, { color: t.text }]}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.modalBtn, { backgroundColor: Colors.destructive }]} onPress={confirmLogout}>
                <Text style={[styles.modalBtnText, { color: Colors.destructiveForeground }]}>Sign out</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Card({
  icon,
  tint,
  title,
  children,
  t,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  title: string;
  children: React.ReactNode;
  t: { card: string; border: string; text: string };
}) {
  return (
    <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border }]}>
      <View style={[styles.cardHead, { borderBottomColor: t.border }]}>
        <View style={[styles.cardIcon, { backgroundColor: `${tint}1A` }]}>
          <Ionicons name={icon} size={14} color={tint} />
        </View>
        <Text style={[styles.cardTitle, { color: t.text }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function ToggleRow({
  label,
  desc,
  checked,
  onChange,
  icon,
  t,
  last,
}: {
  label: string;
  desc?: string;
  checked?: boolean;
  onChange?: (v: boolean) => void;
  icon?: keyof typeof Ionicons.glyphMap;
  t: { text: string; muted: string; border: string };
  last?: boolean;
}) {
  return (
    <View style={[styles.row, !last && { borderBottomWidth: 1, borderBottomColor: t.border }]}>
      {icon ? (
        <View style={[styles.rowIcon, { backgroundColor: t.muted + '33' }]}>
          <Ionicons name={icon} size={15} color={t.muted} />
        </View>
      ) : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[styles.rowLabel, { color: t.text }]}>{label}</Text>
        {desc ? <Text style={[styles.rowDesc, { color: t.muted }]}>{desc}</Text> : null}
      </View>
      {onChange ? <RNSwitch value={checked} onValueChange={onChange} trackColor={{ true: Colors.primary, false: t.border }} /> : null}
    </View>
  );
}

function LinkRow({
  icon,
  label,
  href,
  value,
  t,
  last,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  href?: string;
  value?: string;
  t: { text: string; muted: string; border: string };
  last?: boolean;
}) {
  const inner = (
    <View style={[styles.row, !last && { borderBottomWidth: 1, borderBottomColor: t.border }]}>
      <View style={[styles.rowIcon, { backgroundColor: t.muted + '33' }]}>
        <Ionicons name={icon} size={15} color={t.muted} />
      </View>
      <Text style={[styles.rowLabel, { color: t.text, flex: 1 }]}>{label}</Text>
      {value ? <Text style={{ fontSize: 12, color: t.muted }}>{value}</Text> : null}
      {href ? <Ionicons name="chevron-forward" size={15} color={t.muted} /> : null}
    </View>
  );
  if (href) {
    return (
      <Link href={href as never} asChild>
        <Pressable>{inner}</Pressable>
      </Link>
    );
  }
  return inner;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40, gap: 20 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  headTitle: { fontSize: 20, fontWeight: '700' },
  card: { borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  cardIcon: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '700' },
  themeRow: { flexDirection: 'row', gap: 8, padding: 16 },
  themeTile: { flex: 1, flexDirection: 'column', alignItems: 'center', gap: 6, borderWidth: 1, borderRadius: 12, paddingVertical: 12 },
  themeTileText: { fontSize: 12, fontWeight: '600' },
  langRow: { borderTopWidth: 1, paddingHorizontal: 16, paddingVertical: 12 },
  langLabel: { fontSize: 12, fontWeight: '500', marginBottom: 8 },
  langChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderRadius: 999, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 6 },
  chipText: { fontSize: 12, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
  rowIcon: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { fontSize: 14, fontWeight: '500' },
  rowDesc: { fontSize: 12, marginTop: 1 },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
  },
  signOutText: { color: Colors.destructive, fontWeight: '600', fontSize: 14 },
  footer: { textAlign: 'center', fontSize: 12, paddingBottom: 8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 16 },
  modalCard: { width: '100%', maxWidth: 380, borderRadius: 16, padding: 24 },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  modalBody: { fontSize: 13, lineHeight: 19.5, marginTop: 8 },
  modalRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  modalBtn: { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  modalBtnText: { fontSize: 14, fontWeight: '600' },
});
