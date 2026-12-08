// Mirror of app/profile/account-details/page.tsx — account info rows, profile
// completion meter, and inline edit form saving to Supabase user_profiles.
import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  Modal,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { getSupabase, SecureStore } from '@/supabase';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Profile {
  full_name?: string | null;
  username?: string | null;
  mobile?: string | null;
  email?: string | null;
  city?: string | null;
  state?: string | null;
  bio?: string | null;
  preferred_language?: string | null;
  education?: string | null;
  college?: string | null;
  course?: string | null;
  skills?: string[] | string | null;
  volunteer_interests?: string[] | null;
  availability?: string | null;
}

const languages = [
  { code: 'en' as const, label: 'English', native: 'English' },
  { code: 'te' as const, label: 'తెలుగు', native: 'Telugu' },
  { code: 'hi' as const, label: 'हिन्दी', native: 'Hindi' },
];

export default function AccountDetailsScreen() {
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

  const [profile, setProfile] = useState<Profile | null>(null);
  const [mobile, setMobile] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [langPickerOpen, setLangPickerOpen] = useState(false);

  const [editName, setEditName] = useState('');
  const [editUsername, setEditUsername] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editLanguage, setEditLanguage] = useState<'en' | 'te' | 'hi'>('en');

  useEffect(() => {
    (async () => {
      try {
        const stored = await SecureStore.getItemAsync('manacampus-mobile');
        setMobile(stored);
        if (!stored) return;
        const supabase = getSupabase();
        const { data } = await supabase
          .from('user_profiles')
          .select('full_name, username, mobile, email, city, state, bio, preferred_language')
          .eq('mobile', stored)
          .maybeSingle();
        if (data) {
          setProfile(data);
          setEditName(data.full_name ?? '');
          setEditUsername(data.username ?? '');
          setEditCity(data.city ?? '');
          setEditBio(data.bio ?? '');
          setEditLanguage((data.preferred_language as 'en' | 'te' | 'hi') ?? 'en');
          setEditLocation([data.city, data.state].filter(Boolean).join(', '));
        }
      } catch {
        // signed-out state handled below
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const userId = profile?.username ?? mobile ?? 'N/A';
  const initials = (profile?.full_name ?? mobile ?? 'M')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
  const maskedMobile = mobile ? `+91 ******${mobile.slice(-4)}` : 'Not set';
  const fullMobile = mobile ? `+91 ${mobile}` : 'Not set';

  const usernameAvailable =
    editUsername.length === 0 || /^[a-zA-Z0-9_]{3,20}$/.test(editUsername);

  const profileCompletion = (() => {
    let filled = 0;
    const total = 8;
    if (profile?.full_name) filled++;
    if (profile?.username) filled++;
    if (profile?.email) filled++;
    if (profile?.city || profile?.state) filled++;
    if (profile?.bio) filled++;
    if (profile?.preferred_language) filled++;
    if (editName) filled++;
    if (mobile) filled++;
    return Math.min(100, Math.round((filled / total) * 100));
  })();

  const startEdit = () => {
    setEditName(profile?.full_name ?? '');
    setEditUsername(profile?.username ?? '');
    setEditCity(profile?.city ?? '');
    setEditBio(profile?.bio ?? '');
    setEditLanguage((profile?.preferred_language as 'en' | 'te' | 'hi') ?? 'en');
    setEditing(true);
  };

  const save = async () => {
    if (!usernameAvailable && editUsername.length > 0) return;
    setSaving(true);
    try {
      if (mobile) {
        const supabase = getSupabase();
        await supabase
          .from('user_profiles')
          .update({
            full_name: editName.trim(),
            username: editUsername.trim() || null,
            city: editCity.trim(),
            bio: editBio.trim(),
            preferred_language: editLanguage,
          })
          .eq('mobile', mobile);
      }
      setProfile((p) =>
        p
          ? { ...p, full_name: editName, username: editUsername || null, city: editCity, bio: editBio, preferred_language: editLanguage }
          : p
      );
      setEditing(false);
    } catch {
      // keep editing open on failure
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.fill, { backgroundColor: t.bg, paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!mobile) {
    return (
      <View style={[styles.fill, { backgroundColor: t.bg, paddingTop: insets.top, paddingHorizontal: 24, gap: 12 }]}>
        <Ionicons name="person" size={40} color={t.muted} />
        <Text style={{ color: t.muted, fontSize: 14, textAlign: 'center' }}>
          Please sign in to view your account details.
        </Text>
        <Link href="/profile" asChild>
          <Pressable style={styles.outlineBtn}>
            <Text style={[styles.outlineBtnText, { color: t.text }]}>Back to Profile</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: t.bg, paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.head, { backgroundColor: t.card, borderBottomColor: t.border }]}>
        <Link href="/profile" asChild>
          <Pressable style={[styles.headBack, { borderColor: t.border }]}>
            <Ionicons name="chevron-back" size={18} color={t.muted} />
          </Pressable>
        </Link>
        <Text style={[styles.headTitle, { color: t.text }]}>Account Details</Text>
        {!editing ? (
          <Pressable onPress={startEdit} style={[styles.headBtn, { borderColor: Colors.primary }]}>
            <Ionicons name="pencil" size={13} color={Colors.primary} />
            <Text style={{ fontSize: 12, fontWeight: '600', color: Colors.primary }}>Edit</Text>
          </Pressable>
        ) : (
          <View style={styles.headBtns}>
            <Pressable onPress={() => setEditing(false)} style={[styles.headBtn, { borderColor: t.border }]}>
              <Ionicons name="close" size={13} color={t.text} />
              <Text style={{ fontSize: 12, fontWeight: '600', color: t.text }}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={save}
              disabled={saving || (!usernameAvailable && editUsername.length > 0)}
              style={[styles.headBtn, { backgroundColor: Colors.primary, borderColor: Colors.primary, opacity: saving ? 0.6 : 1 }]}
            >
              {saving ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="save" size={13} color="#FFFFFF" />
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#FFFFFF' }}>Save</Text>
                </>
              )}
            </Pressable>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Profile header card */}
        <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials || 'M'}</Text>
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={[styles.nameText, { color: t.text }]} numberOfLines={1}>
              {profile?.full_name ?? 'ManaCampus Member'}
            </Text>
            {profile?.username ? (
              <Text style={{ fontSize: 13, color: t.muted }}>@{profile.username}</Text>
            ) : null}
          </View>
        </View>

        {/* Account info */}
        <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border }]}>
          <View style={styles.cardHead}>
            <Ionicons name="person" size={15} color={Colors.primary} />
            <Text style={[styles.cardHeadTitle, { color: t.text }]}>Account Information</Text>
          </View>

          <InfoRow icon="at" label="Username" value={profile?.username ? `@${profile.username}` : 'Not set'} t={t} />
          <InfoRow
            icon="call"
            label="Mobile"
            value={mobileVisible ? fullMobile : maskedMobile}
            t={t}
            action={
              <Pressable onPress={() => setMobileVisible((v) => !v)} style={styles.rowAction}>
                <Ionicons name={mobileVisible ? 'eye-off' : 'eye'} size={13} color={Colors.primary} />
                <Text style={{ fontSize: 11, color: Colors.primary }}>{mobileVisible ? 'Hide' : 'Show'}</Text>
              </Pressable>
            }
          />
          <InfoRow
            icon="information-circle"
            label="Email"
            value={profile?.email || 'Add Email'}
            t={t}
            trailing={
              profile?.email ? (
                <Ionicons name="shield-checkmark" size={15} color={Colors.success} />
              ) : (
                <Ionicons name="shield" size={15} color={Colors.warning} />
              )
            }
          />
          <InfoRow
            icon="keypad"
            label="User ID"
            value={userId}
            t={t}
            action={
              <Pressable
                onPress={() => setCopied(true)}
                style={styles.rowAction}
              >
                <Ionicons name={copied ? 'checkmark' : 'copy'} size={13} color={copied ? Colors.success : Colors.primary} />
                <Text style={{ fontSize: 11, color: copied ? Colors.success : Colors.primary }}>
                  {copied ? 'Copied' : 'Copy'}
                </Text>
              </Pressable>
            }
          />
          <InfoRow
            icon="shield-checkmark"
            label="Verification"
            value="Mobile Verified"
            t={t}
            last
            trailing={
              <View style={styles.verifiedBadge}>
                <Ionicons name="shield-checkmark" size={10} color={Colors.success} />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            }
          />
          <InfoRow
            icon="language"
            label="Language"
            value={languages.find((l) => l.code === editLanguage)?.label ?? 'English'}
            t={t}
            last
            action={
              <Pressable onPress={() => setLangPickerOpen(true)} style={styles.changeBtn}>
                <Text style={{ fontSize: 11, fontWeight: '600', color: Colors.primary }}>Change</Text>
              </Pressable>
            }
          />
        </View>

        {/* Profile completion */}
        <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border }]}>
          <View style={styles.cardHead}>
            <Ionicons name="checkmark-circle" size={15} color={Colors.primary} />
            <Text style={[styles.cardHeadTitle, { color: t.text }]}>Profile Completion</Text>
          </View>
          <View style={styles.completionRow}>
            <Text style={{ fontSize: 12, color: t.muted }}>Your profile is {profileCompletion}% complete</Text>
            <Text style={{ fontSize: 13, fontWeight: '700', color: t.text }}>{profileCompletion}%</Text>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: t.border }]}>
            <View style={[styles.progressFill, { backgroundColor: Colors.primary, width: `${profileCompletion}%` }]} />
          </View>
          {profileCompletion < 100 ? (
            <Pressable onPress={startEdit} style={[styles.outlineBtn, { borderColor: t.border, alignSelf: 'stretch', marginTop: 10 }]}>
              <Ionicons name="pencil" size={13} color={t.text} />
              <Text style={[styles.outlineBtnText, { color: t.text }]}>Complete Profile</Text>
            </Pressable>
          ) : null}
        </View>

        {/* Edit form */}
        {editing ? (
          <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border, gap: 12 }]}>
            <View style={styles.cardHead}>
              <Ionicons name="pencil" size={15} color={Colors.primary} />
              <Text style={[styles.cardHeadTitle, { color: t.text }]}>Edit Profile</Text>
            </View>
            <Text style={[styles.label, { color: t.text }]}>Full Name</Text>
            <TextInput style={[styles.input, { borderColor: t.border, color: t.text }]} value={editName} onChangeText={setEditName} />
            <Text style={[styles.label, { color: t.text }]}>Username</Text>
            <TextInput
              style={[styles.input, { borderColor: t.border, color: t.text }]}
              value={editUsername}
              onChangeText={setEditUsername}
              placeholder="ganesh123"
              placeholderTextColor={t.muted}
              autoCapitalize="none"
            />
            {editUsername.length > 0 && !usernameAvailable ? (
              <Text style={{ fontSize: 12, color: Colors.destructive }}>Use 3-20 letters, numbers, or underscores</Text>
            ) : null}
            {editUsername.length > 0 && usernameAvailable ? (
              <Text style={{ fontSize: 12, color: Colors.success }}>Username looks good</Text>
            ) : null}
            <Text style={[styles.label, { color: t.text }]}>City</Text>
            <TextInput style={[styles.input, { borderColor: t.border, color: t.text }]} value={editCity} onChangeText={setEditCity} />
            <Text style={[styles.label, { color: t.text }]}>Bio / About</Text>
            <TextInput
              style={[styles.input, { borderColor: t.border, color: t.text, height: 72, textAlignVertical: 'top', paddingTop: 10 }]}
              value={editBio}
              onChangeText={setEditBio}
              multiline
            />
          </View>
        ) : null}
      </ScrollView>

      {/* Language picker modal */}
      <Modal transparent visible={langPickerOpen} onRequestClose={() => setLangPickerOpen(false)} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: t.card }]}>
            <Text style={[styles.modalTitle, { color: t.text }]}>Change Language</Text>
            <Text style={[styles.modalBody, { color: t.muted }]}>Select your preferred language.</Text>
            <View style={{ gap: 8, marginTop: 14 }}>
              {languages.map((l) => {
                const active = editLanguage === l.code;
                return (
                  <Pressable
                    key={l.code}
                    onPress={() => {
                      setEditLanguage(l.code);
                      setLangPickerOpen(false);
                    }}
                    style={[styles.langRow, { borderColor: active ? Colors.primary : t.border, backgroundColor: active ? 'rgba(13,78,76,0.05)' : 'transparent' }]}
                  >
                    <Ionicons name="language" size={18} color={t.muted} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 15, fontWeight: '600', color: t.text }}>{l.label}</Text>
                      <Text style={{ fontSize: 12, color: t.muted }}>{l.native}</Text>
                    </View>
                    {active ? <Ionicons name="checkmark-circle" size={18} color={Colors.primary} /> : null}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
  t,
  trailing,
  action,
  last,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  t: { border: string; text: string; muted: string };
  trailing?: React.ReactNode;
  action?: React.ReactNode;
  last?: boolean;
}) {
  return (
    <View style={[styles.infoRow, !last && { borderBottomWidth: 1, borderBottomColor: t.border }]}>
      <Ionicons name={icon} size={15} color={t.muted} />
      <Text style={[styles.infoLabel, { color: t.muted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: t.text }]} numberOfLines={1}>
        {value}
      </Text>
      {action}
      {trailing}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  fill: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headBack: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  headTitle: { fontSize: 17, fontWeight: '600', flex: 1 },
  headBtns: { flexDirection: 'row', gap: 8 },
  headBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  scroll: { padding: 16, paddingBottom: 40, gap: 14 },
  card: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 10 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardHeadTitle: { fontSize: 14, fontWeight: '600' },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: 'rgba(13,78,76,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 15, fontWeight: '700', color: Colors.primary },
  nameText: { fontSize: 16, fontWeight: '600' },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10 },
  infoLabel: { width: 84, fontSize: 12 },
  infoValue: { flex: 1, fontSize: 13, fontWeight: '500' },
  rowAction: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 6 },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(5,150,105,0.3)',
    backgroundColor: 'rgba(5,150,105,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  verifiedText: { fontSize: 10, fontWeight: '600', color: Colors.success },
  changeBtn: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(13,78,76,0.3)',
    backgroundColor: 'rgba(13,78,76,0.05)',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  completionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4 },
  label: { fontSize: 13, fontWeight: '500' },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 9,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
  },
  outlineBtnText: { fontSize: 13, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 16 },
  modalCard: { width: '100%', maxWidth: 380, borderRadius: 16, padding: 20 },
  modalTitle: { fontSize: 17, fontWeight: '700' },
  modalBody: { fontSize: 13, marginTop: 6 },
  langRow: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, borderWidth: 1, padding: 14 },
});
