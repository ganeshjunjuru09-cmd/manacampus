import { useLocalSearchParams, usePathname } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { ItemDetail } from '@/components/item-detail';
import { DETAILS } from '@/details';
import { Colors } from '@/colors';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // Derive the registry key from the current path, e.g. /student/jobs/[id].
  const pathname = usePathname();
  const key = pathname.split('/').slice(0, 3).join('/');
  const build = DETAILS[key];

  if (!build) return null;
  const props = build(String(id ?? ''));

  if (!props) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Not found</Text>
      </View>
    );
  }
  return <ItemDetail {...props} />;
}

const styles = StyleSheet.create({
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: Colors.background },
  notFoundText: { color: Colors.mutedForeground, textAlign: 'center' },
});
