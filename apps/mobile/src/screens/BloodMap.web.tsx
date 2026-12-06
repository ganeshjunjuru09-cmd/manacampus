// Web fallback for the blood-request map. react-native-maps does not run on
// web; this keeps the map block's height so the screen layout is unchanged
// and tells the user why no map is shown (requests are still listed below).
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/colors';
import type { BloodMapRequest } from './BloodMap.native';

export function BloodMap({
  requests,
}: {
  requests: BloodMapRequest[];
  initialRegion: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
}) {
  return (
    <View style={styles.map}>
      <View style={styles.inner}>
        <Ionicons name="map-outline" size={20} color={Colors.mutedForeground} />
        <Text style={styles.title}>
          Map view is not available on web
        </Text>
        <Text style={styles.subtitle}>
          {requests.length > 0
            ? 'All geotagged blood requests are listed below with their hospital locations.'
            : 'No active requests to show.'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: { width: '100%', height: 220 },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: Colors.muted,
    padding: 16,
  },
  title: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  subtitle: {
    fontSize: 12,
    color: Colors.mutedForeground,
    textAlign: 'center',
    lineHeight: 18,
  },
});
