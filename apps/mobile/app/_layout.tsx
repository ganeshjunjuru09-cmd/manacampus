
import { Stack } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { BottomNav } from '@/bottom-nav';
import { Colors } from '@/colors';

const SCREENS = [
  'index',
  'feeds',
  'blood',
  'profile',
  'login',
  'search',
  'saved',
  'students',
  'services',
  'community',
  'help',
  'health',
  'legal',
  'government',
  'opportunities',
  'discover',
  'student/jobs',
  'student/internships',
  'student/scholarships',
  'student/admissions',
  'student/exam-results',
  'student/exams-cets',
  'student/certificate-courses',
  'student/books',
  'student/institutions',
  'student/government-schemes',
  'student/counselling',
  'student/institutes',
  'student/online-courses',
  'student/jobs-internships',
  'student/scholarships-perks',
  'student/cets-admissions',
  'about',
  'verification',
  'community-guidelines',
  'terms',
  'privacy',
  'resources',
  'events',
  'organizations',
  'live',
  'contact',
  'settings',
  'updates',
  'create',
  'profile/account-details',
  'profile-setup',
  'volunteer/opportunities',
  'volunteer/donation-drives',
  'services/medical-camps',
  'services/animal-welfare',
  'services/blood-donation',
  'services/annadanam',
  'community/drives',
  'community/events',
  'help/emergency-resources',
];

function AppLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <Stack screenOptions={{ headerShown: false }}>
        {SCREENS.map((name) => (
          <Stack.Screen key={name} name={name} />
        ))}
      </Stack>
      <BottomNav />
      <View style={{ height: insets.bottom }} />
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppLayout />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
