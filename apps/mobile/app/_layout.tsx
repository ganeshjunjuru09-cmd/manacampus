import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#0879E8' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="feeds" options={{ title: 'Feeds' }} />
      <Stack.Screen name="login" options={{ title: 'Sign In' }} />
    </Stack>
  );
}
