// Mirror of app/profile-setup/page.tsx — post-login onboarding form. Saves
// profile fields to Supabase `user_profiles` keyed on verified mobile number.
import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  Image,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { getSupabase, SecureStore } from '@/supabase';

const languages = [
  { code: 'en' as const, label: 'English' },
  { code: 'te' as const, label: 'తెలుగు (Telugu)' },
  { code: 'hi' as const, label: 'हिन्दी (Hindi)' },
];

const volunteerInterestOptions = [
  'Blood Donation',
  'Annadanam (Food)',
  'Medical Camps',
  'Animal Welfare',
  'Community Events',
  'Education',
  'Environment',
];

const availabilityOptions = ['Weekdays', 'Weekends', 'Flexible', 'Not Available'];

export default function ProfileSetupScreen() {
  const router = useRouter();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const t = {
    bg: dark ? Colors.backgroundDark : Colors.background,
    card: dark ? Colors.cardDark : Colors.card,
    text: dark ? Colors.foregroundDark : Colors.foreground,
    muted: dark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    border: dark ? Colors.borderDark : Colors.border,
  };

  const [mobile, setMobile] = useState<string | null>(null);
  const [role, setRole] = useState<string>('student');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [nameError, setNameError] = useState('');

  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [bio, setBio] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<'en' | 'te' | 'hi'>('en');

  const [education, setEducation] = useState('');
  const [college, setCollege] = useState('');
  const [course, setCourse] = useState('');
  const [skills, setSkills] = useState('');

  const [volunteerInterests, setVolunteerInterests] = useState<string[]>([]);
  const [availability, setAvailability] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const stored = await SecureStore.getItemAsync('manacampus-mobile');
        setMobile(stored);
        if (stored) {
          const supabase = getSupabase();
          const { data } = await supabase
            .from('user_profiles')
            .select('role, full_name, city, state, bio, education, college, course, skills, volunteer_interests, availability, preferred_language')
            .eq('mobile', stored)
            .maybeSingle();
          if (data) {
            setRole(data.role ?? 'student');
            setFullName(data.full_name ?? '');
            setCity(data.city ?? '');
            setStateVal(data.state ?? '');
            setBio(data.bio ?? '');
            setPreferredLanguage((data.preferred_language as 'en' | 'te' | 'hi') ?? 'en');
            setEducation(data.education ?? '');
            setCollege(data.college ?? '');
            setCourse(data.course ?? '');
            setSkills(Array.isArray(data.skills) ? data.skills.join(', ') : data.skills ?? '');
            setVolunteerInterests(Array.isArray(data.volunteer_interests) ? data.volunteer_interests : []);
            setAvailability(data.availability ?? '');
          }
        }
      } catch {
        // signed-out — show minimal form
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const showStudent = role === 'student' || role === 'both';
  const showVolunteer = role === 'volunteer' || role === 'both';
  const roleLabel = role === 'both' ? 'Student & Volunteer' : role === 'volunteer' ? 'Volunteer' : 'Student / Browser';

  const toggleInterest = (interest: string) => {
    setVolunteerInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = async () => {
    if (!fullName.trim()) {
      setNameError('Full name is required');
      return;
    }
    setNameError('');
    setSubmitting(true);
    try {
      if (mobile) {
        const supabase = getSupabase();
        await supabase
          .from('user_profiles')
          .update({
            full_name: fullName.trim(),
            location: `${city}, ${stateVal}`.replace(/^,\s*|,\s*$/g, '').trim(),
            city: city.trim(),
            state: stateVal.trim(),
            bio: bio.trim(),
            preferred_language: preferredLanguage,
            education: showStudent ? education.trim() : null,
            college: showStudent ? college.trim() : null,
            course: showStudent ? course.trim() : null,
            skills: showStudent && skills.trim()
              ? skills.split(',').map((s) => s.trim()).filter(Boolean)
              : null,
            volunteer_interests: showVolunteer ? volunteerInterests : null,
            availability: showVolunteer ? availability : null,
          })
          .eq('mobile', mobile);
      }
      router.replace('/profile');
    } catch {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.fill, { backgroundColor: t.bg }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Logo */}
        <View style={styles.logoRow}>
          <View style={styles.logoBox}>
            <Ionicons name="shield-checkmark" size={22} color="#FFFFFF" />
          </View>
          <View>
            <Text style={[styles.logoTitle, { color: t.text }]}>ManaCampus</Text>
            <Text style={[styles.logoTelugu, { color: 'rgba(13,78,76,0.7)' }]}>లోకసాథి</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border }]}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={26} color={Colors.success} />
          </View>
          <Text style={[styles.cardTitle, { color: t.text }]}>Complete your profile</Text>
          <Text style={[styles.cardDesc, { color: t.muted }]}>
            Your mobile number{' '}
            <Text style={{ color: t.text, fontWeight: '600' }}>+91 {mobile ?? '—'}</Text>{' '}
            is verified. Tell us a bit about yourself to get started.
          </Text>
          <View style={[styles.rolePill, { backgroundColor: 'rgba(13,78,76,0.05)' }]}>
            <Ionicons
              name={role === 'volunteer' ? 'hand-left' : role === 'both' ? 'sparkles' : 'school'}
              size={14}
              color={Colors.primary}
            />
            <Text style={[styles.rolePillText, { color: t.text }]}>Role: {roleLabel}</Text>
          </View>

          {/* Full name */}
          <Text style={[styles.label, { color: t.text }]}>Full Name *</Text>
          <View style={[styles.inputWrap, { borderColor: nameError ? Colors.destructive : t.border }]}>
            <Ionicons name="person" size={15} color={t.muted} />
            <TextInput
              style={[styles.input, { color: t.text }]}
              placeholder="Enter your full name"
              placeholderTextColor={t.muted}
              value={fullName}
              onChangeText={(v) => {
                setFullName(v);
                if (nameError) setNameError('');
              }}
            />
          </View>
          {nameError ? <Text style={styles.nameError}>{nameError}</Text> : null}

          {/* City + State */}
          <View style={styles.twoCol}>
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={[styles.label, { color: t.text }]}>City</Text>
              <View style={[styles.inputWrap, { borderColor: t.border }]}>
                <Ionicons name="location" size={15} color={t.muted} />
                <TextInput style={[styles.input, { color: t.text }]} placeholder="City" placeholderTextColor={t.muted} value={city} onChangeText={setCity} />
              </View>
            </View>
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={[styles.label, { color: t.text }]}>State</Text>
              <View style={[styles.inputWrap, { borderColor: t.border }]}>
                <TextInput style={[styles.input, { color: t.text }]} placeholder="State" placeholderTextColor={t.muted} value={stateVal} onChangeText={setStateVal} />
              </View>
            </View>
          </View>

          {/* Bio */}
          <Text style={[styles.label, { color: t.text }]}>Bio / About</Text>
          <View style={[styles.inputWrap, { borderColor: t.border, alignItems: 'flex-start' }]}>
            <TextInput
              style={[styles.input, styles.bioInput, { color: t.text }]}
              placeholder="Tell us a bit about yourself..."
              placeholderTextColor={t.muted}
              value={bio}
              onChangeText={setBio}
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Language */}
          <Text style={[styles.label, { color: t.text }]}>Preferred Language</Text>
          <View style={styles.chipWrap}>
            {languages.map((l) => {
              const active = preferredLanguage === l.code;
              return (
                <Chip key={l.code} active={active} onPress={() => setPreferredLanguage(l.code)} t={t}>
                  <Ionicons name="language" size={13} color={active ? Colors.primaryForeground : t.muted} />
                  {l.label}
                </Chip>
              );
            })}
          </View>

          {/* Student fields */}
          {showStudent ? (
            <View style={[styles.subCard, { backgroundColor: 'rgba(148,163,184,0.08)', borderColor: t.border }]}>
              <View style={styles.subHead}>
                <Ionicons name="school" size={15} color={Colors.primary} />
                <Text style={[styles.subTitle, { color: t.text }]}>Student Details</Text>
              </View>
              <Text style={[styles.label, { color: t.text }]}>Education Level</Text>
              <TextInput style={[styles.plainInput, { borderColor: t.border, color: t.text }]} placeholder="e.g. B.Tech, Intermediate, 10th" placeholderTextColor={t.muted} value={education} onChangeText={setEducation} />
              <Text style={[styles.label, { color: t.text }]}>College / Institution</Text>
              <TextInput style={[styles.plainInput, { borderColor: t.border, color: t.text }]} placeholder="e.g. Andhra University" placeholderTextColor={t.muted} value={college} onChangeText={setCollege} />
              <Text style={[styles.label, { color: t.text }]}>Course / Field of Study</Text>
              <TextInput style={[styles.plainInput, { borderColor: t.border, color: t.text }]} placeholder="e.g. Computer Science" placeholderTextColor={t.muted} value={course} onChangeText={setCourse} />
              <Text style={[styles.label, { color: t.text }]}>Skills / Interests</Text>
              <TextInput style={[styles.plainInput, { borderColor: t.border, color: t.text }]} placeholder="Comma-separated, e.g. Coding, Sports, Music" placeholderTextColor={t.muted} value={skills} onChangeText={setSkills} />
            </View>
          ) : null}

          {/* Volunteer fields */}
          {showVolunteer ? (
            <View style={[styles.subCard, { backgroundColor: 'rgba(148,163,184,0.08)', borderColor: t.border }]}>
              <View style={styles.subHead}>
                <Ionicons name="hand-left" size={15} color={Colors.secondary} />
                <Text style={[styles.subTitle, { color: t.text }]}>Volunteer Details</Text>
              </View>
              <Text style={[styles.label, { color: t.text }]}>Volunteer Interests</Text>
              <View style={styles.chipWrap}>
                {volunteerInterestOptions.map((i) => (
                  <Chip key={i} active={volunteerInterests.includes(i)} onPress={() => toggleInterest(i)} t={t}>
                    {i}
                  </Chip>
                ))}
              </View>
              <Text style={[styles.label, { color: t.text }]}>Availability</Text>
              <View style={styles.chipWrap}>
                {availabilityOptions.map((o) => (
                  <Chip key={o} active={availability === o} onPress={() => setAvailability(o)} t={t}>
                    <Ionicons name="calendar" size={12} color={availability === o ? Colors.primaryForeground : t.muted} />
                    {o}
                  </Chip>
                ))}
              </View>
            </View>
          ) : null}

          {/* Submit */}
          <Pressable
            style={[styles.submitBtn, submitting && { opacity: 0.7 }]}
            onPress={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.submitText}>Complete &amp; Continue</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

