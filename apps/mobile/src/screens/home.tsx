import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>ManaCampus</Text>
        <Text style={styles.subtitle}>Learn, Grow, Belong</Text>
      </View>
      <View style={styles.body}>
        <Link href="/feeds" asChild>
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>Feeds</Text>
            <Text style={styles.cardDesc}>Browse community updates, scholarships, and opportunities</Text>
          </Pressable>
        </Link>
        <Link href="/login" asChild>
          <Pressable style={styles.cardOutline}>
            <Text style={styles.cardTitleOutline}>Login</Text>
            <Text style={styles.cardDescOutline}>Sign in with mobile OTP or Google</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    backgroundColor: '#0879E8',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  body: {
    flex: 1,
    padding: 20,
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    shadowColor: '#0B2F6B',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0B2F6B',
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    fontWeight: '400',
    color: '#64748B',
    lineHeight: 20,
  },
  cardOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 18,
    padding: 22,
  },
  cardTitleOutline: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0879E8',
    marginBottom: 6,
  },
  cardDescOutline: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94A3B8',
    lineHeight: 20,
  },
});
