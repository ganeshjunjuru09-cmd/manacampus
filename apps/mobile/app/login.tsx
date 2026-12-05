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
import Constants from 'expo-constants';
import { getSupabase, SecureStore } from '@/supabase';
import { Colors } from '@/colors';

const API_BASE_URL =
  Constants.expoConfig?.extra?.apiBaseUrl ?? 'https://manacampus.org';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const supabase = getSupabase();

  const handleSendOtp = useCallback(async () => {
    if (mobile.replace(/\D/g, '').length !== 10) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setLoading(true);
    try {
      // Same OTP flow as the website: send-otp creates the code,
      // verify-otp validates it. No parallel auth system.
      const res = await fetch(`${API_BASE_URL}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: mobile }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error ?? 'Could not send code. Please try again.');
        return;
      }
      setStep('otp');
    } catch {
      setError('Could not reach the server. Check your connection.');
    } finally {
      setLoading(false);
    }
  }, [mobile]);

  const handleVerifyOtp = useCallback(async () => {
    if (!/^\d{6}$/.test(otp)) {
      setError('Enter the 6-digit code');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: mobile, code: otp }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error ?? 'Verification failed');
        return;
      }

      // Store identity + sign-in state securely on the device.
      await SecureStore.setItemAsync('manacampus-mobile', mobile);
      await SecureStore.setItemAsync('manacampus-auth', 'verified');

      router.replace('/');
    } catch {
      setError('Verification failed');
    } finally {
      setLoading(false);
    }
  }, [mobile, otp, router]);

  const handleGoogleSignIn = useCallback(async () => {
    setLoading(true);
    try {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: 'manacampus://',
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
          <Text style={styles.logoEmoji}>M</Text>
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
            <Pressable onPress={() => { setStep('mobile'); setOtp(''); setError(''); }}>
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
    backgroundColor: Colors.background,
  },
  topPanel: {
    height: '38%',
    backgroundColor: Colors.primary,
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
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.mutedForeground,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    overflow: 'hidden',
  },
  prefix: {
    paddingHorizontal: 14,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.muted,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 14,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.foreground,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.destructive,
    marginTop: 8,
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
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
    backgroundColor: Colors.border,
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
    borderColor: Colors.border,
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
    color: Colors.foreground,
  },
  otpSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.mutedForeground,
    marginBottom: 12,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 8,
    textAlign: 'center',
    color: Colors.foreground,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 14,
  },
});
