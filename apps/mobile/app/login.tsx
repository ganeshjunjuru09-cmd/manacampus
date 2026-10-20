import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { getSupabase, SecureStore } from '@/supabase';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [demoOtp, setDemoOtp] = useState<string | null>(null);

  const supabase = getSupabase();

  const handleSendOtp = useCallback(async () => {
    if (mobile.replace(/\D/g, '').length !== 10) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setLoading(true);
    try {
      // Fetch the demo OTP code from the database
      const { data } = await supabase
        .from('otps')
        .select('code')
        .eq('identifier', mobile)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (data?.code) setDemoOtp(data.code);
      setStep('otp');
    } catch {
      setError('Could not verify. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [mobile, supabase]);

  const handleVerifyOtp = useCallback(async () => {
    if (!/^\d{6}$/.test(otp)) {
      setError('Enter the 6-digit code');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const { data, error: verifyError } = await supabase
        .from('otps')
        .select('id, code, expires_at')
        .eq('identifier', mobile)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (verifyError || !data) {
        setError('No OTP found for this number');
        setLoading(false);
        return;
      }
      if (data.code !== otp) {
        setError('Invalid code');
        setLoading(false);
        return;
      }
      if (new Date(data.expires_at) < new Date()) {
        setError('Code expired');
        setLoading(false);
        return;
      }

      // Store session securely
      await SecureStore.setItemAsync('manacampus-mobile', mobile);
      await SecureStore.setItemAsync('manacampus-auth', 'verified');

      // Navigate to feeds
      router.replace('/feeds');
    } catch {
      setError('Verification failed');
    } finally {
      setLoading(false);
    }
  }, [mobile, otp, supabase, router]);

  const handleGoogleSignIn = useCallback(async () => {
    setLoading(true);
    try {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: 'manacampus://feeds',
        },
      });
    } catch {
      setError('Google sign-in failed');
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.topPanel}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoEmoji}>L</Text>
        </View>
        <Text style={styles.appName}>ManaCampus</Text>
        <Text style={styles.tagline}>Learn, Grow, Belong</Text>
      </View>

      <View style={styles.sheet}>
        {step === 'mobile' && (
          <>
            <Text style={styles.label}>Mobile Number</Text>
            <View style={styles.inputRow}>
              <Text style={styles.prefix}>+91</Text>
              <TextInput
                style={styles.input}
                placeholder="98765 43210"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                maxLength={10}
                value={mobile}
                onChangeText={(v) => setMobile(v.replace(/\D/g, '').slice(0, 10))}
              />
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <Pressable
              style={styles.primaryBtn}
              onPress={handleSendOtp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.primaryBtnText}>Continue</Text>
              )}
            </Pressable>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <Pressable style={styles.googleBtn} onPress={handleGoogleSignIn} disabled={loading}>
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.googleBtnText}>Continue with Google</Text>
            </Pressable>
          </>
        )}

        {step === 'otp' && (
          <>
            <Text style={styles.label}>Enter OTP</Text>
            <Text style={styles.otpSubtitle}>Sent to +91 {mobile}</Text>
            <TextInput
              style={styles.otpInput}
              placeholder="------"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              maxLength={6}
              value={otp}
              onChangeText={(v) => setOtp(v.replace(/\D/g, '').slice(0, 6))}
            />
            {demoOtp && (
              <View style={styles.demoOtpBanner}>
                <Text style={styles.demoOtpText}>Your OTP: {demoOtp}</Text>
              </View>
            )}
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <Pressable
              style={styles.primaryBtn}
              onPress={handleVerifyOtp}
              disabled={loading || otp.length !== 6}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.primaryBtnText}>Verify &amp; Continue</Text>
              )}
            </Pressable>
            <Pressable onPress={() => { setStep('mobile'); setOtp(''); setError(''); setDemoOtp(null); }}>
              <Text style={styles.linkText}>Change number</Text>
            </Pressable>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  topPanel: {
    height: '38%',
    backgroundColor: '#0879E8',
    justifyContent: 'flex-end',
    paddingHorizontal: 28,
    paddingBottom: 28,
  },
  logoBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  logoEmoji: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  sheet: {
    flex: 1,
    padding: 28,
    marginTop: -20,
    backgroundColor: '#F5F8FC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0B2F6B',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    overflow: 'hidden',
  },
  prefix: {
    paddingHorizontal: 14,
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 14,
    fontSize: 14,
    fontWeight: '500',
    color: '#0B2F6B',
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#DC2626',
    marginTop: 8,
  },
  primaryBtn: {
    backgroundColor: '#0879E8',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },
  googleIcon: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4285F4',
  },
  googleBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0B2F6B',
  },
  otpSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
    marginBottom: 12,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 8,
    textAlign: 'center',
    color: '#0B2F6B',
  },
  demoOtpBanner: {
    backgroundColor: '#D1FAE5',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginTop: 12,
    alignSelf: 'center',
  },
  demoOtpText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#065F46',
  },
  linkText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0879E8',
    textAlign: 'center',
    marginTop: 14,
  },
});