function Chip({
  active,
  onPress,
  children,
  t,
}: {
  active: boolean;
  onPress: () => void;
  children: React.ReactNode;
  t: { border: string; muted: string };
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        { borderColor: active ? Colors.primary : t.border, backgroundColor: active ? 'rgba(13,78,76,0.08)' : 'transparent' },
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  fill: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 16, paddingTop: 40, paddingBottom: 40 },
  logoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 24 },
  logoBox: { width: 40, height: 40, borderRadius: 10, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  logoTitle: { fontSize: 17, fontWeight: '600' },
  logoTelugu: { fontSize: 11, fontWeight: '500' },
  card: { borderRadius: 16, borderWidth: 1, padding: 20, gap: 12 },
  successIcon: { alignSelf: 'flex-start' },
  cardTitle: { fontSize: 20, fontWeight: '700' },
  cardDesc: { fontSize: 13, lineHeight: 19.5 },
  rolePill: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  rolePillText: { fontSize: 12, fontWeight: '600' },
  label: { fontSize: 13, fontWeight: '500', marginTop: 4 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
  },
  input: { flex: 1, paddingVertical: 10, fontSize: 14 },
  bioInput: { height: 72, textAlignVertical: 'top' },
  nameError: { fontSize: 12, color: Colors.destructive },
  twoCol: { flexDirection: 'row', gap: 10 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 8, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  subCard: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 6 },
  subHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  subTitle: { fontSize: 14, fontWeight: '600' },
  plainInput: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 8,
  },
  submitText: { color: Colors.primaryForeground, fontWeight: '700', fontSize: 15 },
});
